function buildQuestion(word, mode, plan = session.plan) {
  const cloze = mode.deckKind === "cloze";
  const prompt = pickRandom(plan.possible.get(word.entryId)).labels[0];
  const required = plan.index.entries.get(word.entryId)[plan.answerSide];
  const answerInfo = getQuestionAnswerInfo(plan.index, plan.promptSide, plan.answerSide, prompt, required);
  const answer = required[0].labels[0];
  const choice = mode.type === "choice";
  return {
    word,
    kind: cloze ? "cloze" : "word",
    prompt,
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
