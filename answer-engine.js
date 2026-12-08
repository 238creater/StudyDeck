function parseAnswerGroups(value) {
  const groups = [[]];
  let text = "";
  for (let i = 0; i < value.length; i += 1) {
    const char = value[i];
    if (char === "\\" && ["\\", ";", "|"].includes(value[i + 1])) {
      text += value[++i];
    } else if (char === ";" || char === "|") {
      groups.at(-1).push(text.trim());
      if (char === ";") groups.push([]);
      text = "";
    } else {
      text += char;
    }
  }
  groups.at(-1).push(text.trim());
  if (groups.some((group) => group.some((label) => !label))) {
    throw new Error("区切り記号の前後に空の答えがあります。");
  }
  return groups;
}

function formatAnswerGroups(groups) {
  return groups.map((group) => group.map((value) => value.replace(/[\\;|]/g, "\\$&")).join("|")).join(";");
}

function normalizeAnswerText(value, language) {
  const normalized = value.normalize("NFC").trim().replace(/[０-９Ａ-Ｚａ-ｚ]/g,
    (char) => String.fromCharCode(char.charCodeAt(0) - 0xfee0));
  if (language === "en-legacy") return normalizeEnglish(normalized);
  return language === "en" ? normalized.toLowerCase() : normalized;
}

function getSourceAnswerGroups(word, side) {
  if (word.answerGroups?.[side]) return word.answerGroups[side];
  if (side === "meaning") {
    const meanings = Array.isArray(word.japanese) ? word.japanese : [word.japanese];
    return meanings.filter(Boolean).map((label) => [label]);
  }
  const label = side === "answer" ? word.answer : word.english;
  return label ? [[label]] : [];
}

function getEntryAnswerGroups(word, side, edits = {}) {
  return edits[word.entryId]?.[side] ?? getSourceAnswerGroups(word, side);
}

function createAnswerIndex(deck, edits, languages) {
  const sides = deck.kind === "cloze" ? ["term", "answer"] : ["term", "meaning"];
  const bySide = Object.fromEntries(sides.map((side) => [side, createAnswerSide(languages[side])]));
  const entries = new Map();
  for (const word of deck.words) {
    const entry = {};
    for (const side of sides) {
      const index = bySide[side];
      entry[side] = getEntryAnswerGroups(word, side, edits).map((labels) => index.register(labels));
    }
    entries.set(word.entryId, entry);
  }
  for (const entry of entries.values()) {
    for (const side of sides) {
      const index = bySide[side];
      const answers = entry[sides.find((other) => other !== side)];
      for (const group of entry[side]) {
        if (group.keys.length > 1) {
          const root = index.root(group.keys[0]);
          if (!index.variantKeys.has(root)) index.variantKeys.set(root, new Set());
          for (const key of group.keys) index.variantKeys.get(root).add(key);
        }
        for (const key of group.keys) {
          if (!index.answers.has(key)) index.answers.set(key, new Set());
          for (const answer of answers) index.answers.get(key).add(answer);
        }
      }
    }
  }
  return { bySide, entries, deckWords: deck.words, deckChoiceBanks: new Map() };
}

function createAnswerSide(language) {
  const parents = new Map();
  const normalize = (label) => normalizeAnswerText(label, language);
  function root(key) {
    let current = key;
    while (parents.has(current)) current = parents.get(current);
    while (parents.has(key) && parents.get(key) !== current) {
      const parent = parents.get(key);
      parents.set(key, current);
      key = parent;
    }
    return current;
  }
  return {
    normalize,
    root,
    answers: new Map(),
    variantKeys: new Map(),
    answersByRoot: new Map(),
    register(labels) {
      const keys = [...new Set(labels.map(normalize))];
      const first = root(keys[0]);
      for (const key of keys.slice(1)) {
        const next = root(key);
        if (next !== first) parents.set(next, first);
      }
      return { labels, keys };
    },
  };
}

function getDistinctAnswerLabels(groups) {
  const seen = new Set();
  const labels = [];
  for (const group of groups) {
    const key = group.keys[0];
    if (seen.has(key)) continue;
    seen.add(key);
    labels.push(group.labels[0]);
  }
  return labels;
}

function getMatchingAnswerGroups(index, promptSide, answerSide, labels) {
  const prompts = index.bySide[promptSide];
  const keys = labels.map(prompts.normalize);
  if (keys.length === 1) return prompts.answers.get(keys[0]) ?? [];

  const side = index.bySide[answerSide];
  const postings = keys.map((key) => {
    const promptRoot = prompts.root(key);
    if (!prompts.answersByRoot.has(promptRoot)) {
      const byRoot = new Map();
      for (const variant of prompts.variantKeys.get(promptRoot) ?? [key]) {
        for (const group of prompts.answers.get(variant) ?? []) {
          const root = side.root(group.keys[0]);
          if (!byRoot.has(root)) byRoot.set(root, new Set());
          byRoot.get(root).add(group);
        }
      }
      prompts.answersByRoot.set(promptRoot, byRoot);
    }
    return prompts.answersByRoot.get(promptRoot);
  }).sort((a, b) => a.size - b.size);
  const matches = new Set();
  // An answer must be registered for every displayed label, even across rows.
  for (const root of postings[0].keys()) {
    if (!postings.every((posting) => posting.has(root))) continue;
    for (const posting of postings) {
      for (const group of posting.get(root)) matches.add(group);
    }
  }
  return matches;
}

function getQuestionAnswerInfo(index, promptSide, answerSide, prompt, required) {
  const side = index.bySide[answerSide];
  const accepted = new Map();
  const groups = new Map();
  const labels = typeof prompt === "string" ? [prompt] : prompt;
  const matches = getMatchingAnswerGroups(index, promptSide, answerSide, labels);
  for (const group of new Set([...required, ...matches])) {
    const key = side.root(group.keys[0]);
    if (!groups.has(key)) groups.set(key, []);
    const labels = groups.get(key);
    for (const label of group.labels) labels.push(label);
    for (const label of group.keys) accepted.set(label, key);
  }
  const mandatory = [...new Map(required.map((group) => [group.keys[0], group.keys])).values()];
  return { accepted, groups, mandatory, normalize: side.normalize };
}

function gradeAnswerEntries(info, values, requireAll) {
  const inputs = new Set(values.map(info.normalize));
  const matched = new Set([...inputs].filter((key) => info.accepted.has(key)));
  const assigned = new Map();
  function assign(group, visited) {
    for (const key of group) {
      if (!matched.has(key) || visited.has(key)) continue;
      visited.add(key);
      if (!assigned.has(key) || assign(assigned.get(key), visited)) {
        assigned.set(key, group);
        return true;
      }
    }
    return false;
  }
  const correct = requireAll
    ? inputs.size === matched.size && info.mandatory.every((group) => assign(group, new Set()))
    : matched.size > 0;
  return { correct, matched };
}

function createChoiceBank(index, side, words) {
  const cache = words === index.deckWords ? index.deckChoiceBanks : null;
  if (cache?.has(side)) return cache.get(side);
  const bank = new Map();
  const byPart = new Map();
  const aliases = index.bySide[side];
  for (const word of words) {
    for (const group of index.entries.get(word.entryId)[side]) {
      const key = aliases.root(group.keys[0]);
      if (!bank.has(key)) bank.set(key, group.labels[0]);
      for (const part of word.partsOfSpeech ?? []) {
        if (!byPart.has(part)) byPart.set(part, new Map());
        byPart.get(part).set(key, bank.get(key));
      }
    }
  }
  const choices = { bank, entries: [...bank], byPart: new Map([...byPart].map(([part, labels]) => [part, [...labels]])) };
  cache?.set(side, choices);
  return choices;
}

function createQuestionPlan(index, words, primaryWords, fallbackWords, mode) {
  const cloze = mode.deckKind === "cloze";
  const promptSide = cloze || mode.fromTerm ? "term" : "meaning";
  const answerSide = cloze ? "answer" : mode.fromTerm ? "meaning" : "term";
  const promptIndex = index.bySide[promptSide];
  const side = index.bySide[answerSide];
  const choice = mode.type === "choice";
  const primary = choice && !cloze ? createChoiceBank(index, answerSide, primaryWords) : null;
  const fallback = choice && fallbackWords ? createChoiceBank(index, answerSide, fallbackWords) : null;
  const largestBank = fallback?.bank ?? primary?.bank;
  const byPrompt = new Map();
  const possible = new Map();
  for (const word of words) {
    const labels = getDistinctAnswerLabels(index.entries.get(word.entryId)[promptSide]);
    if (!labels.length) continue;
    if (!choice) {
      possible.set(word.entryId, labels);
      continue;
    }
    const key = JSON.stringify(labels.map(promptIndex.normalize).sort());
    if (!byPrompt.has(key)) {
      const answers = getMatchingAnswerGroups(index, promptSide, answerSide, labels);
      const excluded = new Set([...answers].map((item) => side.root(item.keys[0])));
      let count = largestBank?.size ?? 0;
      if (largestBank && count < excluded.size + 3) {
        for (const answer of excluded) if (largestBank.has(answer)) count -= 1;
      }
      byPrompt.set(key, { excluded, count });
    }
    const { excluded, count } = byPrompt.get(key);
    const source = cloze || mode.fromTerm ? word.choices : word.reverseChoices;
    const extra = count < 3 && source?.length
      ? new Set(source.map((label) => side.root(side.normalize(label))))
      : null;
    for (const answer of extra ?? []) if (excluded.has(answer) || largestBank?.has(answer)) extra.delete(answer);
    if (count + (extra?.size ?? 0) >= 3) possible.set(word.entryId, labels);
  }
  return { index, promptSide, answerSide, primary, fallback, possible, pool: words.filter((word) => possible.has(word.entryId)) };
}

function sampleQuestionChoices(plan, word, mode, info, correctLabel, random = Math.random) {
  const side = plan.index.bySide[plan.answerSide];
  const seen = new Set(info.groups.keys());
  const answers = [];
  function add(key, label) {
    if (answers.length >= 3 || seen.has(key)) return;
    seen.add(key);
    answers.push({ label, isCorrect: false });
  }
  function sample(entries) {
    if (!entries?.length || answers.length >= 3) return;
    for (let i = 0; i < Math.min(12, entries.length) && answers.length < 3; i += 1) {
      add(...entries[Math.floor(random() * entries.length)]);
    }
    const start = Math.floor(random() * entries.length);
    for (let i = 0; i < entries.length && answers.length < 3; i += 1) add(...entries[(start + i) % entries.length]);
  }
  const source = mode.deckKind === "cloze" || mode.fromTerm ? word.choices : word.reverseChoices;
  sample(source?.map((label) => [side.root(side.normalize(label)), label]));
  for (const bank of [plan.primary, plan.fallback]) {
    if (!bank) continue;
    for (const part of word.partsOfSpeech ?? []) sample(bank.byPart.get(part));
    sample(bank.entries);
  }
  answers.push({ label: correctLabel, isCorrect: true });
  for (let i = answers.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [answers[i], answers[j]] = [answers[j], answers[i]];
  }
  return answers;
}
