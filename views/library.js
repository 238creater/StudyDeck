wordDeckViews.library = `
<section id="deck-screen" class="screen is-active" aria-labelledby="deck-title">
  <header class="topbar library-heading">
    <div>
      <p class="eyebrow">Word Deck</p>
      <h1 id="deck-title">単語帳</h1>
    </div>
    <div class="library-actions">
      <button id="open-csv-help-button" class="library-help-button" type="button" aria-label="CSVの作り方" aria-haspopup="dialog" aria-controls="csv-help-dialog">?</button>
      <label class="library-import-button" title="CSVを取り込む">
        <span aria-hidden="true">＋</span>
        <input id="csv-input" type="file" accept=".csv,text/csv" aria-label="CSVを取り込む" />
      </label>
    </div>
  </header>

  <div class="library-sample-actions" role="group" aria-label="サンプルの追加">
    <button id="load-sample-button" class="secondary-button small" type="button">単語サンプルを追加</button>
    <button id="load-cloze-sample-button" class="secondary-button small" type="button">穴埋めサンプルを追加</button>
  </div>
  <p class="deck-list-hint" id="deck-list-hint" hidden>タップで開く · 左スワイプで削除</p>
  <div id="deck-list" class="deck-list"></div>
  <p id="deck-list-empty" class="empty-state library-empty" hidden>CSVを取り込むと、ここに単語帳が並びます。</p>
</section>

<dialog id="csv-help-dialog" class="dialog-backdrop study-overlay" aria-labelledby="csv-help-title" data-lab-backdrop-exclude>
  <div class="dialog-panel csv-help-panel">
    <header class="range-dialog-head">
      <h2 id="csv-help-title">CSVの作り方</h2>
      <button id="close-csv-help-button" class="secondary-button small" type="button" autofocus>閉じる</button>
    </header>
    <div class="csv-help-content" tabindex="0">
      <p>1行目は列名、2行目からはデータです。CSV UTF-8で保存し、カンマを含む項目は二重引用符で囲みます。</p>
      <section class="csv-help-section" aria-labelledby="csv-range-title">
        <h3 id="csv-range-title">出題範囲と一覧の分類</h3>
        <p><code>lesson</code>（穴埋めでは <code>stage</code>）に <code>Lesson1-動詞</code> と書くと、出題範囲と一覧で「Lesson1」の下に「動詞」が表示されます。<code>中部地方</code> のようにハイフンを入れず、範囲名だけを書くこともできます。</p>
      </section>
      <section class="csv-help-section" aria-labelledby="word-csv-title">
        <h3 id="word-csv-title">英語単語帳CSV</h3>
        <dl>
          <dt>必須の列</dt><dd><code>lesson</code>（出題範囲）、<code>english</code>（英単語）、<code>japanese</code>（意味）</dd>
          <dt>任意の列</dt><dd><code>part_of_speech</code>（品詞）。<code>pos</code> や <code>品詞</code> も使えます。動詞・名詞・形容詞・副詞・その他を指定でき、複数の品詞は <code>/</code> で区切ります。</dd>
        </dl>
        <p>品詞は4択の誤答を同じ品詞から優先して選ぶときに使います。品詞のセルが空欄なら <code>Lesson1-動詞</code> などの範囲名から判定し、範囲名に品詞がなければ英単語と訳から推定します。</p>
        <p>従来形式では複数の意味を <code>/</code> で区切ります。複数の正解や表記違いをグループで指定する場合は、下の「複数の正解と表記違い」を参照してください。</p>
        <pre><code id="word-csv-example">lesson,english,japanese,part_of_speech
Lesson1-動詞,improve,改善する/上達する,
Lesson1-名詞,method,方法,名詞
Lesson1-形容詞,careful,注意深い,形容詞
Lesson1-副詞,slowly,ゆっくり,副詞</code></pre>
        <div class="csv-help-actions">
          <button class="secondary-button small" data-copy-csv="word-csv-example" type="button">単語帳の例をコピー</button>
        </div>
      </section>
      <section class="csv-help-section" aria-labelledby="generic-csv-title">
        <h3 id="generic-csv-title">汎用の単語帳CSV</h3>
        <p>1列目は <code>lesson</code>（出題範囲）です。2列目と3列目には、<code>単語,意味</code> や <code>漢字,読み</code> のように異なる見出しを付けます。見出しは出題モードと一覧の検索欄・項目詳細に使われます。</p>
        <p><code>lesson,単語,意味</code> なら、4択と記述の両方で「単語 → 意味」「意味 → 単語」を選べます。取り込み後は詳細設定で項目名やホームに表示するモードを変更できます。</p>
        <p>汎用形式で「Lesson1の動詞」のように分類したい場合も <code>lesson</code> に <code>Lesson1-動詞</code> と書きます。品詞列は英語単語帳形式で使えます。</p>
        <pre><code id="generic-csv-example">lesson,都道府県,県庁所在地,answer_format
北海道地方,北海道,札幌市|札幌,grouped
東北地方,岩手県|岩手,盛岡市|盛岡,grouped
関東地方,東京都|東京,新宿区|新宿|東京,grouped
中部地方,岐阜県|岐阜,岐阜市|岐阜,grouped</code></pre>
        <div class="csv-help-actions">
          <button class="secondary-button small" data-copy-csv="generic-csv-example" type="button">汎用の例をコピー</button>
        </div>
      </section>
      <section class="csv-help-section" aria-labelledby="word-csv-options-title">
        <h3 id="word-csv-options-title">選択肢と解説</h3>
        <p>英語・汎用どちらの単語帳でも、<code>explanation</code> に解説、<code>choices</code> と <code>reverse_choices</code> に順方向・逆方向の選択肢を書けます。選択肢は <code>/</code> で区切ります。列を省略した場合も、単語帳から誤答候補を探します。</p>
        <p>4択には問題ごとに異なる誤答が3つ必要です。別の行にある答えでも、表示された問題文の正解になるものは誤答から外れます。出題範囲内で候補が足りないときは、単語帳の他の範囲から自動で補います。記述は1件から学習できます。</p>
      </section>
      <section class="csv-help-section" aria-labelledby="csv-answer-format-title">
        <h3 id="csv-answer-format-title">複数の正解と表記違い</h3>
        <p><code>answer_format</code> に <code>grouped</code> と書いた行で使えます。英語・汎用の単語帳では両方向、穴埋めでは <code>answer</code> が対象です。</p>
        <dl>
          <dt><code>|</code> で区切る</dt><dd><code>岐阜県|岐阜</code> のように同じ正解の表記を登録します。先頭が標準表示で、どの表記でも正解です。</dd>
          <dt><code>;</code> で区切る</dt><dd><code>プレトリア;ケープタウン;ブルームフォンテーン</code> のように別々の正解を登録します。「記述で必須の正解をすべて回答」をオンにすると、そのカードに登録した各正解が必要です。</dd>
        </dl>
        <p>単語帳の4択・記述で出題側に複数の意味がある場合、すべての意味を問題カードに表示します。4択の正解カードに表示する答えは1つです。詳細設定の「4択で代表の答えを表示」をオフにすると、出題ごとに登録された答えから1つ選びます。</p>
        <p>記号そのものを登録するときは <code>\\;</code>、<code>\\|</code>、バックスラッシュは <code>\\\\</code> と書きます。</p>
      </section>
      <section class="csv-help-section" aria-labelledby="cloze-csv-title">
        <h3 id="cloze-csv-title">穴埋め問題CSV</h3>
        <dl>
          <dt>必須の列</dt><dd><code>stage</code>（出題範囲）、<code>question_english</code>（英文）、<code>question_japanese</code>（日本語訳）、<code>choices</code>（選択肢）、<code>answer</code>（正解）</dd>
          <dt>任意の列</dt><dd><code>explanation</code>（解説）</dd>
        </dl>
        <p>英文には <code>_</code> を1つ入れます。選択肢を <code>/</code> で区切って4つ入れ、正解はその中の1つにします。</p>
        <pre><code id="cloze-csv-example">stage,question_english,question_japanese,choices,answer,explanation
Stage1,She _ English every day.,彼女は毎日英語を勉強します。,study/studies/studying/studied,studies,主語がSheなのでstudiesを使います。</code></pre>
        <div class="csv-help-actions">
          <button class="secondary-button small" data-copy-csv="cloze-csv-example" type="button">穴埋めの例をコピー</button>
        </div>
      </section>
    </div>
  </div>
</dialog>
`;

wordDeckViews.deckCard = `
<template id="deck-card-template">
  <article class="deck-swipe-card">
    <button class="deck-card" data-swipe-surface type="button" aria-keyshortcuts="ArrowLeft">
      <span class="deck-card-copy">
        <strong class="deck-card-title"></strong>
        <span class="deck-card-meta"></span>
      </span>
      <span class="deck-card-chevron" aria-hidden="true"></span>
    </button>
    <button class="deck-delete-action" data-role="delete" type="button" tabindex="-1" aria-hidden="true" inert>削除</button>
  </article>
</template>
`;
