function parseDeckCsv(text) {
  const rows = parseCsv(text.replace(/^\uFEFF/, "")).filter((row) => row.some((cell) => cell.trim()));
  if (rows.length < 2) throw new Error("CSVにデータがありません。");

  const labels = rows[0].map((cell) => cell.trim());
  const headers = labels.map((label) => label.toLowerCase());
  let kind = "word";
  let words;
  let fieldLabels;
  if (hasHeaders(headers, ["stage", "question_english", "question_japanese", "choices", "answer"])) {
    kind = "cloze";
    words = parseClozeRows(rows, headers);
  } else if (hasHeaders(headers, ["lesson", "english", "japanese"])) {
    words = parseWordRows(rows, headers);
  } else if (headers[0] === "lesson" && headers.length >= 3) {
    const [, term, meaning] = labels;
    const reserved = new Set(["lesson", "english", "japanese", "part_of_speech", "pos", "品詞",
      "stage", "question_english", "question_japanese", "choices", "reverse_choices", "answer", "explanation",
      "answer_format", "entry_id"]);
    const optional = new Set(["choices", "reverse_choices", "explanation", "answer_format", "entry_id"]);
    if (!term || !meaning || headers[1] === headers[2] || reserved.has(headers[1]) || reserved.has(headers[2])) {
      throw new Error("汎用の単語帳CSVは lesson,単語,意味 のように、2列目と3列目に異なる列名を指定してください。");
    }
    if (headers.slice(3).some((label) => !optional.has(label)) || new Set(headers).size !== headers.length) {
      throw new Error("汎用の単語帳CSVに未対応または重複した列名があります。");
    }
    fieldLabels = { term, meaning };
    words = parseGenericWordRows(rows, headers);
  } else {
    throw new Error("CSVの1行目を確認してください。例は lesson,単語,意味／lesson,english,japanese／stage,question_english,question_japanese,choices,answer です。");
  }
  const ids = new Set();
  for (const [i, word] of words.entries()) {
    const id = word.entryId;
    if (!id) continue;
    if (!/^wd-[a-z0-9-]+$/i.test(id) || ids.has(id)) {
      throw new Error(`${i + 2}行目の entry_id が無効か、別の行と重複しています。`);
    }
    ids.add(id);
  }
  return fieldLabels ? { kind, fieldLabels, words } : { kind, words };
}

function parseGenericWordRows(rows, headers) {
  return rows.slice(1).map((row, index) => {
    const [lesson = "", term = "", meaning = ""] = row.map((cell) => cell.trim());
    if (!lesson || !term || !meaning || row.slice(headers.length).some((cell) => cell.trim())) {
      throw new Error(`${index + 2}行目は出題範囲と2つの学習項目を入力してください。カンマを含む項目は二重引用符で囲みます。`);
    }
    return applyCsvAnswerFields({ lesson, english: term, japanese: [meaning] }, row, headers, index + 2, { term, meaning });
  });
}

function splitCsvChoices(value) {
  return value.split("/").map((label) => label.trim()).filter(Boolean);
}

function applyCsvAnswerFields(word, row, headers, rowNumber, fields) {
  const read = (name) => row[headers.indexOf(name)]?.trim() || "";
  const format = read("answer_format");
  if (format && format !== "grouped") throw new Error(`${rowNumber}行目の answer_format は grouped または空欄にしてください。`);
  if (format) {
    try {
      word.answerGroups = Object.fromEntries(Object.entries(fields).map(([side, value]) => [side, parseAnswerGroups(value)]));
      if (word.answerGroups.term) word.english = word.answerGroups.term[0][0];
      if (word.answerGroups.meaning) word.japanese = word.answerGroups.meaning.map((group) => group[0]);
      if (word.answerGroups.answer) word.answer = word.answerGroups.answer[0][0];
    } catch (error) {
      throw new Error(`${rowNumber}行目で${error.message}`);
    }
  }
  const id = read("entry_id");
  if (id) word.entryId = id;
  const explanation = read("explanation");
  if (explanation) word.explanation = explanation;
  for (const [column, key] of [["choices", "choices"], ["reverse_choices", "reverseChoices"]]) {
    const value = read(column);
    if (value && !word[key]) word[key] = splitCsvChoices(value);
  }
  return word;
}

function hasHeaders(headers, required) {
  return required.every((name) => headers.includes(name));
}

function parseWordRows(rows, headers) {
  const lessonIndex = headers.indexOf("lesson");
  const englishIndex = headers.indexOf("english");
  const japaneseIndex = headers.indexOf("japanese");
  const partOfSpeechIndex = ["part_of_speech", "pos", "品詞"]
    .map((header) => headers.indexOf(header))
    .find((index) => index >= 0) ?? -1;

  return rows.slice(1).map((row, index) => {
    const lesson = row[lessonIndex]?.trim();
    const english = row[englishIndex]?.trim();
    const japanese = row[japaneseIndex]
      ?.split("/")
      .map((item) => item.trim())
      .filter(Boolean);
    const partOfSpeechText = partOfSpeechIndex >= 0 ? row[partOfSpeechIndex]?.trim() || "" : "";
    const explicitParts = normalizePartOfSpeechTags(partOfSpeechText);

    if (!lesson || !english || !japanese?.length) {
      throw new Error(`${index + 2}行目に空の項目があります。`);
    }
    if (partOfSpeechText && explicitParts.length === 0) {
      throw new Error(`${index + 2}行目の part_of_speech は 動詞・名詞・形容詞・副詞・その他 のいずれかにしてください。`);
    }

    const word = applyCsvAnswerFields({ lesson, english, japanese }, row, headers, index + 2,
      { term: english, meaning: row[japaneseIndex].trim() });
    if (explicitParts.length) {
      word.partsOfSpeech = explicitParts;
      word.partOfSpeechSource = "csv";
      word.partOfSpeechConfidence = 1;
    }
    normalizeWordPartOfSpeech(word);
    return word;
  });
}

function parseClozeRows(rows, headers) {
  const stageIndex = headers.indexOf("stage");
  const englishIndex = headers.indexOf("question_english");
  const japaneseIndex = headers.indexOf("question_japanese");
  const choicesIndex = headers.indexOf("choices");
  const answerIndex = headers.indexOf("answer");
  const explanationIndex = headers.indexOf("explanation");

  return rows.slice(1).map((row, index) => {
    const rowNumber = index + 2;
    const lesson = row[stageIndex]?.trim();
    const english = row[englishIndex]?.trim();
    const japaneseText = row[japaneseIndex]?.trim();
    const choices = row[choicesIndex]
      ?.split("/")
      .map((item) => item.trim())
      .filter(Boolean);
    const answer = row[answerIndex]?.trim();
    const explanation = explanationIndex >= 0 ? row[explanationIndex]?.trim() || "" : "";

    if (!lesson || !english || !japaneseText || !choices?.length || !answer) {
      throw new Error(`${rowNumber}行目に空の項目があります。`);
    }
    const blankCount = (english.match(/_/g) || []).length;
    if (blankCount !== 1) {
      throw new Error(`${rowNumber}行目の question_english には _ を1つだけ入れてください。`);
    }
    if (choices.length !== 4) {
      throw new Error(`${rowNumber}行目の choices は / 区切りで4つにしてください。`);
    }
    const word = applyCsvAnswerFields({
      lesson, english, japanese: [japaneseText], choices, answer, explanation, kind: "cloze",
    }, row, headers, rowNumber, { answer });
    const normalizedChoices = choices.map(normalizeEnglish);
    if (new Set(normalizedChoices).size !== choices.length) {
      throw new Error(`${rowNumber}行目の choices に重複があります。`);
    }
    if (!word.answerGroups && !normalizedChoices.includes(normalizeEnglish(word.answer))) {
      throw new Error(`${rowNumber}行目の answer は choices のいずれかと一致させてください。`);
    }

    return word;
  });
}

function exportDeckCsv(deck, edits = {}) {
  const cloze = deck.kind === "cloze";
  const legacy = !cloze && !deck.fieldLabels;
  const fields = deck.fieldLabels ?? { term: "english", meaning: "japanese" };
  const headers = cloze ? ["stage", "question_english", "question_japanese", "choices", "answer", "explanation"]
    : ["lesson", fields.term, fields.meaning, "choices", "reverse_choices", "explanation", ...(legacy ? ["part_of_speech"] : [])];
  headers.push("answer_format", "entry_id");
  const rows = deck.words.map((word) => {
    const grouped = Boolean(word.answerGroups || edits[word.entryId]);
    const groups = (side) => getEntryAnswerGroups(word, side, edits);
    const value = (side) => grouped ? formatAnswerGroups(groups(side)) : groups(side).map((group) => group[0]).join("/");
    const choices = (word.choices ?? []).join("/");
    const row = cloze
      ? [word.lesson, word.english, getSourceAnswerGroups(word, "meaning")[0][0], choices, value("answer"), word.explanation || ""]
      : [word.lesson, value("term"), value("meaning"), choices, (word.reverseChoices ?? []).join("/"), word.explanation || "",
        ...(legacy ? [(word.partsOfSpeech ?? []).join("/")] : [])];
    return [...row, grouped ? "grouped" : "", word.entryId];
  });
  const escape = (value) => /[",\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
  return "\uFEFF" + [headers, ...rows].map((row) => row.map(escape).join(",")).join("\r\n") + "\r\n";
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  let quoteStart = 0;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];

    if (char === '"' && quoted && next === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      if (!quoted) quoteStart = index;
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  if (quoted) {
    const line = text.slice(0, quoteStart).split(/\r\n|\r|\n/).length;
    throw new Error(`CSVの${line}行目に閉じていない引用符（"）があります。`);
  }
  row.push(cell);
  rows.push(row);
  return rows;
}
