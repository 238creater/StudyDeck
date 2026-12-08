wordDeckViews.home = `
<section id="setup-screen" class="screen" aria-labelledby="setup-title">
  <header class="topbar compact">
    <button class="icon-button" data-action="back-to-decks" title="単語帳選択へ戻る" aria-label="単語帳選択へ戻る">←</button>
    <div class="topbar-title">
      <p id="active-deck-name" class="eyebrow"></p>
      <h1 id="setup-title">ホーム</h1>
    </div>
  </header>

  <div class="settings-grid home-settings">
    <section id="continue-panel" class="settings-block continue-panel is-hidden">
      <div>
        <h2>前回の続き</h2>
        <p id="continue-detail"></p>
      </div>
      <div class="continue-actions">
        <button id="continue-study-button" class="primary-button" type="button">続きから</button>
        <button id="discard-progress-button" class="secondary-button" type="button">破棄</button>
      </div>
    </section>
    <section class="settings-block start-panel home-start">
      <div class="start-copy">
        <h2 id="start-summary"></h2>
        <p id="start-note" class="start-note" aria-live="polite"></p>
      </div>
      <button id="start-button" class="primary-button" type="button">この設定で開始</button>
    </section>

    <section class="settings-block setup-mode-card">
      <h2>モード</h2>
      <div id="mode-options" class="option-grid"></div>
    </section>

    <section class="settings-block setup-range-card">
      <h2>出題範囲</h2>
      <div class="range-summary-card">
        <div>
          <strong id="range-summary-title">読み込み中</strong>
          <p id="range-summary-detail"></p>
        </div>
        <button id="open-range-dialog-button" class="secondary-button" type="button">範囲を変更</button>
      </div>
    </section>

    <section class="settings-block setup-count-card">
      <h2>出題数</h2>
      <div id="count-options" class="count-grid"></div>
    </section>

    <section class="settings-block preset-panel setup-preset-card">
      <h2>学習プリセット</h2>
      <div class="preset-grid">
        <button class="secondary-button small" type="button" data-preset="standard">通常練習</button>
        <button class="secondary-button small" type="button" data-preset="speed">速答練習</button>
        <button class="secondary-button small" type="button" data-preset="review">苦手復習</button>
        <button id="favorite-preset-menu-button" class="secondary-button small" type="button">お気に入り</button>
      </div>
    </section>

    <div class="home-advanced-content">
      <section class="settings-block setup-time-card">
        <h2>制限時間</h2>
        <div id="time-options" class="time-grid"></div>
      </section>
      <div class="settings-block home-challenge">
        <label class="challenge-toggle">
          <input id="challenge-toggle" type="checkbox" role="switch" aria-labelledby="challenge-toggle-name" aria-describedby="challenge-toggle-note" />
          <span class="challenge-toggle-copy">
            <strong id="challenge-toggle-name">チャレンジモード</strong>
            <small id="challenge-toggle-note">間違えたらその場で終了。エンドレスは使えません。</small>
          </span>
          <span class="challenge-switch" aria-hidden="true"></span>
        </label>
      </div>
    </div>
  </div>
</section>
`;

