# Word Deck

Word Deckは、手持ちのCSVで学習できるブラウザ向け単語帳です。英単語のほか、国名と首都、都道府県と県庁所在地、元素記号と元素名、英文の穴埋め問題などに使えます。HTML・CSS・JavaScriptで動き、アプリの起動にビルドや外部APIは不要です。

## 学習

1. 単語帳の画面で「＋」からCSVを取り込みます。「？」のヘルプには、コピーできるCSV例があります。
2. ホームでモード、出題範囲、問題数を選びます。出題可能数に応じて「10問」「30問」などや「全部（○問）」が表示されます。途中経過があれば、ホームの「続きから」で再開できます。
3. 一覧で語句を検索し、範囲やしおりで絞り込めます。カードを開くと正解や表記違いを編集できます。
4. 学習記録で過去の結果を確認できます。詳細設定では、ホームに出すモード、項目名、回答判定、しおりや最近ミスからの復習などを設定できます。

単語帳形式は、入力項目の両方向を4択と記述で学習できます。英語単語帳の「記述 英語 → 日本語」は、詳細設定の「ホームに表示するモード」から追加できます。穴埋め形式は4択と記述に対応します。通常モードではエンドレスを選べます。チャレンジモードは最初の不正解または時間切れで終了します。PCでは4択に `1`〜`4`、回答後の次の問題への移動に Enter を使えます。

単語帳の4択では、問題文に対して正解になる答えを単語帳全体から特定し、誤答候補から外します。出題範囲内で誤答が3つそろわないときは、単語帳の他の範囲から自動で補います。最初から単語帳全体を候補にしたい場合は、詳細設定の「選択肢を単語帳全体から作る」を使えます。

4択・記述とも、出題側に複数の意味があれば問題カードにまとめて表示します。4択の正解カードには登録順で最初の答えを表示します。詳細設定の「4択で代表の答えを表示」をオフにすると、登録された答えから出題ごとに1つ選びます。

## CSVの作り方

1行目に列名を書き、CSV UTF-8で保存します。カンマを含む項目は二重引用符で囲みます。`lesson`（穴埋めでは `stage`）は出題範囲です。`Lesson1-動詞` と書くと「Lesson1」の下に「動詞」が表示されます。`関東地方` のような範囲名も使えます。

### 英語単語帳

```csv
lesson,english,japanese,part_of_speech
Lesson1-動詞,improve,改善する/上達する,
Lesson1-名詞,method,方法,名詞
Lesson1-形容詞,careful,注意深い,形容詞
Lesson1-副詞,slowly,ゆっくり,副詞
```

従来形式では、複数の意味を `/` で区切ります。任意の `part_of_speech`（別名 `pos`、`品詞`）は、4択で同じ品詞の誤答候補を優先するために使います。複数の品詞は `/` 区切りです。空欄や列の省略時は、範囲名、英単語、日本語訳を使って品詞を推定します。

### 汎用の単語帳

```csv
lesson,都道府県,県庁所在地,answer_format
北海道地方,北海道,札幌市|札幌,grouped
東北地方,岩手県|岩手,盛岡市|盛岡,grouped
関東地方,東京都|東京,新宿区|新宿|東京,grouped
中部地方,岐阜県|岐阜,岐阜市|岐阜,grouped
```

1列目を `lesson` にして、2列目と3列目に異なる項目名を指定します。見出しは学習モードや一覧画面に表示されます。英語・汎用の単語帳には、`explanation`（解説）、`choices`（2列目から3列目への選択肢）、`reverse_choices`（逆方向の選択肢）も追加できます。選択肢は `/` で区切ります。

`answer_format` に `grouped` と書いた行では、`|` は同じ正解の表記違い、`;` は別々の正解です。たとえば `Fe|fe|FE|fE` は4つの表記を正解にし、`Fe` を標準表示にします。`プレトリア;ケープタウン;ブルームフォンテーン` は3つの正解として扱います。詳細設定で「記述で必須の正解をすべて回答」をオンにすると、出題されたカードの各正解が必要になります。記号そのものを登録する場合は `\|`、`\;`、`\\` と書きます。

### 穴埋め問題

```csv
stage,question_english,question_japanese,choices,answer,explanation
Stage1,She _ English every day.,彼女は毎日英語を勉強します。,study/studies/studying/studied,studies,主語がSheなのでstudiesを使います。
```

`question_english` に `_` を1つ入れ、`choices` に `/` 区切りで4つの選択肢を書きます。`answer` はその中の正解です。`explanation` は任意です。`answer_format` を `grouped` にすると、`answer` に複数の正解や表記違いを登録できます。

## データの保存と書き出し

単語帳、しおり、学習履歴、途中経過は、開いたブラウザの `localStorage` に保存されます。端末やブラウザ、URLのホスト名やポートが変わると保存先も変わります。ローカルからGitHub Pagesに移る場合は、書き出したCSVを公開先で取り込みます。

詳細設定の「CSVを書き出す」で、編集した正解・表記違いを含む単語帳を保存できます。書き出した `entry_id` を残したまま同名のCSVを取り込むと、行を並べ替えてもカードを照合できます。同じ保存先で置き換える場合は、照合できたカードのしおりや学習記録を引き継ぎます。学習履歴やしおりはブラウザ側に保存されるデータです。

## GitHubに載せるファイル

| 用途 | 含めるファイル |
| --- | --- |
| アプリ本体 | `index.html`、ルートにあるすべての `.js` と `.css`、`views/` |
| 本体が参照する共通スタイル | `ui-lab/bottom-bar/renderer/bar.css`、`ui-lab/list-toolbar/renderer/styles.css`、`ui-lab/button-feedback/feedback.css` |
| 開発・保守用リポジトリ | `README.md`、`.gitignore`、`tests/`、`ui-lab/` 全体。UIの調整を再現する確定JSON、元コード、手順を含みます。 |

`outputs/` の作成済みExcel・CSV、`design-previews/` の旧試作、個人用・市販教材由来のファイル、`node_modules/`、`.env` は手元に置いてください。

Gitを初期化したフォルダーで、アプリ本体と保守用ファイルをまとめてステージできます。

```powershell
git add -- .gitignore README.md index.html ':(top,glob)*.js' ':(top,glob)*.css' views/ tests/ ui-lab/
git status --short
```

### GitHub Pagesで本体を公開する場合

表の「アプリ本体」と「本体が参照する共通スタイル」を、元のフォルダー構成のまま公開用ブランチのルート、または公開元に指定する `docs/` に置きます。リポジトリの **Settings → Pages** で **Deploy from a branch** を選び、そのブランチとフォルダーを指定します。公開元をアプリ用のファイルに絞ると、開発用の検証ページを保守リポジトリに残せます。[GitHub Pagesの公開元設定](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## テスト

Node.jsが使える環境で実行します。

```powershell
node --test tests/*.test.cjs
```

UIの検証や確定設定の反映手順は [WordDeck UI Lab](ui-lab/README.md) と [本体反映ルール](ui-lab/INTEGRATION_RULES.md) を参照してください。
