wordDeckViews.wordList = `
<section id="word-list-screen" class="screen word-list-screen" aria-labelledby="word-list-title">
  <header class="topbar compact">
    <button class="icon-button" data-action="back-to-decks" type="button" title="単語帳選択へ戻る" aria-label="単語帳選択へ戻る">←</button>
    <div class="topbar-title">
      <p id="word-list-deck-name" class="eyebrow"></p>
      <h1 id="word-list-title">単語一覧</h1>
    </div>
  </header>

  <div class="word-list-toolbar word-list-glass">
    <div id="word-list-search-field" class="word-list-search-field" inert>
      <div class="word-list-search-box">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/></svg>
        <input id="word-search-input" type="search" enterkeyhint="search" aria-label="単語・問題を検索" autocomplete="off" placeholder="英語・日本語で検索" />
        <button id="clear-word-search-button" class="word-list-toolbar-button" type="button" aria-label="検索文字をクリア" hidden>×</button>
      </div>
      <button id="word-list-search-close" class="word-list-toolbar-button" type="button" aria-label="検索欄を閉じる">閉じる</button>
    </div>
    <div class="word-list-toolbar-controls">
      <div class="word-list-toolbar-status">
        <strong id="word-list-visible-count" role="status"></strong>
        <span id="word-list-search-summary" hidden></span>
      </div>
      <button id="word-list-search-toggle" class="word-list-toolbar-button" type="button" aria-label="検索を開く" aria-expanded="false" aria-controls="word-list-search-field" title="検索">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/></svg>
      </button>
      <button id="word-list-filter-toggle" class="word-list-toolbar-button" type="button" aria-label="絞り込み" aria-haspopup="dialog" aria-controls="word-list-filter-panel">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M8 12h8m-5 5h2"/></svg>
        絞り込み
      </button>
      <button id="word-list-select-toggle" class="word-list-toolbar-button word-list-select-action" type="button" aria-pressed="false">選択</button>
    </div>
  </div>
  <div id="word-list-filter-chips" class="word-list-filter-chips" aria-label="適用中の条件" hidden></div>

  <dialog id="word-list-filter-panel" class="word-list-modal word-list-filter-sheet" aria-labelledby="word-list-filter-title">
    <div class="word-list-modal-panel word-list-filter-surface">
      <header class="word-list-modal-head word-list-filter-drag-area">
        <div class="word-list-filter-heading">
          <h2 id="word-list-filter-title" tabindex="-1" autofocus>絞り込み</h2>
          <button id="word-list-filter-reset" class="secondary-button small" data-settings-feedback="clear" type="button">クリア</button>
        </div>
      </header>
      <div class="word-list-filter-body">
        <div class="word-list-filter-options">
          <button id="word-search-bookmark-filter" class="word-list-filter-option" type="button" aria-pressed="false"><span class="word-list-filter-label">しおりのみ</span></button>
        </div>
        <div id="word-search-filters" class="word-list-filter-groups"></div>
      </div>
      <footer class="word-list-filter-actions">
        <button id="word-list-filter-cancel" class="secondary-button" data-sheet-action-label="キャンセル" data-settings-feedback="cancel" type="button">キャンセル</button>
        <button id="word-list-filter-apply" class="primary-button" data-settings-feedback="apply" type="button">適用</button>
      </footer>
    </div>
  </dialog>
  <div id="word-list-selection-bar" class="word-list-selection-dock" aria-label="選んだ項目のしおり操作" inert>
    <strong id="word-list-selection-count" role="status">0件選択中</strong>
    <button id="word-list-bulk-bookmark-button" class="word-list-dock-button" type="button" disabled>しおりに追加</button>
    <button id="word-list-bulk-unbookmark-button" class="word-list-dock-button" type="button" disabled>しおりを解除</button>
  </div>

  <dialog id="word-detail-panel" class="word-list-modal" aria-labelledby="word-detail-title">
    <div class="dialog-panel word-detail-panel word-list-modal-panel">
      <div class="word-detail-panel-head">
        <div>
          <p id="word-detail-deck-name" class="eyebrow"></p>
          <h2 id="word-detail-title">問題詳細</h2>
        </div>
        <button class="secondary-button small" data-action="close-word-detail" type="button" autofocus>閉じる</button>
      </div>
      <article class="word-detail-card">
        <div id="word-detail-range" class="word-detail-range"></div>
        <section class="word-detail-block">
          <h2 id="word-detail-main-label">英文</h2>
          <p id="word-detail-main" class="word-detail-main"></p>
        </section>
        <section class="word-detail-block">
          <h2 id="word-detail-sub-label">日本語訳</h2>
          <p id="word-detail-sub"></p>
        </section>
        <section id="word-detail-answer-block" class="word-detail-block">
          <h2>正解</h2>
          <p id="word-detail-answer"></p>
        </section>
        <p id="word-detail-variants" class="word-detail-range" hidden></p>
        <p id="word-detail-explanation" hidden></p>
        <button id="word-answer-edit-button" class="secondary-button word-detail-bookmark-button" type="button" aria-expanded="false" aria-controls="word-answer-editor">正解・表記を編集</button>
        <form id="word-answer-editor" hidden>
          <div id="word-answer-editor-fields"></div>
          <div class="mode-visibility-actions">
            <button id="word-answer-edit-cancel" class="secondary-button" type="button">キャンセル</button>
            <button class="primary-button" type="submit">保存</button>
          </div>
        </form>
        <button id="word-detail-bookmark-button" class="secondary-button word-detail-bookmark-button" type="button">しおりに追加</button>
      </article>
    </div>
  </dialog>

  <div id="word-list-content" class="word-list-content"></div>
  <div id="word-search-results" class="word-search-results is-hidden"></div>
</section>
`;
