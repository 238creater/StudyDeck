const wordDeckResultPresentation = (() => {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const animations = new WeakMap();
  const reviewCard = document.createElement("template");
  reviewCard.innerHTML = `
    <li class="result-card result-review-card">
      <div class="result-review-prompt">
        <h3></h3>
        <p class="result-review-translation" lang="ja" hidden></p>
      </div>
      <dl class="result-answers">
        <div class="result-own-answer"><dt>回答</dt><dd></dd></div>
        <div class="result-correct-answer"><dt>正解</dt><dd></dd></div>
      </dl>
      <button type="button" class="result-control result-bookmark">しおりに追加</button>
    </li>`;

  function animate(element, keyframes, duration) {
    animations.get(element)?.cancel();
    if (reducedMotion.matches) return;
    animations.set(element, element.animate(keyframes, { duration, easing: "ease-out" }));
  }

  function scoreItem(label, value, className) {
    const item = document.createElement("p");
    item.textContent = label;
    if (value !== undefined) {
      const count = document.createElement("strong");
      count.textContent = value;
      item.append(count);
    }
    if (className) item.className = className;
    return item;
  }

  function renderSummary(summary, { mode, correct, wrong, accuracy, challenge, timedOut }) {
    summary.querySelector(".result-mode").textContent = challenge ? "チャレンジ" : mode;
    summary.querySelector(".result-summary-label").textContent = challenge ? "連続正解" : "正答率";
    const unit = document.createElement("small");
    unit.textContent = challenge ? "問" : "%";
    summary.querySelector(".result-summary-value").replaceChildren(String(challenge ? correct : accuracy), unit);
    const outcome = timedOut ? "時間切れ" : wrong ? "誤答で終了" : "チャレンジ成功";
    summary.querySelector(".result-score-breakdown").replaceChildren(...(challenge
      ? [scoreItem(outcome, undefined, wrong ? "failure" : "success")]
      : [scoreItem("正解", correct), scoreItem("不正解", wrong)]));
    animate(summary, [{ opacity: .6, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }], 260);
  }

  function renderActions(actions, { itemName, canRetry }) {
    const retry = actions.querySelector(".result-retry");
    retry.textContent = `間違えた${itemName}を復習`;
    retry.hidden = !canRetry;
    retry.classList.toggle("is-primary", canRetry);
    actions.querySelector(".result-repeat").classList.toggle("is-primary", !canRetry);
  }

  function renderGoal(panel, { today, target, previous }) {
    panel.hidden = target <= 0;
    if (panel.hidden) return;
    panel.querySelector(".result-goal-count").textContent = `${today} / ${target}問`;
    panel.classList.toggle("is-complete", today >= target);
    const fill = panel.querySelector(".result-goal-fill");
    const transform = `scaleX(${Math.min(1, today / target)})`;
    fill.style.transform = transform;
    animate(fill, [{ transform: `scaleX(${Math.min(1, previous / target)})` }, { transform }], 480);
  }

  function createReviewCard({ prompt, promptLanguage, translation, answer, correct, answerLanguage }) {
    const card = reviewCard.content.firstElementChild.cloneNode(true);
    const heading = card.querySelector("h3");
    heading.textContent = prompt;
    heading.lang = promptLanguage;
    const translationText = card.querySelector(".result-review-translation");
    translationText.textContent = translation || "";
    translationText.hidden = !translation;
    const own = card.querySelector(".result-own-answer dd");
    own.textContent = answer || "未回答";
    if (answer && answer !== "時間切れ") own.lang = answerLanguage;
    const solution = card.querySelector(".result-correct-answer dd");
    solution.textContent = correct;
    solution.lang = answerLanguage;
    return card;
  }

  function syncBookmark(button, saved, answer) {
    const label = saved ? "しおりから削除" : "しおりに追加";
    button.textContent = label;
    button.dataset.bookmarked = String(saved);
    button.setAttribute("aria-label", `${label}（${answer}）`);
  }

  return { renderSummary, renderActions, renderGoal, createReviewCard, syncBookmark };
})();
