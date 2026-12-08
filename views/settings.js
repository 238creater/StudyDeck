function renderDetailCheckbox(id, title, description) {
  return `<label class="setting-toggle setting-checkbox">
    <input id="${id}" type="checkbox" aria-labelledby="${id}-label"${description ? ` aria-describedby="${id}-help"` : ""} />
    <span class="setting-check-face" aria-hidden="true"><span class="setting-check-line"></span></span>
    <span class="setting-check-copy">
      <strong id="${id}-label">${title}</strong>
      ${description ? `<small id="${id}-help">${description}</small>` : ""}
    </span>
  </label>`;
}

wordDeckViews.settings = `
<section id="detail-settings-screen" class="screen" aria-labelledby="detail-settings-title">
  <header class="topbar compact">
    <button class="icon-button" data-action="back-to-decks" title="単語帳選択へ戻る" aria-label="単語帳選択へ戻る">←</button>
    <div class="topbar-title">
      <p id="detail-deck-name" class="eyebrow"></p>
      <h1 id="detail-settings-title">詳細設定</h1>
    </div>
  </header>

  <div class="settings-grid detail-settings-grid">
    <section class="settings-block bookmark-panel">
      <div class="bookmark-panel-head">
        <div>
          <h2>復習セット</h2>
          <p><strong id="bookmark-count">0</strong> 語を選択中</p>
        </div>
        <div class="bookmark-panel-actions">
          <button id="bookmark-filter-button" class="secondary-button small" type="button">しおり</button>
          <button id="recent-mistake-filter-button" class="secondary-button small" type="button">最近ミス</button>
          <button id="smart-weak-filter-button" class="secondary-button small" type="button">苦手のみ</button>
        </div>
        <button id="bookmark-list-toggle" class="secondary-button small bookmark-list-open-button record-open-button" type="button" aria-haspopup="dialog" aria-controls="bookmark-dialog">復習一覧を見る</button>
      </div>
    </section>

    <section class="settings-block">
      <h2>出題方法</h2>
      <div id="question-order-options" class="question-order-grid" aria-describedby="question-order-note"></div>
      <p id="question-order-note" class="settings-note" aria-hidden="true">復習セットを選択している間はランダムで出題します。</p>
      <button id="open-mode-visibility-button" class="secondary-button record-open-button" type="button" aria-haspopup="dialog" aria-controls="mode-visibility-dialog">ホームに表示するモード</button>
      <details id="deck-field-settings" class="deck-field-settings">
        <summary>項目名</summary>
        <form id="deck-field-form" class="deck-field-form">
          <label>1つ目の項目名<input id="deck-term-label" type="text" maxlength="40" /></label>
          <label>2つ目の項目名<input id="deck-meaning-label" type="text" maxlength="40" /></label>
          <div class="mode-visibility-actions">
            <button id="reset-deck-field-labels" class="secondary-button" type="button">元の見出しに戻す</button>
            <button class="primary-button" type="submit">保存</button>
          </div>
        </form>
      </details>
    </section>

    <section class="settings-block after-study-panel">
      <h2>学習オプション</h2>
      <h3 class="preference-heading">出題・表示</h3>
      <div class="preference-list">
        <div id="choice-candidate-panel">
          ${renderDetailCheckbox("choice-candidate-all-toggle", "選択肢を単語帳全体から作る",
            "オンでも問題は選択範囲内から出題します。同じ品詞を優先し、候補が足りない場合だけ別の品詞で補います。")}
          <div id="supplement-choices-panel">
            ${renderDetailCheckbox("supplement-choices-toggle", "候補不足時に単語帳全体から補充", "出題範囲内で誤答が3つそろわない場合に、単語帳の他の範囲から補います。")}
          </div>
        </div>
        ${renderDetailCheckbox("show-cloze-japanese-toggle", "穴埋め問題で日本語訳を表示",
          "オフにすると、学習中は英文穴埋めだけを表示します。")}
        ${renderDetailCheckbox("cloze-initial-hint-toggle", "記述穴埋めで頭文字ヒントを表示",
          "答えの最初の文字だけをヒントとして表示します。")}
      </div>
      <h3 class="preference-heading">回答判定と回答後の表示</h3>
      <div class="preference-list">
        ${renderDetailCheckbox("require-all-answers-toggle", "記述で必須の正解をすべて回答", "出題されたカードの複数正解が対象です。他のカードの正解は追加で認めます。")}
        ${renderDetailCheckbox("show-other-answers-toggle", "他の正解を表示")}
        ${renderDetailCheckbox("show-answer-variants-toggle", "表記違いを表示")}
        ${renderDetailCheckbox("show-answer-explanation-toggle", "解説を表示")}
        ${renderDetailCheckbox("expand-answer-details-toggle", "詳細情報を初めから展開")}
      </div>
      <h3 class="preference-heading">正誤演出</h3>
      <div class="preference-list">
        ${renderDetailCheckbox("study-result-mark-toggle", "大きな○×を表示",
          "回答後に、正解なら○、不正解なら×を画面中央に表示します。")}
      </div>
      <h3 class="preference-heading">しおり・最近ミス</h3>
      <div class="preference-list">
        ${renderDetailCheckbox("auto-bookmark-wrong-toggle", "間違えた項目を自動でしおりに追加",
          "通常モードの結果表示時に、間違えた単語や問題をまとめて登録します。")}
        ${renderDetailCheckbox("auto-bookmark-challenge-toggle", "チャレンジ失敗時の項目を自動でしおりに追加",
          "失敗した1語または1問だけを登録します。")}
        ${renderDetailCheckbox("include-timeout-recent-toggle", "時間切れを最近ミスに含める",
          "オフにすると、時間切れだけの項目は最近ミスから外します。")}
      </div>
    </section>

    <section class="settings-block goal-settings-panel">
      <h2>今日の目標</h2>
      <div id="goal-options" class="goal-options"></div>
    </section>

    <section class="settings-block favorite-preset-panel">
      <h2>お気に入りプリセット</h2>
      <div class="favorite-preset-form">
        <input id="favorite-preset-name" type="text" aria-label="プリセット名" maxlength="18" placeholder="例: 朝の10問" />
        <button id="save-favorite-preset-button" class="secondary-button small" data-settings-feedback="save" type="button">今の設定を保存</button>
      </div>
      <div id="favorite-preset-list" class="favorite-preset-list"></div>
    </section>

    <section class="settings-block data-management-panel">
      <h2>復習データ管理</h2>
      <div class="data-management-grid">
        <button id="export-deck-csv-button" class="secondary-button small" type="button">CSVを書き出す</button>
        <button id="reset-learning-button" class="secondary-button small settings-destructive" type="button">おまかせをリセット</button>
        <button id="reset-recent-mistakes-button" class="secondary-button small settings-destructive" type="button">最近ミスをリセット</button>
        <button id="reset-study-record-button" class="secondary-button small settings-destructive" type="button">学習記録をリセット</button>
        <button id="detail-clear-bookmarks-button" class="secondary-button small settings-destructive" type="button">しおりを一括解除</button>
      </div>
    </section>
  </div>
</section>

<section id="learning-record-screen" class="screen" aria-labelledby="learning-record-title">
  <header class="topbar compact">
    <button class="icon-button" data-action="back-to-decks" title="単語帳選択へ戻る" aria-label="単語帳選択へ戻る">←</button>
    <div class="topbar-title">
      <p id="learning-record-deck-name" class="eyebrow"></p>
      <h1 id="learning-record-title">学習記録</h1>
    </div>
  </header>

  <div class="settings-grid learning-record-grid">
    <section class="settings-block">
      <div class="record-section-head">
        <h2>今日の学習</h2>
        <button id="open-study-history-button" class="secondary-button small record-open-button" type="button" aria-haspopup="dialog" aria-controls="study-history-dialog">履歴を見る</button>
      </div>
      <div id="record-goal-panel" class="goal-record-panel">
        <div>
          <strong id="record-goal-label">今日の目標</strong>
          <span id="record-goal-detail">0問 / 50問</span>
        </div>
        <div class="goal-progress-track" aria-hidden="true">
          <div id="record-goal-progress" class="goal-progress-fill"></div>
        </div>
      </div>
      <div class="record-summary">
        <div>
          <span id="record-today-correct">0</span>
          <p>正解</p>
        </div>
        <div>
          <span id="record-today-accuracy">0%</span>
          <p>正答率</p>
        </div>
        <div>
          <span id="record-streak-days">0日</span>
          <p>連続学習</p>
          <small id="record-streak-note" hidden>今日は未学習</small>
        </div>
      </div>
    </section>

    <section class="settings-block">
      <div class="weakness-summary-head">
        <h2>弱点サマリー</h2>
        <div class="weakness-summary-tabs">
          <button id="weakness-category-tab" class="secondary-button small is-selected" type="button">分野別</button>
          <button id="weakness-problem-tab" class="secondary-button small" type="button">問題別</button>
        </div>
      </div>
      <div id="weakness-summary-list" class="weakness-summary-list"></div>
    </section>
  </div>
</section>
`;
