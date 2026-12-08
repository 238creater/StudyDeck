wordDeckViews.study = `
<section id="study-screen" class="screen study-view" data-layout="word" aria-labelledby="study-title">
  <header class="study-head">
    <button class="study-control study-exit" data-action="quit-study" type="button" aria-label="学習を終了">終了</button>
    <div class="study-progress">
      <span id="study-mode-label"></span>
      <div class="study-metrics-line">
        <span id="question-count"></span>
        <strong id="accuracy">正答率 0%</strong>
      </div>
    </div>
    <button id="bookmark-current-button" class="study-control" type="button" aria-label="しおりを付ける" aria-pressed="false">☆</button>
  </header>

  <div id="time-bar" class="study-timer is-hidden" aria-hidden="true">
    <div class="study-timer-track"><div id="time-bar-fill"></div></div>
    <span id="time-bar-text"></span>
  </div>

  <div class="study-session">
    <section class="study-reading" aria-labelledby="study-title">
      <div class="study-reading-head">
        <h1 id="study-title"></h1>
        <button id="hint-current-button" class="study-control" type="button" aria-label="先頭の文字のヒント" aria-pressed="false" hidden>ヒント</button>
        <span id="study-hint-description" class="study-visually-hidden" role="status"></span>
      </div>
      <div id="study-reading-window" class="study-reading-window"><div id="question-text" class="study-passage"></div></div>
      <nav id="study-reading-nav" class="study-reading-nav" aria-label="本文の切り替え" hidden>
        <div id="study-languages" class="study-language-controls" role="group" aria-label="本文と訳文" hidden>
          <button class="study-control" data-language="en" type="button" aria-pressed="true">英文</button>
          <button class="study-control" data-language="ja" type="button" aria-pressed="false">日本語訳</button>
        </div>
        <div id="study-pager" class="study-page-controls" hidden>
          <button id="study-previous-page" class="study-control" type="button" aria-label="本文の前のページ">‹</button>
          <span id="study-page-number" role="status"></span>
          <button id="study-next-page" class="study-control" type="button" aria-label="本文の次のページ">›</button>
        </div>
      </nav>
    </section>
    <section id="study-answer-dock" class="study-answer-dock" aria-label="回答">
      <div id="answer-area"></div>
      <div class="study-answer-actions">
        <p id="answer-note"></p>
        <button id="cloze-explanation-button" class="study-control is-hidden" type="button" data-action="open-cloze-explanation" aria-haspopup="dialog" aria-controls="cloze-explanation-dialog">解説</button>
        <button id="next-button" class="study-control study-primary is-waiting" type="button" disabled>次へ</button>
      </div>
      <span id="feedback" class="study-visually-hidden" role="status"></span>
    </section>
  </div>
  <div id="feedback-float" class="feedback-float" aria-hidden="true">
    <div class="float-art">
      <svg viewBox="0 0 160 160" focusable="false">
        <circle class="float-correct" cx="80" cy="80" r="58"></circle>
        <path class="float-wrong" d="M33 33L127 127M127 33L33 127"></path>
      </svg>
      <span class="float-caption"></span>
    </div>
  </div>
</section>

<section id="result-screen" class="screen result-view" aria-labelledby="result-title">
  <header class="result-head">
    <h1 id="result-title">結果</h1>
  </header>

  <section class="result-card result-summary" aria-labelledby="result-summary-label">
    <p class="result-mode"></p>
    <h2 id="result-summary-label" class="result-summary-label"></h2>
    <p class="result-summary-value"></p>
    <div class="result-score-breakdown"></div>
  </section>

  <nav class="result-actions" aria-label="次の学習">
    <button class="result-control result-retry" type="button" data-result-action="retry-wrong">間違えた単語を復習</button>
    <button class="result-control result-repeat" type="button" data-result-action="repeat-same">同じ設定でもう一度</button>
    <button class="result-control" type="button" data-action="back-to-setup">ホームに戻る</button>
  </nav>

  <section id="result-goal-panel" class="result-card result-goal" aria-labelledby="result-goal-title">
    <div class="result-goal-head"><h2 id="result-goal-title">今日の目標</h2><p class="result-goal-count"></p></div>
    <div class="result-goal-track" aria-hidden="true"><span class="result-goal-fill"></span></div>
  </section>

  <section class="result-review" aria-labelledby="result-review-title">
    <header class="result-review-head">
      <h2 id="result-review-title">間違えた単語</h2>
      <button id="toggle-wrong-bookmarks-button" class="result-control" type="button">まとめてしおり</button>
    </header>
    <ul id="wrong-list" class="result-review-list"></ul>
  </section>
</section>
`;
