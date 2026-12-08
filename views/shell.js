wordDeckViews.navigation = `
<div id="floating-start-bar" class="floating-start-bar" aria-hidden="true" inert data-lab-backdrop-exclude>
  <div>
    <strong id="floating-start-title">開始できます</strong>
    <span id="floating-start-detail">選択範囲 0語</span>
  </div>
  <button id="floating-start-button" class="primary-button small" type="button" tabindex="-1">開始</button>
</div>

<svg class="nav-filter-definitions" width="0" height="0" aria-hidden="true" focusable="false">
  <defs>
    <filter id="nav-glass-refraction" filterUnits="userSpaceOnUse" x="0" y="0" color-interpolation-filters="sRGB">
      <feImage id="nav-glass-displacement" x="0" y="0" preserveAspectRatio="none" result="displacement" />
      <feDisplacementMap in="SourceGraphic" in2="displacement" scale="30" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </defs>
</svg>

<nav id="app-bottom-nav" class="app-bottom-nav liquid-glass-nav" aria-label="アプリ内ナビゲーション">
  <div class="app-nav-indicator" aria-hidden="true"></div>
  <button class="app-nav-button" type="button" data-nav-screen="setup">
    <span class="app-nav-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        <path d="M3.8 10.4 12 3.7l8.2 6.7" />
        <path d="M6.2 9.4v9.2c0 .9.6 1.5 1.5 1.5h8.6c.9 0 1.5-.6 1.5-1.5V9.4" />
        <path d="M9.6 20.1v-5.4h4.8v5.4" />
      </svg>
    </span>
    <strong>ホーム</strong>
  </button>
  <button id="bottom-word-list-button" class="app-nav-button" type="button" data-nav-screen="wordList">
    <span class="app-nav-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        <path d="M5.5 4.2h10.6c1.3 0 2.4 1.1 2.4 2.4v13.2H7.1a2.6 2.6 0 0 1-2.6-2.6V5.2c0-.6.4-1 1-1Z" />
        <path d="M7.1 19.8a2.5 2.5 0 0 1 0-5h11.4" />
        <path d="M8.2 8h6.4" />
        <path d="M8.2 11h4.8" />
      </svg>
    </span>
    <strong>単語一覧</strong>
  </button>
  <button class="app-nav-button" type="button" data-nav-screen="learningRecord">
    <span class="app-nav-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        <path d="M4.5 19.5h15" />
        <path d="M6.5 16.5v-5" />
        <path d="M12 16.5v-9" />
        <path d="M17.5 16.5v-7" />
        <path d="M6.6 6.8 10 4.9l3.8 2.4 3.4-2.8" />
      </svg>
    </span>
    <strong>学習記録</strong>
  </button>
  <button class="app-nav-button" type="button" data-nav-screen="detailSettings">
    <span class="app-nav-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        <path d="M4.8 7.2h14.4" />
        <path d="M4.8 16.8h14.4" />
        <path d="M9.1 4.8v4.8" />
        <path d="M14.9 14.4v4.8" />
        <path d="M9.1 7.2h.1" />
        <path d="M14.9 16.8h.1" />
      </svg>
    </span>
    <strong>詳細設定</strong>
  </button>
</nav>
`;

wordDeckViews.dialogs = `
<div id="quit-dialog" class="dialog-backdrop is-hidden" role="dialog" aria-modal="true" aria-labelledby="quit-dialog-title">
  <div class="dialog-panel">
    <h2 id="quit-dialog-title">学習を終了しますか？</h2>
    <p id="quit-dialog-message">学習画面を閉じて、モード選択に戻ります。</p>
    <fieldset id="csv-conflict-options" hidden>
      <legend>競合した編集の扱い</legend>
      <label><input id="csv-conflict-keep" type="radio" name="csv-conflict" checked /> アプリの編集を保持</label>
      <label><input id="csv-conflict-replace" type="radio" name="csv-conflict" /> CSVの内容で置き換え</label>
    </fieldset>
    <div class="dialog-actions">
      <button id="confirm-quit-button" class="danger-button">終了する</button>
      <button id="cancel-quit-button" class="secondary-button">続ける</button>
    </div>
  </div>
</div>

<dialog id="review-confirm-dialog" class="dialog-backdrop" aria-labelledby="quit-dialog-title" data-lab-backdrop-exclude></dialog>

<dialog id="bookmark-dialog" class="dialog-backdrop study-overlay study-overlay-flat" aria-labelledby="bookmark-dialog-title" data-lab-backdrop-exclude>
  <div class="dialog-panel bookmark-dialog-panel">
    <div class="bookmark-dialog-head">
      <div>
        <p id="review-deck-name" class="eyebrow"></p>
        <h2 id="bookmark-dialog-title">復習一覧</h2>
      </div>
      <button id="close-bookmark-dialog-button" class="secondary-button small record-open-button" type="button" autofocus>閉じる</button>
    </div>
    <div class="review-list-tabs" role="group" aria-label="復習一覧の種類">
      <button id="bookmark-tab-button" class="review-control is-selected" type="button" aria-pressed="true">しおり</button>
      <button id="recent-mistake-tab-button" class="review-control" type="button" aria-pressed="false">最近ミス</button>
    </div>
    <p id="review-list-summary" class="review-list-summary" role="status"></p>
    <div id="bookmark-list" class="bookmark-list" tabindex="0" aria-label="復習項目"></div>
    <footer class="review-list-footer">
      <button id="clear-bookmarks-button" class="review-control review-bulk-button" type="button" disabled>表示中のしおりを解除</button>
    </footer>
  </div>
</dialog>

<dialog id="study-history-dialog" class="dialog-backdrop study-overlay study-overlay-flat" aria-labelledby="study-history-title" data-lab-backdrop-exclude>
  <div class="dialog-panel study-history-dialog-panel">
    <div class="study-history-dialog-head">
      <div>
        <p id="study-history-deck-name" class="eyebrow"></p>
        <h2 id="study-history-title">学習履歴</h2>
      </div>
      <button id="close-study-history-button" class="secondary-button small record-open-button" type="button" autofocus>閉じる</button>
    </div>
    <div id="study-history-list" class="study-history-list" tabindex="0" aria-label="学習履歴の一覧"></div>
  </div>
</dialog>

<dialog id="cloze-explanation-dialog" class="dialog-backdrop study-overlay" aria-labelledby="cloze-explanation-title" data-lab-backdrop-exclude>
  <div class="dialog-panel cloze-explanation-dialog-panel">
    <div class="cloze-explanation-dialog-head">
      <div>
        <h2 id="cloze-explanation-title">解説</h2>
      </div>
      <button id="close-cloze-explanation-button" class="secondary-button small" type="button" autofocus>閉じる</button>
    </div>
    <div class="cloze-explanation-dialog-body">
      <section id="study-full-result" hidden>
        <h3>入力した回答</h3>
        <p id="study-full-answer"></p>
        <section id="study-full-solution-section" hidden>
          <h3>正解</h3>
          <p id="study-full-solution"></p>
        </section>
      </section>
      <section id="cloze-explanation-completed">
        <h3>正解を入れた英文</h3>
        <p id="cloze-explanation-answer" lang="en"></p>
      </section>
      <section id="study-explanation-section">
        <h3>ポイント</h3>
        <p id="cloze-explanation-text"></p>
      </section>
      <details id="study-accepted-details" hidden>
        <summary>他の正解・表記</summary>
        <section id="study-other-answers-section">
          <h3>他の正解</h3>
          <p id="study-other-answers"></p>
        </section>
        <section id="study-answer-variants-section">
          <h3>表記違い</h3>
          <ul id="study-answer-variants"></ul>
        </section>
      </details>
    </div>
  </div>
</dialog>

<dialog id="range-dialog" class="dialog-backdrop study-overlay study-overlay-flat" aria-labelledby="range-dialog-title" data-lab-backdrop-exclude>
  <div class="dialog-panel range-dialog-panel">
    <div class="range-dialog-head">
      <div>
        <p class="eyebrow">Study range</p>
        <h2 id="range-dialog-title">出題範囲を選択</h2>
      </div>
      <button id="close-range-dialog-button" class="secondary-button small" type="button" autofocus>閉じる</button>
    </div>
    <div id="range-toolbar" class="range-toolbar"></div>
    <div id="range-list" class="range-list"></div>
  </div>
</dialog>

<dialog id="mode-visibility-dialog" class="dialog-backdrop study-overlay study-overlay-flat" aria-labelledby="mode-visibility-title" data-lab-backdrop-exclude>
  <div class="dialog-panel range-dialog-panel">
    <div class="range-dialog-head">
      <div>
        <p id="mode-visibility-deck-name" class="eyebrow"></p>
        <h2 id="mode-visibility-title">ホームに表示するモード</h2>
      </div>
    </div>
    <div id="mode-visibility-list" class="range-list"></div>
    <div class="mode-visibility-footer">
      <p id="mode-visibility-status" class="settings-note" role="status"></p>
      <div class="mode-visibility-actions">
        <button id="cancel-mode-visibility-button" class="secondary-button" type="button" autofocus>キャンセル</button>
        <button id="apply-mode-visibility-button" class="primary-button" type="button">適用</button>
      </div>
    </div>
  </div>
</dialog>

<div id="favorite-preset-dialog" class="dialog-backdrop is-hidden" role="dialog" aria-modal="true" aria-labelledby="favorite-preset-dialog-title">
  <div class="dialog-panel favorite-preset-dialog-panel">
    <div class="favorite-preset-dialog-head">
      <div>
        <p class="eyebrow">Favorites</p>
        <h2 id="favorite-preset-dialog-title">お気に入りプリセット</h2>
      </div>
      <button id="close-favorite-preset-dialog-button" class="secondary-button small" type="button">閉じる</button>
    </div>
    <div id="favorite-preset-menu" class="favorite-preset-menu"></div>
  </div>
</div>

<aside id="storage-warning" class="storage-warning is-hidden" aria-label="保存データ">
  <span role="alert"></span>
  <button class="secondary-button small" type="button">再試行</button>
</aside>
`;

wordDeckViews.toast = `
<div id="toast-stack" class="toast-stack" data-lab-backdrop-exclude>
  <div id="deck-undo-toast" class="toast deck-undo-toast">
    <span id="deck-undo-message" role="status" aria-atomic="true"></span>
    <button id="undo-deck-delete-button" type="button" disabled>取り消す</button>
  </div>
  <div id="toast" class="toast" role="status" aria-live="polite" aria-atomic="true"></div>
</div>
`;
