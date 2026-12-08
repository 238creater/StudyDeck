function getLegacyWordKey(word) {
  const meanings = Array.isArray(word.japanese) ? word.japanese.join(" / ") : word.japanese || "";
  const fields = [word.lesson, word.english, meanings];
  if (word.answer) fields.push(word.answer);
  return fields.map((value) => String(value).trim().toLowerCase()).join("::");
}

function indexUniqueEntries(words, keyFor) {
  const index = new Map();
  for (const word of words) {
    const key = keyFor(word);
    if (key) index.set(key, index.has(key) ? null : word);
  }
  return index;
}

function migrateLegacyCardRecords(value, deck) {
  if (!deck.words.some((word) => !word.entryId)) return deck;
  const prefix = String(deck.id).replace(/-/g, "");
  const namespace = /^[a-z0-9]+$/i.test(prefix) ? prefix : encodeLegacyDeckId(deck.id);
  const used = new Set(deck.words.map((word) => word.entryId).filter(Boolean));
  const words = deck.words.map((word, index) => {
    if (word.entryId) return word;
    let suffix = index + 1;
    while (used.has(`wd-legacy-${namespace}-${suffix}`)) suffix += deck.words.length;
    const entryId = `wd-legacy-${namespace}-${suffix}`;
    used.add(entryId);
    return { ...word, entryId };
  });
  const legacyKeys = indexUniqueEntries(words, getLegacyWordKey);
  const remap = (key) => used.has(key) ? key : legacyKeys.get(key)?.entryId ?? key;
  const records = value.learning[deck.id];
  if (records && typeof records === "object") {
    const updated = { ...records };
    for (const [before, record] of Object.entries(records)) {
      const after = remap(before);
      if (after === before || Object.hasOwn(updated, after)) continue;
      updated[after] = record;
      delete updated[before];
    }
    value.learning[deck.id] = updated;
  }
  const bookmarks = value.bookmarks[deck.id];
  if (Array.isArray(bookmarks)) value.bookmarks[deck.id] = [...new Set(bookmarks.map(remap))];
  const progress = value.progress[deck.id];
  if (progress) {
    value.progress[deck.id] = {
      ...progress,
      ...(Array.isArray(progress.questions) ? { questions: progress.questions.map(remap) } : {}),
      ...(Array.isArray(progress.pool) ? { pool: progress.pool.map(remap) } : {}),
      ...(Array.isArray(progress.wrongWords) ? { wrongWords: progress.wrongWords.map(remap) } : {}),
      ...(Array.isArray(progress.wrongItems) ? { wrongItems: progress.wrongItems.map((item) => ({ ...item, key: remap(item.key) })) } : {}),
    };
  }
  return { ...deck, words };
}

function encodeLegacyDeckId(id) {
  return "u-" + [...String(id)].map((char) => char.codePointAt(0).toString(36)).join("-");
}

function matchingCardEntries(previous, next) {
  const matches = new Map();
  if (previous.kind !== next.kind) return matches;
  const used = new Set();
  const previousIds = new Map(previous.words.map((word) => [word.entryId, word]));
  for (const word of next.words) {
    const before = previousIds.get(word.entryId);
    if (!before) continue;
    matches.set(word, before);
    used.add(before);
  }
  // Text changes can only be matched by explicit IDs. Repeated text is ambiguous.
  const exact = (word) => JSON.stringify([word.lesson, word.english, word.japanese, word.answer ?? "", word.answerGroups ?? null]);
  const before = indexUniqueEntries(previous.words, exact);
  const after = indexUniqueEntries(next.words, exact);
  for (const [key, word] of after) {
    if (!word || word.entryId || matches.has(word)) continue;
    const prior = before.get(key);
    if (!prior || used.has(prior)) continue;
    matches.set(word, prior);
    used.add(prior);
  }
  return matches;
}
