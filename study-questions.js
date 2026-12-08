function buildQuestion(word, mode, plan, { representativeChoice = true } = {}) {
  const cloze = mode.deckKind === "cloze";
  const prompts = plan.possible.get(word.entryId);
  const prompt = prompts.join(" ・ ");
  const required = plan.index.entries.get(word.entryId)[plan.answerSide];
  const answerInfo = getQuestionAnswerInfo(plan.index, plan.promptSide, plan.answerSide, prompts, required);
  const choice = mode.type === "choice";
  const answer = choice && !cloze && !representativeChoice
    ? pickRandom(getDistinctAnswerLabels(required))
    : required[0].labels[0];
  return {
    word,
    kind: cloze ? "cloze" : "word",
    prompt,
    hasMultiplePrompts: prompts.length > 1,
    promptJa: cloze ? formatJapanese(word) : "",
    answer,
    answerLabel: choice ? answer : required.map((group) => group.labels[0]).join(" / "),
    answerInfo,
    explanation: word.explanation || "",
    initialHint: cloze && !choice ? getInitialAnswerHint(answer) : "",
    choices: choice ? sampleQuestionChoices(plan, word, mode, answerInfo, answer)
      .map((item) => ({ ...item, id: createId() })) : undefined,
  };
}

function getInitialAnswerHint(answer) {
  return (Array.from(String(answer || "").trim())[0] || "").toLowerCase();
}
