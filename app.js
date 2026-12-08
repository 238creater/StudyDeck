const STORAGE_KEY = "word-deck-app:v1";
const DECK_DATA_KEYS = ["bookmarks", "learning", "progress", "stats", "presets", "homeModes", "deckOptions", "answerEdits"];
const FORWARD_WRITTEN_MODE_ID = "input-en-ja";

const modes = [
  { id: "choice-en-ja", label: "4択 英語 → 日本語", type: "choice", fromTerm: true, instruction: "英単語の意味を選んでください" },
  { id: "choice-ja-en", label: "4択 日本語 → 英語", type: "choice", instruction: "日本語に合う英単語を選んでください" },
  { id: FORWARD_WRITTEN_MODE_ID, label: "記述 英語 → 日本語", type: "input", fromTerm: true, instruction: "英単語の意味を日本語で入力してください" },
  { id: "input-ja-en", label: "記述 日本語 → 英語", type: "input", instruction: "日本語に合う英単語を入力してください" },
  { id: "cloze-choice", label: "4択 穴埋め", type: "choice", deckKind: "cloze", instruction: "空欄に入る語を選んでください" },
  { id: "cloze-input", label: "記述 穴埋め", type: "input", deckKind: "cloze", instruction: "空欄に入る語を入力してください" },
];
const DEFAULT_MODE_ID = "choice-en-ja";
const DEFAULT_CLOZE_MODE_ID = "cloze-choice";
const WEAKNESS_SUMMARY_LIMIT = 10;
const STUDY_HISTORY_PAGE_SIZE = 20;
const lessonOrder = new Intl.Collator("ja", { numeric: true });

const countOptions = [
  { id: "10", label: "10問", value: 10 },
  { id: "30", label: "30問", value: 30 },
  { id: "50", label: "50問", value: 50 },
  { id: "100", label: "100問", value: 100 },
  { id: "all", label: "全部", value: "all" },
  { id: "endless", label: "エンドレス", value: "endless" },
];

const timeLimitOptions = [
  { id: "none", label: "なし", value: null },
  { id: "5", label: "5秒", value: 5 },
  { id: "10", label: "10秒", value: 10 },
  { id: "15", label: "15秒", value: 15 },
  { id: "30", label: "30秒", value: 30 },
];

const questionOrderOptions = [
  { id: "random", label: "ランダム" },
  { id: "smart", label: "おまかせ" },
];

const CHOICE_CANDIDATE_SCOPE_RANGE = "range";
const CHOICE_CANDIDATE_SCOPE_DECK = "deck";
const PART_OF_SPEECH_DATA_VERSION = 1;
const partOrder = ["動詞", "名詞", "形容詞", "副詞・その他"];
const goalOptions = [
  { id: "30", label: "30問", value: 30 },
  { id: "50", label: "50問", value: 50 },
  { id: "100", label: "100問", value: 100 },
  { id: "none", label: "なし", value: 0 },
];

document.body.classList.toggle("standalone-display", isStandaloneDisplay());

const sampleDeck = {
  id: "sample-basic",
  name: "サンプル単語帳",
  createdAt: new Date().toISOString(),
  words: [
    { lesson: "Stage1-動詞", english: "improve", japanese: ["改善する", "上達する"] },
    { lesson: "Stage1-動詞", english: "increase", japanese: ["増える", "増やす"] },
    { lesson: "Stage1-名詞", english: "method", japanese: ["方法"] },
    { lesson: "Stage1-名詞", english: "purpose", japanese: ["目的"] },
    { lesson: "Stage1-名詞", english: "result", japanese: ["結果"] },
    { lesson: "Stage2-動詞", english: "compare", japanese: ["比較する"] },
    { lesson: "Stage2-動詞", english: "decide", japanese: ["決める"] },
    { lesson: "Stage2-動詞", english: "explain", japanese: ["説明する"] },
    { lesson: "Stage2-動詞", english: "include", japanese: ["含む"] },
    { lesson: "多義語", english: "notice", japanese: ["気づく", "通知"] },
  ],
};

const sampleClozeDeck = {
  id: "sample-cloze",
  name: "サンプル穴埋め問題",
  kind: "cloze",
  createdAt: new Date().toISOString(),
  words: [
    {
      lesson: "Stage1-前置詞",
      english: "Jackets are required for club members in the main dining room _ casual dress is acceptable in all other areas of the club.",
      japanese: ["クラブの他の場所では普段着が許される一方、主食堂内では、クラブ会員はジャケットが必要である。"],
      choices: ["while", "during", "because", "unless"],
      answer: "while",
      explanation: "空所後には「他の場所では普段着が許される」という内容が続き、空所前の「主食堂ではジャケットが必要」と対比されています。このように前後の内容を比べて「一方で」とつなぐ場合は while が適切です。during は期間を表す名詞の前に置く前置詞なので、この文のように節をつなぐことはできません。",
    },
    {
      lesson: "Stage1-前置詞",
      english: "The completed application form must be submitted to the human resources department _ Friday to be considered for the training program.",
      japanese: ["研修プログラムの対象となるためには、記入済みの申込書を金曜日までに人事部へ提出しなければならない。"],
      choices: ["by", "on", "at", "with"],
      answer: "by",
      explanation: "Friday は提出の期限を表しているため、期限を示す前置詞 by を使います。by Friday は「金曜日までに」という意味で、その時点より前に完了している必要があります。on Friday は単に「金曜日に」という意味なので、締め切りを表すこの文では不自然です。",
    },
    {
      lesson: "Stage1-接続詞",
      english: "The meeting was canceled _ the heavy rain.",
      japanese: ["大雨のため会議は中止された。"],
      choices: ["because of", "despite", "although", "while"],
      answer: "because of",
      explanation: "空所後の the heavy rain は名詞句なので、理由を表す because of が入ります。because は後ろに主語と動詞を含む節を置く語ですが、because of は名詞句を続ける形です。despite は「にもかかわらず」という逆接を表すため、会議が中止された理由を示すこの文には合いません。",
    },
    {
      lesson: "Stage2-句動詞",
      english: "Please fill _ this form before noon.",
      japanese: ["正午までにこの用紙に記入してください。"],
      choices: ["out", "up", "off", "by"],
      answer: "out",
      explanation: "fill out this form で「この用紙に記入する」という意味になります。書類や申込書などの空欄を埋める場合によく使われる表現です。fill up は容器などを満たす意味、fill in も記入する意味で使われますが、この選択肢では out が最も自然です。",
    },
    {
      lesson: "Stage2-句動詞",
      english: "We need to look _ the proposal carefully.",
      japanese: ["私たちはその提案を注意深く調べる必要がある。"],
      choices: ["over", "down", "away", "between"],
      answer: "over",
      explanation: "look over は「ざっと目を通す」「確認する」という意味の句動詞です。proposal の内容を注意深く確認するという文脈なので over が適切です。look down は「見下ろす」「軽蔑する」、look away は「目をそらす」という意味になり、文意に合いません。",
    },
    {
      lesson: "Stage2-接続詞",
      english: "Please contact our support team immediately _ you have any questions about the updated billing procedure.",
      japanese: ["更新された請求手続きについて質問がある場合は、すぐにサポートチームへ連絡してください。"],
      choices: ["if", "unless", "despite", "during"],
      answer: "if",
      explanation: "空所後には you have any questions という節が続いており、「もし質問がある場合は」という条件を表しています。そのため if が適切です。unless は「もし〜でないなら」という否定条件を表すため、この文では意味が逆になります。despite や during は前置詞なので、このような節を直接つなげません。",
    },
    {
      lesson: "Stage3-前置詞",
      english: "The invoice is attached _ this email.",
      japanese: ["請求書はこのメールに添付されています。"],
      choices: ["to", "for", "by", "at"],
      answer: "to",
      explanation: "be attached to ... で「...に添付されている」という意味になります。メールにファイルや請求書が添付されている場合は attached to this email が自然な形です。for は目的、by は行為者や期限、at は場所や時点を表すことが多く、この表現では to を使います。",
    },
    {
      lesson: "Stage3-語法",
      english: "The regional sales manager is responsible _ coordinating the launch schedule with several local distributors.",
      japanese: ["地域営業部長は、複数の現地販売業者と発売スケジュールを調整する責任がある。"],
      choices: ["for", "to", "with", "about"],
      answer: "for",
      explanation: "be responsible for ... は「...に責任がある」「...を担当している」という意味の定型表現です。空所後には coordinating the launch schedule という動名詞句が続いており、担当内容を表しています。responsible to は「誰に対して責任を負うか」を表す場合に使われます。",
    },
    {
      lesson: "Stage3-接続詞",
      english: "The office will remain open _ the renovation.",
      japanese: ["改装中も事務所は営業を続けます。"],
      choices: ["during", "while", "because", "although"],
      answer: "during",
      explanation: "the renovation は期間を表す名詞句なので、前置詞 during を使います。during the renovation で「改装中に」という意味です。while は後ろに主語と動詞を含む節を置く接続詞なので、名詞句だけが続くこの文では使えません。",
    },
    {
      lesson: "Stage4-語法",
      english: "Employees are required _ their ID cards.",
      japanese: ["従業員はIDカードを着用することが求められている。"],
      choices: ["to wear", "wearing", "wear", "worn"],
      answer: "to wear",
      explanation: "be required to do は「...することを求められる」という意味の受動態の表現です。この文では従業員がIDカードを着用することを求められているため、to wear が正解です。required の後ろに動詞を続ける場合は to 不定詞にするのが基本です。",
    },
  ],
};

let pendingDeckNormalizationSave = false;
const storage = createWordDeckStorage(STORAGE_KEY);
const normalizedDeckCache = new WeakMap();
const deckStudyCache = new WeakMap();
const emptyAnswerEdits = Object.freeze({});
const defaultDeckOptions = {
  fieldNames: null, supplementChoices: false, requireAll: false,
  showOtherAnswers: true, showVariants: true, showExplanation: true, expandAnswerDetails: false,
};
const deckOptionToggles = {
  "supplement-choices-toggle": "supplementChoices",
  "require-all-answers-toggle": "requireAll",
  "show-other-answers-toggle": "showOtherAnswers",
  "show-answer-variants-toggle": "showVariants",
  "show-answer-explanation-toggle": "showExplanation",
  "expand-answer-details-toggle": "expandAnswerDetails",
};
let savedState = null;
let storageError = false;
let storageReadBlocked = false;
let cardMigrationPending = false;
let stateDirty = false;
let state = loadState();
let selectedDeckId = null;
let setup = {
  mode: DEFAULT_MODE_ID,
  groups: [],
  count: "10",
  questionOrder: "random",
  timeLimit: "none",
  challenge: false,
  choiceCandidateScope: normalizeChoiceCandidateScope(state.settings?.choiceCandidateScope),
  bookmarkedOnly: false,
  reviewSources: {
    bookmarks: false,
    recentMistakes: false,
    smartWeak: false,
  },
};
let session = null;
let reviewListSnapshot = null;
let weaknessSummaryView = "category";


const screens = {
  decks: document.querySelector("#deck-screen"),
  setup: document.querySelector("#setup-screen"),
  detailSettings: document.querySelector("#detail-settings-screen"),
  learningRecord: document.querySelector("#learning-record-screen"),
  wordList: document.querySelector("#word-list-screen"),
  study: document.querySelector("#study-screen"),
  result: document.querySelector("#result-screen"),
};

const appShell = document.querySelector(".app-shell");
const deckList = document.querySelector("#deck-list");
const resetDeckSwipe = enableDeckSwipe(deckList, deleteDeckCard);
const csvInput = document.querySelector("#csv-input");
const csvHelpDialog = document.querySelector("#csv-help-dialog");
const openCsvHelpButton = document.querySelector("#open-csv-help-button");
const csvHelp = createAnimatedDialog(csvHelpDialog, openCsvHelpButton, {
  onShow: syncVisibleToastContainer,
  onClose: syncToastContainer,
});
const activeDeckName = document.querySelector("#active-deck-name");
const detailDeckName = document.querySelector("#detail-deck-name");
const modeOptions = document.querySelector("#mode-options");
const rangeToolbar = document.querySelector("#range-toolbar");
const lessonOptions = document.querySelector("#range-list");
const rangeSummaryTitle = document.querySelector("#range-summary-title");
const rangeSummaryDetail = document.querySelector("#range-summary-detail");
const openRangeDialogButton = document.querySelector("#open-range-dialog-button");
const appBottomNav = document.querySelector("#app-bottom-nav");
const updateNavRefraction = createNavigationRefraction(appBottomNav);
let syncBottomBar = null;
const bottomWordListButton = document.querySelector("#bottom-word-list-button");
const learningRecordDeckName = document.querySelector("#learning-record-deck-name");
const favoritePresetMenuButton = document.querySelector("#favorite-preset-menu-button");
const favoritePresetDialog = document.querySelector("#favorite-preset-dialog");
const favoritePresetMenu = document.querySelector("#favorite-preset-menu");
const closeFavoritePresetDialogButton = document.querySelector("#close-favorite-preset-dialog-button");
const clozeExplanationDialog = document.querySelector("#cloze-explanation-dialog");
const closeClozeExplanationButton = document.querySelector("#close-cloze-explanation-button");
const clozeExplanationAnswer = document.querySelector("#cloze-explanation-answer");
const clozeExplanationText = document.querySelector("#cloze-explanation-text");
const favoritePresetName = document.querySelector("#favorite-preset-name");
const saveFavoritePresetButton = document.querySelector("#save-favorite-preset-button");
const favoritePresetList = document.querySelector("#favorite-preset-list");
const goalOptionsEl = document.querySelector("#goal-options");
const recordGoalPanel = document.querySelector("#record-goal-panel");
const recordGoalLabel = document.querySelector("#record-goal-label");
const recordGoalDetail = document.querySelector("#record-goal-detail");
const recordGoalProgress = document.querySelector("#record-goal-progress");
const recordGoalTrack = recordGoalProgress.parentElement;
const recordTodayCorrect = document.querySelector("#record-today-correct");
const recordTodayAccuracy = document.querySelector("#record-today-accuracy");
const recordStreakDays = document.querySelector("#record-streak-days");
const recordStreakNote = document.querySelector("#record-streak-note");
const openStudyHistoryButton = document.querySelector("#open-study-history-button");
const studyHistoryDialog = document.querySelector("#study-history-dialog");
const studyHistoryDeckName = document.querySelector("#study-history-deck-name");
const studyHistoryList = document.querySelector("#study-history-list");
const closeStudyHistoryButton = document.querySelector("#close-study-history-button");
const weaknessCategoryTab = document.querySelector("#weakness-category-tab");
const weaknessProblemTab = document.querySelector("#weakness-problem-tab");
const weaknessSummaryList = document.querySelector("#weakness-summary-list");
const resultGoalPanel = document.querySelector("#result-goal-panel");
const resultWrongList = document.querySelector("#wrong-list");
const wordListScreen = document.querySelector("#word-list-screen");
const wordListDeckName = document.querySelector("#word-list-deck-name");
const wordListSelectToggle = document.querySelector("#word-list-select-toggle");
const wordListSelectionBar = document.querySelector("#word-list-selection-bar");
const wordListSelectionCount = document.querySelector("#word-list-selection-count");
const wordListBulkBookmarkButton = document.querySelector("#word-list-bulk-bookmark-button");
const wordListBulkUnbookmarkButton = document.querySelector("#word-list-bulk-unbookmark-button");
document.body.appendChild(wordListSelectionBar);
const wordSearchInput = document.querySelector("#word-search-input");
const clearWordSearchButton = document.querySelector("#clear-word-search-button");
const wordSearchToggle = document.querySelector("#word-list-search-toggle");
const wordSearchField = document.querySelector("#word-list-search-field");
const wordFilterToggle = document.querySelector("#word-list-filter-toggle");
const wordFilterDialog = document.querySelector("#word-list-filter-panel");
const wordFilterChips = document.querySelector("#word-list-filter-chips");
const wordBookmarkFilter = document.querySelector("#word-search-bookmark-filter");
const wordSearchFilters = document.querySelector("#word-search-filters");
const wordListContent = document.querySelector("#word-list-content");
const wordSearchResults = document.querySelector("#word-search-results");
const wordDetailPanel = document.querySelector("#word-detail-panel");
const wordDetailDeckName = document.querySelector("#word-detail-deck-name");
const wordDetailRange = document.querySelector("#word-detail-range");
const wordDetailMainLabel = document.querySelector("#word-detail-main-label");
const wordDetailMain = document.querySelector("#word-detail-main");
const wordDetailSubLabel = document.querySelector("#word-detail-sub-label");
const wordDetailSub = document.querySelector("#word-detail-sub");
const wordDetailAnswerBlock = document.querySelector("#word-detail-answer-block");
const wordDetailAnswer = document.querySelector("#word-detail-answer");
const wordDetailExplanation = document.querySelector("#word-detail-explanation");
const wordDetailBookmarkButton = document.querySelector("#word-detail-bookmark-button");
document.body.appendChild(wordDetailPanel);
const bookmarkCount = document.querySelector("#bookmark-count");
const bookmarkFilterButton = document.querySelector("#bookmark-filter-button");
const recentMistakeFilterButton = document.querySelector("#recent-mistake-filter-button");
const smartWeakFilterButton = document.querySelector("#smart-weak-filter-button");
const bookmarkListToggle = document.querySelector("#bookmark-list-toggle");
const bookmarkList = document.querySelector("#bookmark-list");
const reviewDeckName = document.querySelector("#review-deck-name");
const reviewListSummary = document.querySelector("#review-list-summary");
const bookmarkTabButton = document.querySelector("#bookmark-tab-button");
const recentMistakeTabButton = document.querySelector("#recent-mistake-tab-button");
const countOptionsEl = document.querySelector("#count-options");
const questionOrderOptionsEl = document.querySelector("#question-order-options");
const questionOrderNote = document.querySelector("#question-order-note");
const choiceCandidatePanel = document.querySelector("#choice-candidate-panel");
const choiceCandidateAllToggle = document.querySelector("#choice-candidate-all-toggle");
const resetLearningButton = document.querySelector("#reset-learning-button");
const resetRecentMistakesButton = document.querySelector("#reset-recent-mistakes-button");
const resetStudyRecordButton = document.querySelector("#reset-study-record-button");
const detailClearBookmarksButton = document.querySelector("#detail-clear-bookmarks-button");
const timeOptionsEl = document.querySelector("#time-options");
const continuePanel = document.querySelector("#continue-panel");
const continueDetail = document.querySelector("#continue-detail");
const continueStudyButton = document.querySelector("#continue-study-button");
const discardProgressButton = document.querySelector("#discard-progress-button");
const challengeToggle = document.querySelector("#challenge-toggle");
const autoBookmarkWrongToggle = document.querySelector("#auto-bookmark-wrong-toggle");
const autoBookmarkChallengeToggle = document.querySelector("#auto-bookmark-challenge-toggle");
const includeTimeoutRecentToggle = document.querySelector("#include-timeout-recent-toggle");
const showClozeJapaneseToggle = document.querySelector("#show-cloze-japanese-toggle");
const clozeInitialHintToggle = document.querySelector("#cloze-initial-hint-toggle");
const startButton = document.querySelector("#start-button");
const startNote = document.querySelector("#start-note");
const startSummary = document.querySelector("#start-summary");
const storageWarning = document.querySelector("#storage-warning");
const floatingStartBar = document.querySelector("#floating-start-bar");
const floatingStartButton = document.querySelector("#floating-start-button");
const floatingStartTitle = document.querySelector("#floating-start-title");
const floatingStartDetail = document.querySelector("#floating-start-detail");
const questionCount = document.querySelector("#question-count");
const accuracy = document.querySelector("#accuracy");
const timeBar = document.querySelector("#time-bar");
const timeBarTrack = timeBar.querySelector(".study-timer-track");
const timeBarFill = document.querySelector("#time-bar-fill");
const timeBarText = document.querySelector("#time-bar-text");
const questionText = document.querySelector("#question-text");
const studyReadingWindow = document.querySelector("#study-reading-window");
const bookmarkCurrentButton = document.querySelector("#bookmark-current-button");
const hintCurrentButton = document.querySelector("#hint-current-button");
const studyHintDescription = document.querySelector("#study-hint-description");
const clozeExplanationButton = document.querySelector("#cloze-explanation-button");
const feedback = document.querySelector("#feedback");
const answerNote = document.querySelector("#answer-note");
const answerArea = document.querySelector("#answer-area");
const nextButton = document.querySelector("#next-button");
const studyResultMarkToggle = document.querySelector("#study-result-mark-toggle");
const studyModeLabel = document.querySelector("#study-mode-label");
const studyTitle = document.querySelector("#study-title");
const studyReading = wordDeckStudyPresentation.createReading({
  windowElement: studyReadingWindow,
  content: questionText,
  nav: document.querySelector("#study-reading-nav"),
  languages: document.querySelector("#study-languages"),
  pager: document.querySelector("#study-pager"),
  number: document.querySelector("#study-page-number"),
  previous: document.querySelector("#study-previous-page"),
  next: document.querySelector("#study-next-page"),
});
const studyFeedback = wordDeckStudyPresentation.createFeedback(document.querySelector("#feedback-float"));
let studyViewportFrame;
let studyReadingLayoutTimer;
let studyViewportHeight;
let studyViewportTop;
let studyViewportWidth;
let studyRestingViewportHeight;
let studyKeyboardHeight;
let studyKeyboardOpen = false;
const toggleWrongBookmarksButton = document.querySelector("#toggle-wrong-bookmarks-button");
const quitDialog = document.querySelector("#quit-dialog");
const confirmDialogPanel = quitDialog.querySelector(".dialog-panel");
const reviewConfirmDialog = document.querySelector("#review-confirm-dialog");
const bookmarkDialog = document.querySelector("#bookmark-dialog");
const rangeDialog = document.querySelector("#range-dialog");
const openModeVisibilityButton = document.querySelector("#open-mode-visibility-button");
const modeVisibilityDialog = document.querySelector("#mode-visibility-dialog");
const modeVisibilityList = document.querySelector("#mode-visibility-list");
const applyModeVisibilityButton = document.querySelector("#apply-mode-visibility-button");
const modeVisibilityOverlay = createAnimatedDialog(modeVisibilityDialog, openModeVisibilityButton, {
  onShow: syncVisibleToastContainer,
  onClose: syncToastContainer,
});
const clearBookmarksButton = document.querySelector("#clear-bookmarks-button");
const closeBookmarkDialogButton = document.querySelector("#close-bookmark-dialog-button");
const closeRangeDialogButton = document.querySelector("#close-range-dialog-button");
const reviewOverlay = createAnimatedDialog(bookmarkDialog, bookmarkListToggle, {
  onShow: syncVisibleToastContainer,
  onClose: () => {
    reviewListSnapshot = null;
    renderedReviewList = null;
    syncToastContainer();
  },
});
const rangeOverlay = createAnimatedDialog(rangeDialog, openRangeDialogButton, {
  onShow: syncVisibleToastContainer,
  beforeClose: applyRangeSelection,
  onClose: () => {
    syncToastContainer();
    scheduleFloatingStartUpdate();
  },
});
const historyOverlay = createAnimatedDialog(studyHistoryDialog, openStudyHistoryButton, {
  onShow: syncVisibleToastContainer,
  onClose: syncToastContainer,
});
const explanationOverlay = createAnimatedDialog(clozeExplanationDialog, clozeExplanationButton, {
  onShow: syncVisibleToastContainer,
  onClose: syncToastContainer,
});
const quitDialogTitle = document.querySelector("#quit-dialog-title");
const quitDialogMessage = document.querySelector("#quit-dialog-message");
const cancelQuitButton = document.querySelector("#cancel-quit-button");
const confirmQuitButton = document.querySelector("#confirm-quit-button");
const toast = document.querySelector("#toast");
const toastStack = document.querySelector("#toast-stack");
const deckUndoToast = document.querySelector("#deck-undo-toast");
const deckUndoMessage = document.querySelector("#deck-undo-message");
const undoDeckDeleteButton = document.querySelector("#undo-deck-delete-button");
const resetToastSwipe = enableToastSwipeDismiss(toast, hideToast);
const resetDeckUndoSwipe = enableToastSwipeDismiss(deckUndoToast, clearDeckUndo);
let confirmDialogAction = null;
let confirmDialogFocus = null;
let toastTimer = null;
let toastScreen = null;
let deckUndoTimer;
let deletedDecks = [];
let rangeControls = null;
let rangeDraftGroups;
let scrollLockCount = 0;
let lockedScrollY = 0;
let wordListDeckId = null;
let wordListDeckVersion = null;
let wordListScroll = null;
let questionTimer = null;
let questionTimerInterval = null;
let questionDeadline = 0;
let floatingStartFrame = null;
let reviewListTab = "bookmarks";
let renderedReviewList = null;
let wordListSelectionMode = false;
let wordListSelectedKeys = new Set();
let studyHistoryVisibleCount = STUDY_HISTORY_PAGE_SIZE;
let appNavPointerActive = false;
let appNavLastClientX = 0;
let appNavLastClientY = 0;
let appNavLastMoveAt = 0;
let appNavWobbleTimer = null;
let appNavBounceTimer = null;
let appNavBounceResetTimer = null;
let appNavAtEdge = false;
let suppressNextAppNavClick = false;
let appNavSettleTimer = null;
let appNavTouchFallbackActive = false;
let appNavIgnorePointerUntil = 0;
let appNavFollowFrame = null;
let appNavCurrentX = null;
let appNavTargetX = null;
let appNavIndicatorWidth = 0;
let appNavFollowVelocity = 0;
let appNavButtonMetrics = [];
let appNavDragRect = null;
let appNavEdgePressure = 0;
let appNavLiquidDirection = 1;
let appNavVisualSpeed = 0;
const APP_NAV_MOBILE_IDLE_WIDTH_RATIO = 1.02;
const APP_NAV_MOBILE_DRAG_WIDTH_RATIO = 1.18;

document.addEventListener("click", handleGlobalClick);
document.addEventListener("keydown", handleKeyboard);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && screens.study.classList.contains("is-active")) expireQuestionIfDue();
});
window.addEventListener("scroll", scheduleFloatingStartUpdate, { passive: true });
window.addEventListener("resize", scheduleFloatingStartUpdate);
window.visualViewport?.addEventListener("resize", scheduleFloatingStartUpdate);
window.visualViewport?.addEventListener("scroll", scheduleFloatingStartUpdate, { passive: true });
window.addEventListener("resize", scheduleStudyViewport);
window.visualViewport?.addEventListener("resize", syncStudyVisualViewport);
window.visualViewport?.addEventListener("scroll", syncStudyVisualViewport, { passive: true });
if (typeof ResizeObserver !== "undefined") {
  const studyViewportObserver = new ResizeObserver(scheduleStudyViewport);
  studyViewportObserver.observe(screens.study);
  const dockObserver = new ResizeObserver(updateAppDockLayout);
  dockObserver.observe(appBottomNav);
  dockObserver.observe(floatingStartBar);
}
window.addEventListener("storage", (event) => {
  if ((event.key !== STORAGE_KEY && event.key !== null) || screens.study.classList.contains("is-active")) return;
  if (!refreshStoredState()) return;
  const deck = getSelectedDeck();
  if (!deck) {
    renderDecks();
    if (!screens.decks.classList.contains("is-active")) showScreen("decks");
  } else if (screens.setup.classList.contains("is-active")) {
    renderHomeModeOptions(deck);
    renderContinuePanel(deck);
    updateStartState(deck);
  } else if (screens.learningRecord.classList.contains("is-active")) {
    renderLearningRecordScreen();
  } else if (screens.wordList.classList.contains("is-active")) {
    renderWordListScreen();
  }
});
storageWarning.querySelector("button").addEventListener("click", () => {
  if (stateDirty) saveState();
  else if (refreshStoredState()) {
    renderDecks();
    if (getSelectedDeck() && screens.setup.classList.contains("is-active")) renderSetup();
  }
});
csvInput.addEventListener("change", handleCsvImport);
openCsvHelpButton.addEventListener("click", () => {
  resetDeckSwipe();
  csvHelp.open();
});
document.querySelector("#close-csv-help-button").addEventListener("click", csvHelp.close);
csvHelpDialog.addEventListener("click", (event) => {
  const example = event.target.closest("[data-copy-csv]");
  if (example) copyCsvExample(document.getElementById(example.dataset.copyCsv));
});
undoDeckDeleteButton.addEventListener("click", restoreDeletedDecks);
document.querySelector("#load-sample-button").addEventListener("click", addSampleDeck);
document.querySelector("#load-cloze-sample-button").addEventListener("click", addSampleClozeDeck);
saveFavoritePresetButton.addEventListener("click", saveFavoritePresetFromCurrentSetup);
favoritePresetMenuButton.addEventListener("click", openFavoritePresetDialog);
favoritePresetList.addEventListener("click", (event) => {
  const deleteButton = event.target.closest("[data-delete-preset]");
  if (deleteButton) deleteFavoritePreset(deleteButton.dataset.deletePreset);
});
bookmarkFilterButton.addEventListener("click", () => toggleReviewSource("bookmarks"));
recentMistakeFilterButton.addEventListener("click", () => toggleReviewSource("recentMistakes"));
smartWeakFilterButton.addEventListener("click", () => toggleReviewSource("smartWeak"));
bookmarkListToggle.addEventListener("click", () => {
  openBookmarkDialog();
});
bookmarkTabButton.addEventListener("click", () => {
  reviewListTab = "bookmarks";
  renderReviewList();
});
recentMistakeTabButton.addEventListener("click", () => {
  reviewListTab = "recentMistakes";
  renderReviewList();
});
weaknessCategoryTab.addEventListener("click", () => {
  weaknessSummaryView = "category";
  const deck = getSelectedDeck();
  if (deck) renderWeaknessSummary(deck);
});
weaknessProblemTab.addEventListener("click", () => {
  weaknessSummaryView = "problem";
  const deck = getSelectedDeck();
  if (deck) renderWeaknessSummary(deck);
});
openRangeDialogButton.addEventListener("click", () => {
  openRangeDialog();
});
appBottomNav.addEventListener("click", (event) => {
  if (syncBottomBar || isAppNavInteractionBlocked()) return;
  if (suppressNextAppNavClick) {
    suppressNextAppNavClick = false;
    return;
  }
  const button = event.target.closest("[data-nav-screen]");
  if (!button) return;
  navigateAppSection(button.dataset.navScreen);
});
appBottomNav.addEventListener("pointerdown", (event) => {
  if (syncBottomBar || isAppNavInteractionBlocked()) return;
  if (Date.now() < appNavIgnorePointerUntil) return;
  const button = event.target.closest("[data-nav-screen]");
  if (!button) return;
  event.preventDefault();
  button.blur();
  appNavPointerActive = true;
  beginAppNavDrag(event.clientX, event.clientY);
  appBottomNav.setPointerCapture?.(event.pointerId);
  moveAppNavIndicatorToPoint(event.clientX, event.clientY);
});
document.addEventListener("pointermove", (event) => {
  if (syncBottomBar || isAppNavInteractionBlocked()) return;
  if (Date.now() < appNavIgnorePointerUntil) return;
  if (!appNavPointerActive) return;
  updateAppNavDragMotion(event.clientX, event.clientY);
  moveAppNavIndicatorToPoint(event.clientX, event.clientY);
}, { capture: true });
document.addEventListener("pointerup", (event) => {
  if (syncBottomBar) return;
  if (isAppNavInteractionBlocked()) {
    resetAppNavInteraction();
    return;
  }
  if (Date.now() < appNavIgnorePointerUntil) return;
  if (!appNavPointerActive) return;
  appNavPointerActive = false;
  if (appBottomNav.hasPointerCapture?.(event.pointerId)) {
    appBottomNav.releasePointerCapture(event.pointerId);
  }
  const button = getNearestAppNavButton(event.clientX);
  if (button) {
    suppressNextAppNavClick = true;
    navigateAppSection(button.dataset.navScreen);
  } else {
    updateAppBottomNav();
  }
  settleAppNavDrag();
}, { capture: true });
document.addEventListener("pointercancel", () => {
  if (syncBottomBar || Date.now() < appNavIgnorePointerUntil) return;
  appNavPointerActive = false;
  settleAppNavDrag();
  updateAppBottomNav();
}, { capture: true });
if (!("PointerEvent" in window)) {
  document.addEventListener("touchstart", handleAppNavTouchStart, { passive: false, capture: true });
  document.addEventListener("touchmove", handleAppNavTouchMove, { passive: false, capture: true });
  document.addEventListener("touchend", handleAppNavTouchEnd, { passive: false, capture: true });
  document.addEventListener("touchcancel", handleAppNavTouchCancel, { passive: true, capture: true });
}
appBottomNav.addEventListener("pointerleave", () => {
  if (!syncBottomBar && !appNavPointerActive) updateAppBottomNav();
});
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-preset]");
  if (button) applyStudyPreset(button.dataset.preset);
});
enableWordListInteractions();
resetLearningButton.addEventListener("click", confirmResetLearning);
resetRecentMistakesButton.addEventListener("click", confirmResetRecentMistakes);
resetStudyRecordButton.addEventListener("click", confirmResetStudyRecord);
detailClearBookmarksButton.addEventListener("click", confirmClearBookmarks);
continueStudyButton.addEventListener("click", continueSavedStudy);
discardProgressButton.addEventListener("click", confirmDiscardProgress);
autoBookmarkWrongToggle.addEventListener("change", () => {
  updateAppSetting("autoBookmarkWrong", autoBookmarkWrongToggle.checked);
});
autoBookmarkChallengeToggle.addEventListener("change", () => {
  updateAppSetting("autoBookmarkChallenge", autoBookmarkChallengeToggle.checked);
});
includeTimeoutRecentToggle.addEventListener("change", () => {
  updateAppSetting("includeTimedOutInRecent", includeTimeoutRecentToggle.checked);
  renderSetup();
});
showClozeJapaneseToggle.addEventListener("change", () => {
  updateAppSetting("showClozeJapanese", showClozeJapaneseToggle.checked);
  renderSetup();
});
clozeInitialHintToggle.addEventListener("change", () => {
  updateAppSetting("clozeInitialHint", clozeInitialHintToggle.checked);
  renderSetup();
});
studyResultMarkToggle.addEventListener("change", () => {
  updateAppSetting("studyEffect", studyResultMarkToggle.checked ? "max" : "standard");
});
choiceCandidateAllToggle.addEventListener("change", () => {
  setup.choiceCandidateScope = choiceCandidateAllToggle.checked
    ? CHOICE_CANDIDATE_SCOPE_DECK
    : CHOICE_CANDIDATE_SCOPE_RANGE;
  updateAppSetting("choiceCandidateScope", setup.choiceCandidateScope);
  renderSetup();
});
challengeToggle.addEventListener("change", () => {
  setup.challenge = challengeToggle.checked;
  if (setup.challenge && setup.count === "endless") setup.count = "10";
  syncChallengeTheme();
  updateStartState(getSelectedDeck());
});
startButton.addEventListener("click", startStudy);
floatingStartButton.addEventListener("click", startStudy);
nextButton.addEventListener("click", nextQuestion);
bookmarkCurrentButton.addEventListener("click", toggleCurrentBookmark);
screens.study.addEventListener("mousedown", keepStudyInputFocused);
hintCurrentButton.addEventListener("click", () => {
  const question = session?.current;
  if (!question?.initialHint || session.locked) return;
  question.hint = question.hint ? "" : question.initialHint;
  renderStudyHint(question);
});
toggleWrongBookmarksButton.addEventListener("click", toggleWrongBookmarks);
clearBookmarksButton.addEventListener("click", handleReviewListBulkAction);
closeBookmarkDialogButton.addEventListener("click", reviewOverlay.close);
openStudyHistoryButton.addEventListener("click", openStudyHistoryDialog);
closeStudyHistoryButton.addEventListener("click", historyOverlay.close);
closeRangeDialogButton.addEventListener("click", rangeOverlay.close);
openModeVisibilityButton.addEventListener("click", openModeVisibilityDialog);
document.querySelector("#cancel-mode-visibility-button").addEventListener("click", modeVisibilityOverlay.close);
modeVisibilityList.addEventListener("change", syncModeVisibilityDraft);
applyModeVisibilityButton.addEventListener("click", applyModeVisibility);
for (const [id, option] of Object.entries(deckOptionToggles)) {
  document.getElementById(id).addEventListener("change", (event) => updateDeckOptions({ [option]: event.target.checked }));
}
document.querySelector("#deck-field-form").addEventListener("submit", saveDeckFieldNames);
document.querySelector("#reset-deck-field-labels").addEventListener("click", () => updateDeckOptions({ fieldNames: null }));
document.querySelector("#export-deck-csv-button").addEventListener("click", downloadSelectedDeckCsv);
closeFavoritePresetDialogButton.addEventListener("click", closeFavoritePresetDialog);
closeClozeExplanationButton.addEventListener("click", explanationOverlay.close);
cancelQuitButton.addEventListener("click", closeConfirmDialog);
confirmQuitButton.addEventListener("click", runConfirmDialogAction);
quitDialog.addEventListener("click", (event) => {
  if (event.target === quitDialog) closeConfirmDialog();
});
reviewConfirmDialog.addEventListener("click", (event) => {
  if (event.target === reviewConfirmDialog) closeConfirmDialog();
});
reviewConfirmDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeConfirmDialog();
});
studyHistoryList.addEventListener("click", (event) => {
  const moreButton = event.target.closest("[data-action='show-more-history']");
  if (!moreButton) return;
  const scrollTop = studyHistoryList.scrollTop;
  const restoreFocus = document.activeElement === moreButton;
  studyHistoryVisibleCount += STUDY_HISTORY_PAGE_SIZE;
  renderStudyHistoryDialog();
  studyHistoryList.scrollTop = scrollTop;
  if (restoreFocus) studyHistoryList.focus({ preventScroll: true });
});
favoritePresetDialog.addEventListener("click", (event) => {
  if (event.target === favoritePresetDialog) closeFavoritePresetDialog();
});
window.addEventListener("pagehide", () => {
  if (stateDirty) saveState();
});
window.addEventListener("resize", () => updateAppBottomNav());

syncBottomBar = window.WordDeckBottomBar?.mount({
  nav: appBottomNav,
  selection: wordListSelectionBar,
  count: wordListSelectionCount,
  backdrop: appShell,
  screen: getActiveScreenName,
  visible: () => document.body.classList.contains("app-nav-active") &&
    !document.body.classList.contains("dialog-open") && !document.body.classList.contains("word-list-keyboard-open"),
  behindStudyOverlay: () => rangeDialog.open || modeVisibilityDialog.open || studyHistoryDialog.open || bookmarkDialog.open,
  selecting: () => wordListSelectionMode,
  selectedCount: () => wordListSelectedKeys.size,
  openTab: navigateAppSection,
  blocked: isAppNavInteractionBlocked,
  refreshDock: updateAppBottomNav,
}) ?? null;
renderDecks();
if (pendingDeckNormalizationSave) saveState();
renderStorageWarning();
scheduleFloatingStartUpdate();

function loadState() {
  try {
    const snapshot = storage.read();
    const normalized = normalizeStoredState(snapshot);
    savedState = snapshot;
    return normalized;
  } catch {
    storageError = true;
    storageReadBlocked = true;
    return normalizeStoredState(null);
  }
}

function normalizeStoredState(snapshot) {
  const { decks = [], answerEdits, ...rest } = snapshot ?? {};
  const value = structuredClone(rest);
  value.answerEdits = answerEdits;
  cardMigrationPending = decks.some((deck) => Array.isArray(deck?.words) && deck.words.some((word) => !word?.entryId));
  for (const key of DECK_DATA_KEYS) {
    if (!value[key] || typeof value[key] !== "object" || Array.isArray(value[key])) value[key] = {};
  }
  value.decks = decks.map((deck) => {
    if (!deck?.id || !Array.isArray(deck.words)) throw new Error("Invalid deck");
    let normalized = normalizedDeckCache.get(deck);
    if (!normalized) {
      const ids = deck.words.map((word) => word.entryId).filter(Boolean);
      if (new Set(ids).size !== ids.length) throw new Error("Duplicate card IDs in storage");
      if (ids.length !== deck.words.length) {
        // Both ID assignment and record remapping finish on a copy before a save.
        normalized = migrateLegacyCardRecords(value, normalizeDeck(structuredClone(deck)));
        pendingDeckNormalizationSave = true;
      } else {
        normalized = normalizeDeck(structuredClone(deck));
        normalizedDeckCache.set(deck, normalized);
      }
    }
    return normalized;
  });
  value.settings = { ...createDefaultAppSettings(), ...value.settings };
  return value;
}

function renderStorageWarning() {
  storageWarning.classList.toggle("is-hidden", !storageError);
  if (storageError) {
    storageWarning.querySelector("span").textContent = stateDirty
      ? "変更を保存できませんでした。画面を閉じる前に再試行してください。"
      : "保存データを読み込めませんでした。読み込みを再試行できます。";
  }
  scheduleFloatingStartUpdate();
}

function saveState(next = state) {
  if (storageReadBlocked) return false;
  const saveLocalChanges = next === state;
  if (saveLocalChanges) stateDirty = true;
  try {
    savedState = storage.write(savedState ?? {}, next, { requireUnchanged: cardMigrationPending });
    state = normalizeStoredState(savedState);
    stateDirty = false;
    storageError = false;
  } catch {
    if (saveLocalChanges) {
      storageError = true;
      renderStorageWarning();
    }
    return false;
  }
  renderStorageWarning();
  return !stateDirty;
}

function refreshStoredState() {
  if (stateDirty) return false;
  try {
    const snapshot = storage.read();
    if (snapshot !== savedState || storageReadBlocked) {
      state = normalizeStoredState(snapshot);
      savedState = snapshot;
    }
    storageReadBlocked = false;
    storageError = false;
  } catch {
    storageError = true;
  }
  renderStorageWarning();
  return !storageError;
}

function createDefaultAppSettings() {
  return {
    autoBookmarkWrong: false,
    autoBookmarkChallenge: false,
    includeTimedOutInRecent: true,
    showClozeJapanese: true,
    clozeInitialHint: false,
    studyEffect: "standard",
    choiceCandidateScope: CHOICE_CANDIDATE_SCOPE_RANGE,
    dailyGoal: 50,
  };
}

function getAppSettings() {
  state.settings = {
    ...createDefaultAppSettings(),
    ...(state.settings || {}),
  };
  return state.settings;
}

function updateAppSetting(key, value) {
  state.settings = {
    ...getAppSettings(),
    [key]: value,
  };
  saveState();
}

function normalizeChoiceCandidateScope(value) {
  return value === CHOICE_CANDIDATE_SCOPE_DECK
    ? CHOICE_CANDIDATE_SCOPE_DECK
    : CHOICE_CANDIDATE_SCOPE_RANGE;
}

function showScreen(name) {
  if (name !== "decks" && screens.decks.classList.contains("is-active")) resetDeckSwipe();
  if (toastScreen && toastScreen !== name) hideToast();
  if (screens.wordList.classList.contains("is-active") && name !== "wordList") {
    leaveWordListScreen();
  }
  if (name === "study" || screens.study.classList.contains("is-active")) resetStudyViewport();
  if (name === "study") {
    document.activeElement?.blur?.();
    forceScrollToTop();
  }
  Object.values(screens).forEach((screen) => screen.classList.remove("is-active"));
  screens[name].classList.add("is-active");
  document.body.classList.toggle("study-active", name === "study");
  document.body.classList.toggle("result-active", name === "result");
  document.body.classList.toggle("app-nav-active", isAppNavScreen(name));
  if (name !== "study") {
    studyFeedback.clear();
  }
  syncChallengeTheme(name);
  if (name === "wordList") {
    if (getWordListScrollContainer() === appShell) forceScrollToTop();
    scrollWordListTo(wordListScroll?.pageY ?? 0);
  } else {
    scrollToTop();
  }
  updateAppBottomNav(name);
  updateFloatingStartVisibility();
  syncBottomBar?.();
}

function navigateAppSection(name) {
  if (isAppNavInteractionBlocked()) return;
  if (!isAppNavScreen(name) || screens[name].classList.contains("is-active")) return;
  const deck = getSelectedDeck();
  if (!deck) {
    showScreen("decks");
    return;
  }
  if (name === "setup" || name === "detailSettings") renderSetup(name);
  if (name === "learningRecord") renderLearningRecordScreen();
  if (name === "wordList") renderWordListScreen();
  showScreen(name);
}

function isAppNavScreen(name) {
  return name === "setup" || name === "detailSettings" || name === "learningRecord" || name === "wordList";
}

function updateAppBottomNav(activeName = getActiveScreenName()) {
  if (!appBottomNav) return;
  const buttons = [...appBottomNav.querySelectorAll("[data-nav-screen]")];
  buttons.forEach((button) => {
    const isSelected = button.dataset.navScreen === activeName;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-current", isSelected ? "page" : "false");
  });
  if (syncBottomBar) {
    // The dock ResizeObserver measures only when the nav or start bar size changes.
    scheduleFloatingStartUpdate();
    return;
  }
  positionAppNavIndicator(buttons.find((button) => button.dataset.navScreen === activeName) || buttons[0]);
  updateAppDockLayout();
}

function getNearestAppNavButton(clientX) {
  if (!appBottomNav) return null;
  if (appNavDragRect && appNavButtonMetrics.length > 0) {
    const relativeX = clientX - appNavDragRect.left;
    return appNavButtonMetrics.reduce((nearest, metric) => {
      const distance = Math.abs(relativeX - (metric.left + metric.right) / 2);
      if (!nearest || distance < nearest.distance) return { button: metric.button, distance };
      return nearest;
    }, null)?.button || null;
  }
  const buttons = [...appBottomNav.querySelectorAll("[data-nav-screen]")];
  return buttons.reduce((nearest, button) => {
    const rect = button.getBoundingClientRect();
    const distance = Math.abs(clientX - (rect.left + rect.width / 2));
    if (!nearest || distance < nearest.distance) return { button, distance };
    return nearest;
  }, null)?.button || null;
}

function getAppNavTouchButton(clientX, clientY) {
  if (!appBottomNav || !document.body.classList.contains("app-nav-active")) return null;
  if (isAppNavInteractionBlocked()) return null;
  const rect = appBottomNav.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;
  const hitSlop = 16;
  const insideX = clientX >= rect.left - hitSlop && clientX <= rect.right + hitSlop;
  const insideY = clientY >= rect.top - hitSlop && clientY <= rect.bottom + hitSlop;
  if (!insideX || !insideY) return null;
  return getNearestAppNavButton(clientX);
}

function handleAppNavTouchStart(event) {
  if (event.touches.length !== 1) return;
  const touch = event.touches[0];
  const button = getAppNavTouchButton(touch.clientX, touch.clientY);
  if (!button) return;
  event.preventDefault();
  event.stopPropagation();
  appNavIgnorePointerUntil = Date.now() + 650;
  appNavTouchFallbackActive = true;
  appNavPointerActive = false;
  button.blur();
  beginAppNavDrag(touch.clientX, touch.clientY);
  moveAppNavIndicatorToPoint(touch.clientX, touch.clientY);
}

function handleAppNavTouchMove(event) {
  if (!appNavTouchFallbackActive) return;
  if (isAppNavInteractionBlocked()) {
    resetAppNavInteraction();
    return;
  }
  const touch = event.touches[0];
  if (!touch) return;
  event.preventDefault();
  event.stopPropagation();
  updateAppNavDragMotion(touch.clientX, touch.clientY);
  moveAppNavIndicatorToPoint(touch.clientX, touch.clientY);
}

function handleAppNavTouchEnd(event) {
  if (!appNavTouchFallbackActive) return;
  event.preventDefault();
  event.stopPropagation();
  appNavTouchFallbackActive = false;
  if (isAppNavInteractionBlocked()) {
    resetAppNavInteraction();
    return;
  }
  const touch = event.changedTouches[0];
  const button = touch ? getNearestAppNavButton(touch.clientX) : null;
  if (button) {
    suppressNextAppNavClick = true;
    navigateAppSection(button.dataset.navScreen);
  } else {
    updateAppBottomNav();
  }
  settleAppNavDrag();
}

function handleAppNavTouchCancel() {
  if (!appNavTouchFallbackActive) return;
  appNavTouchFallbackActive = false;
  settleAppNavDrag();
  updateAppBottomNav();
}

function isAppNavInteractionBlocked() {
  return rangeDialog.open
    || modeVisibilityDialog.open
    || studyHistoryDialog.open
    || bookmarkDialog.open
    || wordFilterDialog.open
    || wordDetailPanel.open
    || document.body.classList.contains("dialog-open")
    || document.body.classList.contains("study-active")
    || document.body.classList.contains("word-list-selecting-active");
}

function resetAppNavInteraction() {
  window.clearTimeout(appNavSettleTimer);
  window.clearTimeout(appNavWobbleTimer);
  window.clearTimeout(appNavBounceTimer);
  window.clearTimeout(appNavBounceResetTimer);
  cancelAnimationFrame(appNavFollowFrame);
  appNavFollowFrame = null;
  appNavCurrentX = null;
  appNavTargetX = null;
  appNavFollowVelocity = 0;
  appNavButtonMetrics = [];
  appNavDragRect = null;
  appNavEdgePressure = 0;
  appNavLiquidDirection = 1;
  appNavVisualSpeed = 0;
  appNavPointerActive = false;
  appNavTouchFallbackActive = false;
  appNavAtEdge = false;
  suppressNextAppNavClick = false;
  appBottomNav?.classList.remove("is-dragging", "is-settling");
  appBottomNav?.style.setProperty("--nav-lift", "1");
  appBottomNav?.style.setProperty("--nav-stretch", "1");
  appBottomNav?.style.setProperty("--nav-edge-lift", "1");
  appBottomNav?.style.setProperty("--nav-wobble", "1");
  appBottomNav?.style.setProperty("--nav-liquid-stretch", "1");
  appBottomNav?.style.setProperty("--nav-liquid-squash", "1");
  appBottomNav?.style.setProperty("--nav-liquid-offset", "0px");
  appBottomNav?.style.setProperty("--nav-liquid-front-shift", "0px");
  appBottomNav?.style.setProperty("--nav-liquid-front-scale", "1");
  appBottomNav?.style.setProperty("--nav-motion", "0");
  appBottomNav?.style.setProperty("--nav-edge-pressure", "0");
  appBottomNav?.style.setProperty("--nav-edge-light-x", "0px");
  appBottomNav?.style.setProperty("--nav-edge-shade-x", "0px");
  appBottomNav?.classList.remove("is-edge-hit");
  clearAppNavGlassOverlap();
  if (!isAppNavInteractionBlocked()) updateAppBottomNav();
}

function moveAppNavIndicatorToPoint(clientX, clientY = null) {
  if (!appBottomNav) return;
  const mobileNav = isMobileAppNav();
  const button = getNearestAppNavButton(clientX);
  const navRect = appNavDragRect || appBottomNav.getBoundingClientRect();
  const buttonMetric = appNavButtonMetrics.find((metric) => metric.button === button);
  const buttonWidth = buttonMetric?.width || button?.getBoundingClientRect().width || Number.parseFloat(getComputedStyle(appBottomNav).getPropertyValue("--nav-indicator-width")) || 0;
  const width = mobileNav ? buttonWidth * APP_NAV_MOBILE_DRAG_WIDTH_RATIO : buttonWidth * 0.98;
  const rawX = clientX - navRect.left - width / 2;
  const overflowLimit = mobileNav ? 8 : 2;
  const minX = -overflowLimit;
  const maxX = navRect.width - width + overflowLimit;
  const x = Math.min(maxX, Math.max(minX, rawX));
  const edgePull = rawX - x;
  const edgeRatio = Math.min(1, Math.abs(edgePull) / Math.max(width * 0.55, 1));
  appNavAtEdge = edgeRatio > 0.02;
  const stretchLimit = mobileNav ? 0.025 : 0.085;
  const stretchPower = mobileNav ? 0.12 : 0.3;
  const stretch = Math.min(stretchLimit, Math.abs(edgePull) / Math.max(width, 1) * stretchPower);
  const verticalStretch = mobileNav ? 0 : Math.min(0.045, stretch * 0.42 + edgeRatio * 0.012);
  const origin = mobileNav ? "center" : edgePull < 0 ? "right center" : edgePull > 0 ? "left center" : "center";
  if (!mobileNav || appNavCurrentX === null) {
    appBottomNav.style.setProperty("--nav-indicator-width", `${width}px`);
  }
  appBottomNav.style.setProperty("--nav-stretch", `${1 + stretch}`);
  appBottomNav.style.setProperty("--nav-edge-lift", `${1 + verticalStretch}`);
  appBottomNav.style.setProperty("--nav-stretch-origin", origin);
  if (mobileNav) {
    appNavEdgePressure = edgeRatio;
    appNavIndicatorWidth = width;
    appNavTargetX = x;
    if (appNavCurrentX === null) appNavCurrentX = x;
    appBottomNav.classList.toggle("is-edge-hit", edgeRatio > 0.02);
    appBottomNav.style.setProperty("--nav-edge-pressure", edgeRatio.toFixed(3));
    const edgeDirection = edgePull < 0 ? -1 : edgePull > 0 ? 1 : 0;
    appBottomNav.style.setProperty("--nav-edge-direction", `${edgeDirection}`);
    appBottomNav.style.setProperty("--nav-edge-light-x", `${edgeDirection * edgeRatio * -13}px`);
    appBottomNav.style.setProperty("--nav-edge-shade-x", `${edgeDirection * edgeRatio * 8}px`);
    startAppNavFollower();
  } else {
    appBottomNav.style.setProperty("--nav-indicator-x", `${x}px`);
  }
  previewAppNavSelection(button);
}

function startAppNavFollower() {
  if (appNavFollowFrame || appNavTargetX === null || appNavCurrentX === null) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobileNav = isMobileAppNav();
  const follow = () => {
    if (!appBottomNav || appNavTargetX === null || appNavCurrentX === null) {
      appNavFollowFrame = null;
      return;
    }
    const distance = appNavTargetX - appNavCurrentX;
    const followRate = reduceMotion ? 1 : Math.abs(distance) > appNavIndicatorWidth * 0.65 ? 0.3 : 0.42;
    const step = distance * followRate;
    appNavCurrentX += step;
    appNavFollowVelocity = appNavFollowVelocity * 0.7 + step * 0.3;
    if (Math.abs(distance) < 0.18) {
      appNavCurrentX = appNavTargetX;
      appNavFollowVelocity *= 0.5;
    }
    const rawSpeed = Math.min(1, Math.abs(appNavFollowVelocity) / 8);
    const visualSpeedTarget = rawSpeed < 0.018 ? 0 : rawSpeed;
    appNavVisualSpeed += (visualSpeedTarget - appNavVisualSpeed) * 0.34;
    if (Math.abs(distance) > 0.8 && Math.abs(step) > 0.22) {
      appNavLiquidDirection = distance < 0 ? -1 : 1;
    }
    const speed = appNavVisualSpeed;
    const direction = appNavLiquidDirection;
    const edgeCompression = 1 - appNavEdgePressure * 0.07;
    const lag = appNavTargetX - appNavCurrentX;
    const extension = reduceMotion
      ? 0
      : Math.min(appNavIndicatorWidth * (mobileNav ? 0.5 : 0.24), Math.abs(lag) * (mobileNav ? 0.78 : 0.5));
    const visualWidth = appNavIndicatorWidth + extension;
    const visualX = lag < 0 ? appNavCurrentX - extension : appNavCurrentX;
    appBottomNav.style.setProperty("--nav-indicator-x", `${visualX}px`);
    appBottomNav.style.setProperty("--nav-indicator-width", `${visualWidth}px`);
    appBottomNav.style.setProperty("--nav-liquid-stretch", "1");
    appBottomNav.style.setProperty("--nav-liquid-squash", `${edgeCompression - speed * 0.03}`);
    appBottomNav.style.setProperty("--nav-liquid-direction", `${direction}`);
    appBottomNav.style.setProperty("--nav-motion", speed.toFixed(3));
    appBottomNav.style.setProperty("--nav-liquid-offset", "0px");
    appBottomNav.style.setProperty("--nav-liquid-front-shift", `${direction * Math.min(10, extension * 0.14)}px`);
    appBottomNav.style.setProperty("--nav-liquid-front-scale", `${1 + Math.min(0.085, extension / Math.max(appNavIndicatorWidth, 1) * 0.12)}`);
    appBottomNav.style.setProperty("--nav-stretch-origin", "center");
    updateAppNavGlassOverlap(visualX, visualWidth);
    if (Math.abs(appNavTargetX - appNavCurrentX) > 0.18 || Math.abs(appNavFollowVelocity) > 0.08 || appNavVisualSpeed > 0.006) {
      appNavFollowFrame = requestAnimationFrame(follow);
      return;
    }
    appBottomNav.style.setProperty("--nav-motion", "0");
    appNavFollowFrame = null;
  };
  appNavFollowFrame = requestAnimationFrame(follow);
}

function updateAppNavGlassOverlap(indicatorX, indicatorWidth) {
  if (!appBottomNav || !indicatorWidth) return;
  const indicatorLeft = indicatorX;
  const indicatorRight = indicatorX + indicatorWidth;
  appNavButtonMetrics.forEach(({ button, left, right, width }) => {
    const overlap = Math.max(0, Math.min(right, indicatorRight) - Math.max(left, indicatorLeft));
    const ratio = Math.min(1, overlap / Math.max(width, 1));
    button.style.setProperty("--nav-glass-overlap", ratio.toFixed(3));
    button.style.setProperty("--nav-glass-icon-weight", `${ratio * 94}%`);
    button.style.setProperty("--nav-glass-label-weight", `${ratio * 88}%`);
    button.style.setProperty("--nav-glass-icon-lift", `${ratio * -3.5}px`);
    button.style.setProperty("--nav-glass-label-lift", `${ratio * -1.5}px`);
    button.style.setProperty("--nav-glass-icon-scale", `${1 + ratio * 0.14}`);
    button.style.setProperty("--nav-glass-brightness", `${1 + ratio * 0.16}`);
    button.style.setProperty("--nav-glass-saturation", `${1 + ratio * 0.22}`);
  });
}

function clearAppNavGlassOverlap() {
  appBottomNav?.querySelectorAll("[data-nav-screen]").forEach((button) => {
    button.style.removeProperty("--nav-glass-overlap");
    button.style.removeProperty("--nav-glass-icon-weight");
    button.style.removeProperty("--nav-glass-label-weight");
    button.style.removeProperty("--nav-glass-icon-lift");
    button.style.removeProperty("--nav-glass-label-lift");
    button.style.removeProperty("--nav-glass-icon-scale");
    button.style.removeProperty("--nav-glass-brightness");
    button.style.removeProperty("--nav-glass-saturation");
  });
}

function beginAppNavDrag(clientX, clientY) {
  window.clearTimeout(appNavSettleTimer);
  window.clearTimeout(appNavWobbleTimer);
  window.clearTimeout(appNavBounceTimer);
  window.clearTimeout(appNavBounceResetTimer);
  cancelAnimationFrame(appNavFollowFrame);
  appNavFollowFrame = null;
  appNavLastClientX = clientX;
  appNavLastClientY = clientY;
  appNavLastMoveAt = performance.now();
  appNavAtEdge = false;
  appNavCurrentX = null;
  appNavTargetX = null;
  appNavFollowVelocity = 0;
  appNavEdgePressure = 0;
  appNavVisualSpeed = 0;
  const navRect = appBottomNav.getBoundingClientRect();
  appNavDragRect = {
    left: navRect.left,
    top: navRect.top,
    right: navRect.right,
    bottom: navRect.bottom,
    width: navRect.width,
    height: navRect.height,
  };
  appNavButtonMetrics = [...appBottomNav.querySelectorAll("[data-nav-screen]")].map((button) => {
    const rect = button.getBoundingClientRect();
    return {
      button,
      left: rect.left - navRect.left,
      right: rect.right - navRect.left,
      width: rect.width,
    };
  });
  appBottomNav.classList.remove("is-settling");
  appBottomNav.classList.add("is-dragging");
  appBottomNav.style.setProperty("--nav-motion", "0");
  appBottomNav.style.setProperty("--nav-lift", isMobileAppNav() ? "1.03" : "1.035");
  appBottomNav.style.setProperty("--nav-stretch", "1");
  appBottomNav.style.setProperty("--nav-edge-lift", "1");
  appBottomNav.style.setProperty("--nav-wobble", "1");
  appBottomNav.style.setProperty("--nav-stretch-origin", "center");
}

function updateAppNavDragMotion(clientX, clientY) {
  const mobileNav = isMobileAppNav();
  const now = performance.now();
  const elapsed = Math.max(16, now - appNavLastMoveAt);
  const velocityX = (clientX - appNavLastClientX) / elapsed;
  const velocityY = (clientY - appNavLastClientY) / elapsed;
  const velocity = Math.hypot(velocityX, velocityY);
  const motion = Math.min(1, Math.abs(velocityX) * 0.9 + Math.abs(velocityY) * 0.28);
  if (Math.abs(velocityX) > 0.015) {
    appNavLiquidDirection = velocityX < 0 ? -1 : 1;
  }
  const wobble = appNavAtEdge
    ? 0
    : mobileNav
      ? Math.min(0.008, Math.abs(velocityX) * 0.003)
      : Math.min(0.02, Math.abs(velocity) * 0.012);
  appBottomNav.style.setProperty("--nav-motion", motion.toFixed(3));
  appBottomNav.style.setProperty("--nav-lift", mobileNav ? "1.035" : "1.045");
  appBottomNav.style.setProperty("--nav-wobble", `${1 + wobble}`);
  appNavLastClientX = clientX;
  appNavLastClientY = clientY;
  appNavLastMoveAt = now;
  window.clearTimeout(appNavWobbleTimer);
  appNavWobbleTimer = window.setTimeout(() => {
    if (mobileNav) {
      appBottomNav?.style.setProperty("--nav-wobble", "0.997");
      window.clearTimeout(appNavBounceResetTimer);
      appNavBounceResetTimer = window.setTimeout(() => {
        appBottomNav?.style.setProperty("--nav-wobble", "1");
      }, 70);
      return;
    }
    if (appNavAtEdge) {
      appBottomNav?.style.setProperty("--nav-wobble", "1");
      return;
    }
    appBottomNav?.style.setProperty("--nav-wobble", "0.992");
    window.clearTimeout(appNavBounceResetTimer);
    appNavBounceResetTimer = window.setTimeout(() => {
      appBottomNav?.style.setProperty("--nav-wobble", "1");
    }, 90);
  }, 80);
}

function isMobileAppNav() {
  return window.matchMedia("(max-width: 720px)").matches;
}

function previewAppNavSelection(targetButton) {
  if (!appBottomNav || !targetButton) return;
  appBottomNav.querySelectorAll("[data-nav-screen]").forEach((button) => {
    button.classList.toggle("is-selected", button === targetButton);
  });
}

function settleAppNavDrag() {
  if (!appBottomNav) return;
  window.clearTimeout(appNavWobbleTimer);
  window.clearTimeout(appNavBounceTimer);
  window.clearTimeout(appNavBounceResetTimer);
  appBottomNav.classList.remove("is-dragging");
  appBottomNav.classList.remove("is-edge-hit");
  appBottomNav.style.setProperty("--nav-edge-pressure", "0");
  appBottomNav.style.setProperty("--nav-edge-light-x", "0px");
  appBottomNav.style.setProperty("--nav-edge-shade-x", "0px");
  appBottomNav.classList.add("is-settling");
  const mobileNav = isMobileAppNav();
  appBottomNav.style.setProperty("--nav-lift", mobileNav ? "1.014" : "1.035");
  appBottomNav.style.setProperty("--nav-stretch", "1");
  appBottomNav.style.setProperty("--nav-edge-lift", mobileNav ? "0.996" : "0.992");
  appBottomNav.style.setProperty("--nav-wobble", mobileNav ? "1.006" : "1.016");
  appBottomNav.style.setProperty("--nav-stretch-origin", "center");
  appBottomNav.style.setProperty("--nav-liquid-stretch", "1");
  appBottomNav.style.setProperty("--nav-liquid-squash", "1");
  appBottomNav.style.setProperty("--nav-liquid-offset", "0px");
  appBottomNav.style.setProperty("--nav-liquid-front-shift", "0px");
  appBottomNav.style.setProperty("--nav-liquid-front-scale", "1");
  appBottomNav.style.setProperty("--nav-motion", "0");
  if (appNavTargetX !== null && appNavIndicatorWidth) {
    appNavCurrentX = appNavTargetX;
    appBottomNav.style.setProperty("--nav-indicator-x", `${appNavTargetX}px`);
    appBottomNav.style.setProperty("--nav-indicator-width", `${appNavIndicatorWidth}px`);
  }
  clearAppNavGlassOverlap();
  appNavDragRect = null;
  appNavAtEdge = false;
  appNavBounceTimer = window.setTimeout(() => {
    appBottomNav?.style.setProperty("--nav-edge-lift", mobileNav ? "1.003" : "1.009");
    appBottomNav?.style.setProperty("--nav-wobble", mobileNav ? "0.998" : "0.996");
  }, 80);
  appNavBounceResetTimer = window.setTimeout(() => {
    appBottomNav?.style.setProperty("--nav-edge-lift", "1");
    appBottomNav?.style.setProperty("--nav-wobble", "1");
  }, 170);
  window.clearTimeout(appNavSettleTimer);
  appNavSettleTimer = window.setTimeout(() => {
    appBottomNav.classList.remove("is-settling");
    appBottomNav.style.setProperty("--nav-lift", "1");
  }, 260);
}

function positionAppNavIndicator(button) {
  if (!appBottomNav || !button) return;
  const navRect = appBottomNav.getBoundingClientRect();
  const rect = button.getBoundingClientRect();
  const mobileNav = isMobileAppNav();
  const width = mobileNav ? rect.width * APP_NAV_MOBILE_IDLE_WIDTH_RATIO : rect.width * 0.98;
  const centeredX = rect.left - navRect.left - (width - rect.width) / 2;
  const overflowLimit = mobileNav ? 0 : 2;
  const x = Math.min(navRect.width - width + overflowLimit, Math.max(-overflowLimit, centeredX));
  cancelAnimationFrame(appNavFollowFrame);
  appNavFollowFrame = null;
  appNavCurrentX = x;
  appNavTargetX = appNavCurrentX;
  appNavIndicatorWidth = width;
  appBottomNav.style.setProperty("--nav-indicator-x", `${x}px`);
  appBottomNav.style.setProperty("--nav-indicator-width", `${width}px`);
}

function scheduleFloatingStartUpdate() {
  if (!screens.setup.classList.contains("is-active") || floatingStartFrame) return;
  floatingStartFrame = requestAnimationFrame(() => {
    floatingStartFrame = null;
    updateFloatingStartVisibility();
  });
}

function updateAppDockLayout() {
  const dockHeights = [
    [appBottomNav.offsetHeight, "--app-dock-nav-height"],
    [floatingStartBar.offsetHeight, "--app-dock-start-height"],
  ];
  for (const [heightInPixels, property] of dockHeights) {
    if (!heightInPixels) continue;
    const height = `${heightInPixels}px`;
    if (document.body.style.getPropertyValue(property) !== height) document.body.style.setProperty(property, height);
  }
  if (!syncBottomBar) updateNavRefraction();
  scheduleFloatingStartUpdate();
}

function measureStartPanelVisibility() {
  const rect = startButton.getBoundingClientRect();
  const viewport = window.visualViewport;
  const viewportTop = viewport?.offsetTop ?? 0;
  const viewportBottom = viewportTop + (viewport?.height ?? window.innerHeight);
  const visibleTop = storageError ? Math.max(viewportTop, storageWarning.getBoundingClientRect().bottom) : viewportTop;
  const nav = appBottomNav.getBoundingClientRect();
  const visibleBottom = nav.height > 0 ? Math.min(nav.top, viewportBottom) : viewportBottom;
  return rect.top >= visibleTop + 8 && rect.bottom <= visibleBottom - 8;
}

function updateFloatingStartVisibility() {
  if (rangeDialog.open) return;
  const shouldShow = screens.setup.classList.contains("is-active")
    && window.matchMedia("(max-width: 720px)").matches
    && scrollLockCount === 0
    && !measureStartPanelVisibility();
  if (shouldShow === floatingStartBar.classList.contains("is-visible")) return;
  floatingStartBar.classList.toggle("is-visible", shouldShow);
  floatingStartBar.setAttribute("aria-hidden", String(!shouldShow));
  floatingStartBar.toggleAttribute("inert", !shouldShow);
  floatingStartButton.tabIndex = shouldShow ? 0 : -1;
}

function syncChallengeTheme(screenName = getActiveScreenName()) {
  const challenge = getChallengeThemeState(screenName);
  document.body.classList.toggle("challenge-active", challenge);
  const root = document.documentElement;
  if (screenName === "setup") {
    root.dataset.homeTheme = challenge ? "challenge" : "normal";
  } else {
    root.removeAttribute("data-home-theme");
  }
}

function getActiveScreenName() {
  return Object.entries(screens).find(([, screen]) => screen.classList.contains("is-active"))?.[0] || "decks";
}

function getChallengeThemeState(screenName) {
  if (screenName === "setup") return setup.challenge;
  if (screenName === "study" || screenName === "result") return Boolean(session?.challenge);
  return false;
}

function isStandaloneDisplay() {
  return window.matchMedia?.("(display-mode: standalone)")?.matches || window.navigator?.standalone === true;
}

function forceScrollToTop() {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function scrollToTop() {
  forceScrollToTop();
  scheduleFloatingStartUpdate();
}

function handleGlobalClick(event) {
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "back-to-decks") {
    session = null;
    showScreen("decks");
  }
  if (action === "back-to-setup") {
    renderSetup();
    showScreen("setup");
  }
  if (action === "close-word-detail") {
    closeWordDetailPanel();
  }
  if (action === "open-cloze-explanation") {
    openClozeExplanationDialog();
  }
  if (action === "quit-study") {
    const progressIndex = getProgressIndex();
    const willSaveProgress = canSaveStudyProgress()
      && progressIndex > 0
      && progressIndex < session.questions.length;
    openConfirmDialog({
      title: "学習を終了しますか？",
      message: willSaveProgress
        ? "回答済みの途中経過を保存して、モード選択に戻ります。"
        : "途中経過は保存せず、モード選択に戻ります。",
      confirmLabel: "終了する",
      cancelLabel: "続ける",
      onConfirm: quitStudy,
    });
  }
  if (action === "remove-bookmark") {
    const key = event.target.closest("[data-bookmark-key]")?.dataset.bookmarkKey;
    if (key) toggleReviewBookmarkByKey(decodeURIComponent(key));
  }
  if (action === "toggle-result-bookmark") {
    const key = event.target.closest("[data-bookmark-key]")?.dataset.bookmarkKey;
    if (key) toggleResultBookmarkByKey(decodeURIComponent(key));
  }
  if (action === "toggle-list-bookmark") {
    const key = event.target.closest("[data-bookmark-key]")?.dataset.bookmarkKey;
    if (key) toggleWordListBookmarkByKey(decodeURIComponent(key));
  }
  if (action === "toggle-review-bookmark") {
    const key = event.target.closest("[data-bookmark-key]")?.dataset.bookmarkKey;
    if (key) toggleReviewSummaryBookmarkByKey(decodeURIComponent(key));
  }

  const resultAction = event.target.closest("[data-result-action]")?.dataset.resultAction;
  if (resultAction === "retry-wrong") retryWrongWords();
  if (resultAction === "repeat-same") repeatSameStudy();
}

function handleKeyboard(event) {
  if (!quitDialog.classList.contains("is-hidden")) {
    if (event.key === "Escape") closeConfirmDialog();
    return;
  }
  if (rangeDialog.open || modeVisibilityDialog.open || studyHistoryDialog.open || bookmarkDialog.open
    || reviewConfirmDialog.open || csvHelpDialog.open || clozeExplanationDialog.open) return;
  if (!favoritePresetDialog.classList.contains("is-hidden")) {
    if (event.key === "Escape") closeFavoritePresetDialog();
    return;
  }
  if (wordDetailPanel.open || wordFilterDialog.open) return;

  if (!screens.study.classList.contains("is-active") || !session) return;

  const activeTag = document.activeElement?.tagName;
  const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA";
  if (event.key === "Enter" && session.locked) {
    if (activeTag === "BUTTON" && document.activeElement !== nextButton) return;
    event.preventDefault();
    nextQuestion();
    return;
  }

  if (isTyping || session.locked) return;

  const choiceIndex = Number(event.key) - 1;
  if (choiceIndex >= 0 && choiceIndex <= 3) {
    const choiceButtons = [...answerArea.querySelectorAll(".choice-button")];
    choiceButtons[choiceIndex]?.click();
  }
}

function openConfirmDialog({ title, message, confirmLabel, cancelLabel, onConfirm, csvConflict = false }) {
  quitDialogTitle.textContent = title;
  quitDialogMessage.textContent = message;
  document.querySelector("#csv-conflict-options").hidden = !csvConflict;
  document.querySelector("#csv-conflict-keep").checked = true;
  confirmQuitButton.textContent = confirmLabel;
  cancelQuitButton.textContent = cancelLabel;
  confirmDialogAction = onConfirm;
  confirmDialogFocus = document.activeElement;
  if (bookmarkDialog.open) {
    reviewConfirmDialog.appendChild(confirmDialogPanel);
    reviewConfirmDialog.showModal();
    syncVisibleToastContainer();
  } else {
    quitDialog.classList.remove("is-hidden");
    lockPageScroll();
  }
  cancelQuitButton.focus({ preventScroll: reviewConfirmDialog.open });
}

function closeConfirmDialog() {
  confirmDialogAction = null;
  const inReview = reviewConfirmDialog.open;
  if (inReview) {
    reviewConfirmDialog.close();
    quitDialog.appendChild(confirmDialogPanel);
    syncToastContainer();
  } else if (!quitDialog.classList.contains("is-hidden")) {
    quitDialog.classList.add("is-hidden");
    unlockPageScroll();
  }
  if (confirmDialogFocus) {
    const previousFocus = confirmDialogFocus;
    const screen = getActiveScreenName();
    requestAnimationFrame(() => {
      if (getActiveScreenName() !== screen || reviewConfirmDialog.open) return;
      const target = inReview && previousFocus.disabled ? closeBookmarkDialogButton : previousFocus;
      target.focus({ preventScroll: true });
    });
  }
  confirmDialogFocus = null;
}

function runConfirmDialogAction() {
  const action = confirmDialogAction;
  closeConfirmDialog();
  if (action) action();
}

function openBookmarkDialog() {
  const deck = getSelectedDeck();
  if (!deck) return;
  if (bookmarkDialog.open) return reviewOverlay.open();
  reviewListSnapshot = null;
  reviewDeckName.textContent = deck.name;
  renderReviewList(deck);
  reviewOverlay.open();
  bookmarkList.scrollTop = 0;
}

function openStudyHistoryDialog() {
  const deck = getSelectedDeck();
  if (!deck) return;
  if (studyHistoryDialog.open) return historyOverlay.open();
  studyHistoryVisibleCount = STUDY_HISTORY_PAGE_SIZE;
  renderStudyHistoryDialog(deck);
  studyHistoryList.scrollTop = 0;
  historyOverlay.open();
}

function openRangeDialog() {
  if (rangeDialog.open) return rangeOverlay.open();
  const deck = getSelectedDeck();
  if (deck) renderGroupButtons(deck);
  rangeOverlay.open();
}

function applyRangeSelection() {
  rangeControls = null;
  const deck = getSelectedDeck();
  if (rangeDraftGroups && deck) {
    setup.groups = rangeDraftGroups;
    renderRangeSummary(deck);
    renderBookmarkPanel(deck);
    updateStartState(deck);
  }
  rangeDraftGroups = undefined;
}

function openModeVisibilityDialog() {
  if (modeVisibilityDialog.open) return modeVisibilityOverlay.open();
  const deck = getSelectedDeck();
  if (!deck) return;
  document.querySelector("#mode-visibility-deck-name").textContent = deck.name;
  const available = getAvailableModes(deck);
  modeVisibilityList.innerHTML = [["choice", "4択"], ["input", "記述"]].map(([type, label]) => `
    <fieldset class="mode-visibility-group">
      <legend>${label}</legend>
      ${available.filter((mode) => mode.type === type)
        .map((mode) => renderDetailCheckbox(`home-mode-${mode.id}`, escapeHtml(mode.label))).join("")}
    </fieldset>
  `).join("");
  for (const mode of getHomeModes(deck)) document.getElementById(`home-mode-${mode.id}`).checked = true;
  modeVisibilityList.scrollTop = 0;
  syncModeVisibilityDraft();
  modeVisibilityOverlay.open();
}

function syncModeVisibilityDraft() {
  const isEmpty = !modeVisibilityList.querySelector("input:checked");
  applyModeVisibilityButton.disabled = isEmpty;
  document.querySelector("#mode-visibility-status").textContent = isEmpty ? "モードを1つ以上選んでください。" : "";
}

function applyModeVisibility() {
  if (!modeVisibilityDialog.open || modeVisibilityDialog.classList.contains("is-closing")) return;
  const deck = getSelectedDeck();
  if (!deck) return;
  const visible = getAvailableModes(deck)
    .filter((mode) => document.getElementById(`home-mode-${mode.id}`)?.checked)
    .map((mode) => mode.id);
  if (!visible.length) return;
  state.homeModes[deck.id] = visible;
  const saved = saveState();
  renderSetup("detailSettings");
  modeVisibilityOverlay.close();
  if (saved) showToast("ホームに表示するモードを変更しました。", "success", { screen: "detailSettings" });
  else showToast("表示するモードを保存できませんでした。", "error");
}

function openFavoritePresetDialog() {
  const deck = getSelectedDeck();
  if (deck) renderFavoritePresetControls(deck);
  favoritePresetDialog.classList.remove("is-hidden");
  lockPageScroll();
  closeFavoritePresetDialogButton.focus();
}

function closeFavoritePresetDialog() {
  if (!favoritePresetDialog.classList.contains("is-hidden")) {
    favoritePresetDialog.classList.add("is-hidden");
    unlockPageScroll();
  }
}

function openClozeExplanationDialog() {
  if (!session?.locked || clozeExplanationButton.classList.contains("is-hidden")) return;
  explanationOverlay.open();
}

function syncStudyAnswerDetails() {
  const question = session.current;
  const options = getDeckOptions(session.deck);
  const info = question.answerInfo;
  const first = info.accepted.get(info.normalize(question.answer));
  const entries = [...info.groups].map(([key, labels]) => [key, [...new Set(labels)]]);
  const others = options.showOtherAnswers ? entries.filter(([key]) => key !== first).map(([, labels]) => labels[0]) : [];
  const variants = options.showVariants ? entries.filter(([key, labels]) => labels.length > 1 && (key === first || options.showOtherAnswers)) : [];
  const explanation = options.showExplanation ? question.explanation : "";
  const hasDetails = others.length > 0 || variants.length > 0;
  const verdict = answerArea.querySelector(".study-written-verdict .study-written-result-text");
  const solution = answerArea.querySelector(".study-written-solution .study-written-result-text");
  const showFullResult = Boolean((verdict || solution) && (question.requireAll
    || [verdict, solution].some((text) => text && text.scrollHeight > text.clientHeight + 1)));
  const title = explanation ? "解説" : showFullResult ? "回答の詳細" : "他の正解・表記";
  clozeExplanationButton.classList.toggle("is-hidden", !hasDetails && !explanation && !showFullResult);
  clozeExplanationButton.textContent = title;
  document.querySelector("#cloze-explanation-title").textContent = title;
  document.querySelector("#study-full-result").hidden = !showFullResult;
  document.querySelector("#study-full-answer").textContent = verdict?.textContent || "未回答";
  document.querySelector("#study-full-solution-section").hidden = !solution;
  document.querySelector("#study-full-solution").textContent = solution?.textContent || "";
  document.querySelector("#cloze-explanation-completed").hidden = question.kind !== "cloze";
  clozeExplanationAnswer.textContent = question.kind === "cloze" ? question.prompt.replace("_", () => question.answer) : "";
  document.querySelector("#study-explanation-section").hidden = !explanation;
  clozeExplanationText.textContent = explanation;
  const detail = document.querySelector("#study-accepted-details");
  detail.hidden = !hasDetails;
  detail.open = options.expandAnswerDetails || !explanation;
  document.querySelector("#study-other-answers-section").hidden = !others.length;
  document.querySelector("#study-other-answers").textContent = others.join(" / ");
  document.querySelector("#study-answer-variants-section").hidden = !variants.length;
  document.querySelector("#study-answer-variants").replaceChildren(...variants.map(([, labels]) => {
    const item = document.createElement("li");
    item.textContent = labels.join(" / ");
    return item;
  }));
}

function lockPageScroll() {
  scrollLockCount += 1;
  if (scrollLockCount === 1) {
    lockedScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    document.body.style.top = `-${lockedScrollY}px`;
    document.body.style.setProperty("--dialog-scroll-offset", `${lockedScrollY}px`);
  }
  document.body.classList.add("dialog-open");
  updateFloatingStartVisibility();
}

function unlockPageScroll() {
  scrollLockCount = Math.max(0, scrollLockCount - 1);
  if (scrollLockCount === 0) {
    document.body.classList.remove("dialog-open");
    document.body.style.top = "";
    document.body.style.removeProperty("--dialog-scroll-offset");
    window.scrollTo(0, lockedScrollY);
    lockedScrollY = 0;
    requestAnimationFrame(updateFloatingStartVisibility);
  }
}

function syncToastContainer() {
  // A native modal sits above the page, including its fixed overlays.
  const container = document.querySelector("dialog[open]") || document.body;
  if (toastStack.parentElement !== container) container.appendChild(toastStack);
}

function syncVisibleToastContainer() {
  if (toast.classList.contains("is-visible") || deckUndoToast.classList.contains("is-visible")) syncToastContainer();
}

function showToast(message, variant = "success", { screen = null, duration = 3200 } = {}) {
  window.clearTimeout(toastTimer);
  resetToastSwipe();
  toast.classList.remove("is-swipe-dismissed");
  syncToastContainer();
  toastScreen = screen;
  toast.textContent = message;
  toast.classList.toggle("is-error", variant === "error");
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(hideToast, duration);
}

function showHomePresetToast(message) {
  showToast(message, "success", { screen: "setup", duration: 2400 });
}

function hideToast() {
  window.clearTimeout(toastTimer);
  resetToastSwipe();
  toastTimer = null;
  toastScreen = null;
  toast.classList.remove("is-visible");
}

function quitStudy() {
  stopQuestionTimer();
  if (stateDirty) saveState();
  session = null;
  renderSetup();
  showScreen("setup");
}

function renderDecks() {
  resetDeckSwipe();
  deckList.innerHTML = "";
  updateDeckListEmptyState();

  const template = document.querySelector("#deck-card-template");
  state.decks.forEach((deck) => {
    normalizeDeck(deck);
    const node = template.content.firstElementChild.cloneNode(true);
    const groups = getStudyGroups(deck.words);
    node.querySelector(".deck-card-title").textContent = deck.name;
    node.querySelector(".deck-card-meta").textContent = getDeckSummary(deck.words, groups, deck);
    node.dataset.deckId = deck.id;
    const deleteButton = node.querySelector('[data-role="delete"]');
    deleteButton.id = `deck-delete-${deck.id}`;
    deleteButton.setAttribute("aria-label", `${deck.name}を削除`);
    const openButton = node.querySelector("[data-swipe-surface]");
    openButton.setAttribute("aria-controls", deleteButton.id);
    openButton.addEventListener("click", () => {
      selectedDeckId = deck.id;
      session = null;
      setup.mode = getHomeModes(deck)[0].id;
      setup.groups = getStudyGroups(deck.words).map((group) => group.id);
      setup.questionOrder = "random";
      setup.choiceCandidateScope = normalizeChoiceCandidateScope(getAppSettings().choiceCandidateScope);
      setup.challenge = false;
      setup.bookmarkedOnly = false;
      setup.reviewSources = createEmptyReviewSources();
      renderSetup();
      showScreen("setup");
    });
    deleteButton.addEventListener("click", () => deleteDeckCard(node));
    deckList.appendChild(node);
  });
}

function updateDeckListEmptyState() {
  const hasDecks = state.decks.length > 0;
  document.querySelector("#deck-list-hint").hidden = !hasDecks;
  document.querySelector("#deck-list-empty").hidden = hasDecks || deckList.childElementCount > 0;
}

function renderSetup(section) {
  const deck = getSelectedDeck();
  if (!deck) return;
  normalizeDeck(deck);
  if (!questionOrderOptions.some((option) => option.id === setup.questionOrder)) setup.questionOrder = "random";
  setup.mode = getSelectedMode(deck).id;
  normalizeReviewSources();

  activeDeckName.textContent = deck.name;
  if (detailDeckName) detailDeckName.textContent = deck.name;
  if (learningRecordDeckName) learningRecordDeckName.textContent = deck.name;
  if (bottomWordListButton) {
    const label = isClozeDeck(deck) ? "問題一覧" : "単語一覧";
    bottomWordListButton.querySelector("strong").textContent = label;
    if (syncBottomBar) bottomWordListButton.setAttribute("aria-label", label);
  }
  if (hasReviewSourceSelected()) setup.questionOrder = "random";
  if (section !== "detailSettings") {
    renderHomeSetupControls(deck);
    challengeToggle.checked = setup.challenge;
  }
  if (section !== "setup") {
    renderDetailSetupControls(deck);
    renderAppSettingControls();
  }
  renderFavoritePresetControls(deck);
}

function applyStudyPreset(presetId) {
  const deck = getSelectedDeck();
  if (!deck) return;
  normalizeReviewSources();

  if (presetId?.startsWith("favorite:")) {
    const favorite = getFavoritePresets(deck.id).find((item) => item.id === presetId.slice("favorite:".length));
    if (!favorite) return;
    const mode = getAvailableModes(deck).find((item) => item.id === favorite.setup?.mode);
    if (mode && !getHomeModes(deck).some((item) => item.id === mode.id)) {
      closeFavoritePresetDialog();
      showToast(`詳細設定で「${mode.label}」を表示してください。`, "error");
      return;
    }
    applySetupSnapshot(favorite.setup, deck);
    closeFavoritePresetDialog();
    renderSetup();
    syncChallengeTheme();
    showHomePresetToast(`${favorite.name} を適用しました。`);
    return;
  }

  if (presetId === "standard") {
    setup.reviewSources = createEmptyReviewSources();
    setup.questionOrder = "random";
    setup.timeLimit = "none";
    setup.challenge = false;
  }
  if (presetId === "speed") {
    setup.reviewSources = createEmptyReviewSources();
    setup.questionOrder = "random";
    setup.timeLimit = setup.timeLimit === "none" ? "10" : setup.timeLimit;
    setup.challenge = false;
    if (setup.count === "endless") setup.count = "30";
  }
  if (presetId === "review") {
    setup.reviewSources = {
      bookmarks: false,
      recentMistakes: true,
      smartWeak: true,
    };
    setup.questionOrder = "random";
    setup.challenge = false;
    if (setup.count === "endless") setup.count = "30";
  }
  renderSetup();
  syncChallengeTheme();
  showHomePresetToast(getPresetToast(presetId));
}

function getPresetToast(presetId) {
  const labels = {
    standard: "通常練習に切り替えました。",
    speed: "速答練習に切り替えました。",
    review: "苦手復習に切り替えました。",
  };
  return labels[presetId] || "プリセットを適用しました。";
}

function getSetupSnapshot() {
  return {
    mode: setup.mode,
    groups: [...setup.groups],
    count: setup.count,
    questionOrder: setup.questionOrder,
    choiceCandidateScope: normalizeChoiceCandidateScope(setup.choiceCandidateScope),
    timeLimit: setup.timeLimit,
    challenge: setup.challenge,
    reviewSources: { ...setup.reviewSources },
  };
}

function applySetupSnapshot(snapshot, deck = getSelectedDeck()) {
  if (!snapshot || !deck) return;
  const availableGroupIds = new Set(getStudyGroups(deck.words).map((group) => group.id));
  const countIds = new Set(countOptions.map((option) => option.id));
  const timeIds = new Set(timeLimitOptions.map((option) => option.id));
  const orderIds = new Set(questionOrderOptions.map((option) => option.id));

  setup.mode = getSelectedMode(deck, snapshot.mode).id;
  setup.groups = Array.isArray(snapshot.groups)
    ? snapshot.groups.filter((id) => availableGroupIds.has(id))
    : setup.groups;
  setup.count = countIds.has(snapshot.count) ? snapshot.count : "10";
  setup.questionOrder = orderIds.has(snapshot.questionOrder) ? snapshot.questionOrder : "random";
  setup.choiceCandidateScope = normalizeChoiceCandidateScope(
    snapshot.choiceCandidateScope ?? setup.choiceCandidateScope,
  );
  setup.timeLimit = timeIds.has(snapshot.timeLimit) ? snapshot.timeLimit : "none";
  setup.challenge = Boolean(snapshot.challenge);
  setup.reviewSources = {
    ...createEmptyReviewSources(),
    ...(snapshot.reviewSources || {}),
  };
  if (setup.challenge && setup.count === "endless") setup.count = "10";
}

function renderHomeSetupControls(deck) {
  renderHomeModeOptions(deck);

  if (rangeDialog.open) renderGroupButtons(deck);
  renderRangeSummary(deck);
  renderOptionButtons(timeOptionsEl, timeLimitOptions, setup.timeLimit, (id) => {
    setup.timeLimit = id;
    renderSetup();
  }, { preserve: true });
  renderContinuePanel(deck);
  updateStartState(deck);
}

function renderHomeModeOptions(deck) {
  setup.mode = getSelectedMode(deck).id;
  renderOptionButtons(modeOptions, getHomeModes(deck), setup.mode, (id) => {
    setup.mode = id;
    renderSetup();
  }, { preserve: true });
}

function renderDetailSetupControls(deck) {
  renderBookmarkPanel(deck);
  renderQuestionOrderControls();
  renderLearningResetState(deck);
  renderDataManagementState(deck);
  renderDeckAnswerSettings(deck);
}

function renderDeckAnswerSettings(deck) {
  const options = getDeckOptions(deck);
  const fields = getDeckDisplayFields(deck) || { term: "英語", meaning: "日本語" };
  document.querySelector("#deck-field-settings").hidden = isClozeDeck(deck);
  document.querySelector("#deck-term-label").value = fields.term;
  document.querySelector("#deck-meaning-label").value = fields.meaning;
  for (const [id, option] of Object.entries(deckOptionToggles)) {
    document.getElementById(id).checked = options[option];
  }
  document.querySelector("#supplement-choices-panel").hidden = setup.choiceCandidateScope === CHOICE_CANDIDATE_SCOPE_DECK;
}

function updateDeckOptions(changes) {
  const deck = getSelectedDeck();
  if (!deck) return;
  const options = { ...state.deckOptions, [deck.id]: { ...state.deckOptions[deck.id], ...changes } };
  const saved = saveState({ ...state, deckOptions: options });
  renderSetup("detailSettings");
  if (!saved) showToast("設定を保存できませんでした。", "error");
  else if (Object.hasOwn(changes, "fieldNames")) showToast("項目名を保存しました。");
}

function saveDeckFieldNames(event) {
  event.preventDefault();
  const term = document.querySelector("#deck-term-label").value.trim();
  const meaning = document.querySelector("#deck-meaning-label").value.trim();
  if (!term || !meaning || term === meaning) {
    showToast("2つの項目に異なる名前を入力してください。", "error");
    return;
  }
  updateDeckOptions({ fieldNames: { term, meaning } });
}

function downloadSelectedDeckCsv() {
  const deck = getSelectedDeck();
  if (!deck) return;
  const blob = new Blob([exportDeckCsv(deck, getDeckAnswerEdits(deck))], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${deck.name}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function renderQuestionOrderControls() {
  const reviewSourceSelected = hasReviewSourceSelected();
  questionOrderNote.setAttribute("aria-hidden", String(!reviewSourceSelected));
  renderOptionButtons(questionOrderOptionsEl, questionOrderOptions, setup.questionOrder, (id) => {
    setup.questionOrder = id;
    renderQuestionOrderControls();
  }, { disabled: reviewSourceSelected, preserve: true, pressedState: true });
}

function getAvailableCountOptions(size) {
  if (!size) return [];
  const options = countOptions.filter(({ value }) => value === "endless" ? !setup.challenge : typeof value === "number" && value < size);
  return [...options, { id: "all", value: "all", label: `全部（${size}問）` }];
}

function renderCountOptions(availableCountOptions) {
  renderOptionButtons(countOptionsEl, availableCountOptions, setup.count, (id) => {
    setup.count = id;
    renderSetup();
  }, { preserve: true });
}

function renderOptionButtons(container, options, selectedId, onSelect, config = {}) {
  const previous = [...container.children];
  const canReuse = config.preserve && previous.length === options.length
    && options.every((option, index) => previous[index].dataset.optionId === option.id);
  const buttons = canReuse ? previous : options.map((option) => {
    const button = document.createElement("button");
    button.className = "mode-button";
    button.type = "button";
    button.dataset.optionId = option.id;
    return button;
  });
  options.forEach((option, index) => {
    const button = buttons[index];
    button.classList.toggle("is-selected", option.id === selectedId);
    if (config.pressedState) button.setAttribute("aria-pressed", String(option.id === selectedId));
    button.disabled = Boolean(config.disabled);
    if (button.textContent !== option.label) button.textContent = option.label;
    button.onclick = () => onSelect(option.id);
  });
  if (!canReuse) container.replaceChildren(...buttons);
}

function renderLearningResetState(deck) {
  const hasLearning = Object.keys(state.learning?.[deck.id] || {}).length > 0;
  resetLearningButton.disabled = !hasLearning;
  resetLearningButton.textContent = hasLearning ? "おまかせをリセット" : "おまかせデータなし";
}

function renderDataManagementState(deck) {
  const recentCount = getRecentMistakeWords(deck, { ignoreRange: true }).length;
  const bookmarkCountAll = getBookmarkedWords(deck).length;
  const deckStats = getDeckStats(deck.id);
  const hasStudyRecord = Object.keys(deckStats.days).length > 0
    || deckStats.histories.length > 0
    || Number(deckStats.streak || 0) > 0;
  resetRecentMistakesButton.disabled = recentCount === 0;
  resetRecentMistakesButton.textContent = recentCount > 0 ? `最近ミスをリセット (${recentCount})` : "最近ミスなし";
  resetStudyRecordButton.disabled = !hasStudyRecord;
  resetStudyRecordButton.textContent = hasStudyRecord ? "学習記録をリセット" : "学習記録なし";
  detailClearBookmarksButton.disabled = bookmarkCountAll === 0;
  detailClearBookmarksButton.textContent = bookmarkCountAll > 0 ? `しおりを一括解除 (${bookmarkCountAll})` : "しおりなし";
}

function renderAppSettingControls() {
  const settings = getAppSettings();
  autoBookmarkWrongToggle.checked = settings.autoBookmarkWrong;
  autoBookmarkChallengeToggle.checked = settings.autoBookmarkChallenge;
  includeTimeoutRecentToggle.checked = settings.includeTimedOutInRecent;
  showClozeJapaneseToggle.checked = settings.showClozeJapanese;
  clozeInitialHintToggle.checked = settings.clozeInitialHint;
  studyResultMarkToggle.checked = settings.studyEffect === "max";
  const isCloze = isClozeDeck(getSelectedDeck());
  setup.choiceCandidateScope = normalizeChoiceCandidateScope(setup.choiceCandidateScope ?? settings.choiceCandidateScope);
  choiceCandidateAllToggle.checked = setup.choiceCandidateScope === CHOICE_CANDIDATE_SCOPE_DECK;
  choiceCandidatePanel.hidden = isCloze;
  showClozeJapaneseToggle.closest(".setting-toggle").classList.toggle("is-hidden", !isCloze);
  clozeInitialHintToggle.closest(".setting-toggle").classList.add("is-hidden");
  renderGoalOptions();
}

function renderFavoritePresetControls(deck = getSelectedDeck()) {
  if (!deck) return;
  const presets = getFavoritePresets(deck.id);
  favoritePresetMenu.innerHTML = "";
  favoritePresetMenuButton.disabled = presets.length === 0;
  favoritePresetMenuButton.textContent = presets.length > 0 ? `お気に入り ${presets.length}` : "お気に入り";
  if (presets.length === 0) {
    favoritePresetMenu.innerHTML = '<p>保存済みなし</p>';
  } else {
    presets.forEach((preset) => {
      const button = document.createElement("button");
      button.className = "favorite-preset-card";
      button.type = "button";
      button.dataset.preset = `favorite:${preset.id}`;
      button.innerHTML = `
        <strong>${escapeHtml(preset.name)}</strong>
        <span>${escapeHtml(formatPresetSummary(preset.setup))}</span>
      `;
      favoritePresetMenu.appendChild(button);
    });
  }

  favoritePresetList.innerHTML = "";
  if (presets.length === 0) {
    favoritePresetList.innerHTML = '<p class="empty-state compact">保存済みのお気に入りはありません。</p>';
    return;
  }

  presets.forEach((preset) => {
    const item = document.createElement("div");
    item.className = "favorite-preset-item";
    item.innerHTML = `
      <div>
        <strong>${escapeHtml(preset.name)}</strong>
        <span>${escapeHtml(formatPresetSummary(preset.setup))}</span>
      </div>
      <button class="secondary-button small" type="button" data-delete-preset="${escapeAttribute(preset.id)}">削除</button>
    `;
    favoritePresetList.appendChild(item);
  });
}

function saveFavoritePresetFromCurrentSetup() {
  const deck = getSelectedDeck();
  if (!deck) return;
  const name = favoritePresetName.value.trim() || `お気に入り${getFavoritePresets(deck.id).length + 1}`;
  const preset = {
    id: createId(),
    name: name.slice(0, 18),
    setup: getSetupSnapshot(),
    createdAt: new Date().toISOString(),
  };
  const presets = [preset, ...getFavoritePresets(deck.id)].slice(0, 8);
  setFavoritePresets(deck.id, presets);
  favoritePresetName.value = "";
  renderSetup();
  showToast(`${preset.name} を保存しました。`);
}

function deleteFavoritePreset(presetId) {
  const deck = getSelectedDeck();
  if (!deck || !presetId) return;
  setFavoritePresets(deck.id, getFavoritePresets(deck.id).filter((preset) => preset.id !== presetId));
  renderSetup();
  showToast("お気に入りプリセットを削除しました。");
}

function getFavoritePresets(deckId = selectedDeckId) {
  if (!deckId) return [];
  const presets = state.presets?.[deckId];
  return Array.isArray(presets) ? presets : [];
}

function setFavoritePresets(deckId, presets) {
  state.presets = {
    ...(state.presets || {}),
    [deckId]: presets,
  };
  saveState();
}

function formatPresetSummary(snapshot) {
  const mode = getModeLabel(snapshot.mode, getSelectedDeck(), "モード");
  const count = countOptions.find((item) => item.id === snapshot.count)?.label || "出題数";
  const time = timeLimitOptions.find((item) => item.id === snapshot.timeLimit)?.label || "なし";
  const source = Object.values(snapshot.reviewSources || {}).some(Boolean) ? "復習セット" : "選択範囲";
  return `${mode} / ${count} / ${time} / ${source}`;
}

function renderContinuePanel(deck) {
  const progress = getSavedProgress(deck.id);
  if (!progress) {
    continuePanel.classList.add("is-hidden");
    return;
  }

  const answered = Number(progress.answered || 0);
  const total = Array.isArray(progress.questions) ? progress.questions.length : 0;
  const modeLabel = getModeLabel(progress.mode, deck, "前回のモード");
  const countLabel = progress.count === "all" ? "全部" : `${total}問`;
  continueDetail.textContent = `${modeLabel} / ${countLabel} / ${answered}問回答済み`;
  continuePanel.classList.remove("is-hidden");
}

function createEmptyReviewSources() {
  return {
    bookmarks: false,
    recentMistakes: false,
    smartWeak: false,
  };
}

function normalizeReviewSources() {
  setup.reviewSources = {
    ...createEmptyReviewSources(),
    ...(setup.reviewSources || {}),
  };
  if (setup.bookmarkedOnly) {
    setup.reviewSources.bookmarks = true;
    setup.bookmarkedOnly = false;
  }
}

function toggleReviewSource(source) {
  const deck = getSelectedDeck();
  if (!deck) return;
  normalizeReviewSources();
  setup.reviewSources[source] = !setup.reviewSources[source];
  if (hasReviewSourceSelected()) setup.questionOrder = "random";
  renderBookmarkPanel(deck);
  renderQuestionOrderControls();
}

function hasReviewSourceSelected() {
  normalizeReviewSources();
  return Object.values(setup.reviewSources).some(Boolean);
}

function renderGroupButtons(deck) {
  if (rangeControls?.words !== deck.words) rangeControls = buildRangeControls(deck.words);
  const { groups, summary, allButton, stages } = rangeControls;
  const selectedIds = getSelectedGroupIds(groups, rangeDraftGroups);
  const allSelected = selectedIds.length === groups.length;
  const selected = new Set(selectedIds);
  const selectedWordCount = getRangeWordCount(deck.words, selectedIds);
  summary.textContent = `${selectedWordCount}${getDeckUnit(deck)} / ${selectedIds.length}範囲`;
  allButton.classList.toggle("is-selected", allSelected);
  allButton.textContent = allSelected ? "すべて解除" : "すべて選択";

  for (const { head, count, toggleButton, groupButtons } of stages) {
    let selectedCount = 0;
    for (const { id, button } of groupButtons) {
      const isSelected = selected.has(id);
      button.classList.toggle("is-selected", isSelected);
      if (isSelected) selectedCount += 1;
    }
    const stageSelected = selectedCount === groupButtons.length;
    head.classList.toggle("is-selected", stageSelected);
    head.classList.toggle("is-partial", selectedCount > 0 && !stageSelected);
    count.textContent = `${selectedCount}/${groupButtons.length}`;
    toggleButton.classList.toggle("is-selected", stageSelected);
    toggleButton.textContent = stageSelected ? "解除" : "全選択";
  }
}

function updateRangeDraft(groupIds) {
  const deck = getSelectedDeck();
  if (!deck || rangeDialog.classList.contains("is-closing")) return;
  rangeDraftGroups = groupIds;
  renderGroupButtons(deck);
}

function buildRangeControls(words) {
  const groups = getStudyGroups(words);
  rangeToolbar.innerHTML = `
    <div>
      <span>選択中</span>
      <strong></strong>
    </div>
    <button class="range-all-button" type="button"></button>
  `;
  const summary = rangeToolbar.querySelector("strong");
  const allButton = rangeToolbar.querySelector("button");
  allButton.addEventListener("click", () => {
    const allSelected = getSelectedGroupIds(groups, rangeDraftGroups).length === groups.length;
    updateRangeDraft(allSelected ? [] : groups.map((group) => group.id));
  });

  lessonOptions.innerHTML = "";
  const stages = getGroupedStudyRanges(groups).map((range) => {
    const stageCard = document.createElement("article");
    stageCard.className = "range-stage";

    const stageHead = document.createElement("div");
    stageHead.className = "range-stage-head";
    stageHead.innerHTML = `
      <div>
        <span class="range-title">${escapeHtml(range.parent)}</span>
        <strong class="range-count"></strong>
      </div>
    `;

    const toggleButton = document.createElement("button");
    toggleButton.className = "range-toggle";
    toggleButton.type = "button";
    toggleButton.dataset.role = "toggle-range";
    toggleButton.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const current = new Set(getSelectedGroupIds(groups, rangeDraftGroups));
      const rangeAllSelected = range.children.every((group) => current.has(group.id));
      range.children.forEach((group) => {
        if (rangeAllSelected) {
          current.delete(group.id);
        } else {
          current.add(group.id);
        }
      });
      updateRangeDraft([...current]);
    });
    stageHead.appendChild(toggleButton);
    stageCard.appendChild(stageHead);

    const childList = document.createElement("div");
    childList.className = "range-stage-options";
    const groupButtons = range.children.map((group) => {
      const button = document.createElement("button");
      button.className = "mode-button";
      button.type = "button";
      button.textContent = group.childLabel;
      button.addEventListener("click", () => {
        const current = new Set(getSelectedGroupIds(groups, rangeDraftGroups));
        if (current.has(group.id)) {
          current.delete(group.id);
        } else {
          current.add(group.id);
        }
        updateRangeDraft([...current]);
      });
      childList.appendChild(button);
      return { id: group.id, button };
    });
    stageCard.appendChild(childList);
    lessonOptions.appendChild(stageCard);
    return { head: stageHead, count: stageHead.querySelector(".range-count"), toggleButton, groupButtons };
  });
  return { words, groups, summary, allButton, stages };
}

function renderRangeSummary(deck) {
  const groups = getStudyGroups(deck.words);
  const selectedIds = getSelectedGroupIds(groups);
  const selectedWordCount = getRangeWordCount(deck.words, selectedIds);
  const allSelected = selectedIds.length === groups.length;
  const unit = getDeckUnit(deck);

  rangeSummaryTitle.textContent = `${selectedWordCount}${unit} / ${selectedIds.length}範囲`;
  if (selectedIds.length === 0) {
    rangeSummaryDetail.textContent = "出題範囲が未選択です。範囲を変更から選んでください。";
    return;
  }
  if (allSelected) {
    rangeSummaryDetail.textContent = "すべての範囲を出題対象にしています。";
    return;
  }

  const labels = selectedIds.map(formatRangeSummaryLabel);
  const visibleLabels = labels.slice(0, 3).join(" / ");
  const hiddenCount = labels.length - 3;
  rangeSummaryDetail.textContent = hiddenCount > 0 ? `${visibleLabels} ほか${hiddenCount}範囲` : visibleLabels;
}

function getRangeWordCount(words, selectedIds) {
  const selected = new Set(selectedIds);
  return words.filter((word) => selected.has(word.lesson)).length;
}

function formatRangeSummaryLabel(groupId) {
  const { parent, child } = splitGroupLabel(groupId);
  return parent === child ? parent : `${parent} ${child}`;
}

function renderBookmarkPanel(deck) {
  const reviewContext = getReviewContext(deck);
  const counts = getReviewCounts(deck, reviewContext);
  const selectedCount = getReviewWords(deck, reviewContext).length;
  bookmarkCount.textContent = selectedCount;
  const countLabel = bookmarkCount.closest("p");
  if (countLabel) countLabel.lastChild.textContent = ` ${getDeckUnit(deck)}を選択中`;

  bookmarkFilterButton.classList.toggle("is-selected", setup.reviewSources.bookmarks);
  recentMistakeFilterButton.classList.toggle("is-selected", setup.reviewSources.recentMistakes);
  smartWeakFilterButton.classList.toggle("is-selected", setup.reviewSources.smartWeak);
  bookmarkFilterButton.setAttribute("aria-pressed", String(setup.reviewSources.bookmarks));
  recentMistakeFilterButton.setAttribute("aria-pressed", String(setup.reviewSources.recentMistakes));
  smartWeakFilterButton.setAttribute("aria-pressed", String(setup.reviewSources.smartWeak));

  bookmarkFilterButton.textContent = `しおり ${counts.bookmarks}`;
  recentMistakeFilterButton.textContent = `最近ミス ${counts.recentMistakes}`;
  smartWeakFilterButton.textContent = `苦手のみ ${counts.smartWeak}`;

  bookmarkFilterButton.disabled = counts.bookmarks === 0 && !setup.reviewSources.bookmarks;
  recentMistakeFilterButton.disabled = counts.recentMistakes === 0 && !setup.reviewSources.recentMistakes;
  smartWeakFilterButton.disabled = counts.smartWeak === 0 && !setup.reviewSources.smartWeak;

  document.querySelector(".bookmark-panel")?.classList.toggle("is-filtered", hasReviewSourceSelected());
  if (bookmarkDialog.open) renderReviewList(deck, counts);
}

function getVisibleReviewWords(deck, rangeSet = getSelectedGroupSet(deck)) {
  if (reviewListTab === "recentMistakes") return getRecentMistakeWords(deck, { rangeSet });
  const hasSnapshot = reviewListSnapshot?.deckId === deck.id;
  const keys = hasSnapshot ? new Set(reviewListSnapshot.keys) : getBookmarkSet(deck.id);
  const words = deck.words.filter((word) => rangeSet.has(word.lesson) && keys.has(getWordKey(word)));
  if (!hasSnapshot) reviewListSnapshot = { deckId: deck.id, keys: words.map(getWordKey) };
  return words;
}

function renderReviewList(deck = getSelectedDeck(), counts) {
  if (!deck) return;
  const rangeSet = getSelectedGroupSet(deck);
  const words = getVisibleReviewWords(deck, rangeSet);
  const bookmarks = getBookmarkSet(deck.id);
  const isBookmarkTab = reviewListTab === "bookmarks";
  const bookmarkCount = counts?.bookmarks ??
    getBookmarkedWords(deck).filter((word) => rangeSet.has(word.lesson)).length;
  const mistakesCount = isBookmarkTab
    ? (counts?.recentMistakes ?? getRecentMistakeWords(deck, { rangeSet }).length)
    : words.length;
  bookmarkTabButton.textContent = `しおり ${bookmarkCount}`;
  recentMistakeTabButton.textContent = `最近ミス ${mistakesCount}`;
  bookmarkTabButton.classList.toggle("is-selected", isBookmarkTab);
  recentMistakeTabButton.classList.toggle("is-selected", !isBookmarkTab);
  bookmarkTabButton.setAttribute("aria-pressed", String(isBookmarkTab));
  recentMistakeTabButton.setAttribute("aria-pressed", String(!isBookmarkTab));
  const summary = `出題範囲内の${words.length}件を表示`;
  if (reviewListSummary.textContent !== summary) reviewListSummary.textContent = summary;

  const { add, keys } = getReviewBulkTargets(words, bookmarks);
  clearBookmarksButton.classList.toggle("is-destructive", !add);
  clearBookmarksButton.textContent = add
    ? `未登録の${keys.length}件をしおりに追加`
    : "表示中のしおりを解除";
  clearBookmarksButton.disabled = keys.length === 0;

  const wordKeys = words.map(getWordKey);
  const sameTab = renderedReviewList?.tab === reviewListTab && renderedReviewList.deckId === deck.id;
  if (!sameTab || wordKeys.length !== renderedReviewList.keys.length ||
      wordKeys.some((key, index) => key !== renderedReviewList.keys[index])) {
    const scrollTop = sameTab ? bookmarkList.scrollTop : 0;
    const rows = buildReviewRows(deck, words, isBookmarkTab);
    renderedReviewList = { deckId: deck.id, tab: reviewListTab, keys: wordKeys, rows };
    bookmarkList.scrollTop = scrollTop;
  }

  for (const { card, button, key } of renderedReviewList.rows) {
    const marked = bookmarks.has(key);
    card.classList.toggle("is-unmarked", isBookmarkTab && !marked);
    updateWordCardBookmarkButton(button, marked);
  }
}

function buildReviewRows(deck, words, isBookmarkTab) {
  const rows = [];
  if (words.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state compact";
    const itemName = isClozeDeck(deck) ? "問題" : "単語";
    empty.textContent = isBookmarkTab
      ? `出題範囲内にしおりを付けた${itemName}はありません。`
      : `出題範囲内に最近間違えた${itemName}はありません。`;
    bookmarkList.replaceChildren(empty);
    return rows;
  }

  const content = document.createDocumentFragment();
  const isCloze = isClozeDeck(deck);
  const action = isBookmarkTab ? "remove-bookmark" : "toggle-review-bookmark";
  for (const { lesson, words: groupWords } of groupWordsByLesson(words)) {
    const group = document.createElement("section");
    group.className = "review-group";
    const heading = document.createElement("h3");
    heading.textContent = formatRangeSummaryLabel(lesson);
    group.appendChild(heading);
    for (const word of groupWords) {
      const key = getWordKey(word);
      const card = document.createElement("article");
      const title = getItemMainLabel(word);
      card.className = "review-card";
      const answerLine = isCloze ? `<span class="review-card-answer">正解 ${escapeHtml(word.answer)}</span>` : "";
      card.innerHTML = `
        <div class="review-card-copy">
          <strong>${escapeHtml(title)}</strong>
          <span>${escapeHtml(getItemSubLabel(word))}</span>
          ${answerLine}
        </div>
        <button class="review-card-bookmark" type="button" data-action="${action}" data-bookmark-key="${encodeURIComponent(key)}"></button>
      `;
      const button = card.querySelector("button");
      button.setAttribute("aria-label", `${title}のしおり`);
      rows.push({ card, button, key });
      group.appendChild(card);
    }
    content.appendChild(group);
  }
  bookmarkList.replaceChildren(content);
  return rows;
}

function keepStudyInputFocused(event) {
  if (event.button !== 0 || document.activeElement?.id !== "answer-input") return;
  // Let the click act on the reader or hint without moving focus off the input.
  if (event.target.closest("#study-reading-nav button, #hint-current-button, #answer-submit-button, #add-answer-entry-button, #study-answer-entry-list button")) event.preventDefault();
}

function renderStudyHint(question) {
  const letter = question?.hint;
  hintCurrentButton.hidden = !question?.initialHint;
  hintCurrentButton.setAttribute("aria-pressed", String(Boolean(question?.initialHint && letter)));
  hintCurrentButton.textContent = letter ? `先頭 ${letter}` : "ヒント";
  studyHintDescription.textContent = letter ? `ヒント。 ${letter} から始まります` : "";
}

function normalizeSearchText(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFKC")
    .replace(/\s+/g, "");
}

function groupWordsByLesson(words) {
  const groups = new Map();
  words.forEach((word) => {
    if (!groups.has(word.lesson)) groups.set(word.lesson, []);
    groups.get(word.lesson).push(word);
  });

  return [...groups.entries()]
    .sort(([lessonA], [lessonB]) => lessonA.localeCompare(lessonB, "ja", { numeric: true }))
    .map(([lesson, groupWords]) => ({
      lesson,
      words: [...groupWords].sort((a, b) => a.english.localeCompare(b.english, "en", { numeric: true })),
    }));
}

function toggleRangeGroup(details) {
  const isOpen = details.open;
  details.classList.add("is-animating");
  if (isOpen) {
    details.classList.add("is-collapsed");
    window.setTimeout(() => {
      details.open = false;
      details.classList.remove("is-animating");
    }, 230);
    return;
  }

  details.open = true;
  details.classList.add("is-collapsed");
  requestAnimationFrame(() => {
    details.classList.remove("is-collapsed");
    window.setTimeout(() => {
      details.classList.remove("is-animating");
    }, 230);
  });
}

function startStudy() {
  refreshStoredState();
  const deck = getSelectedDeck();
  if (!deck) return;
  const timeLimit = timeLimitOptions.find((option) => option.id === setup.timeLimit)?.value ?? null;
  const mode = getSelectedMode(deck);
  const plan = getHomeQuestionPlan(deck, mode);
  const pool = plan.pool;
  const count = getAvailableCountOptions(pool.length).find((option) => option.id === setup.count)?.value ?? "all";
  if (!pool.length) {
    updateStartState(deck);
    return;
  }
  const questionOrder = setup.questionOrder || "random";
  const questions = makeQuestionList(pool, count, deck.id, questionOrder);
  session = {
    deck,
    pool,
    plan,
    mode: mode.id,
    count,
    questionOrder,
    choiceCandidateScope: normalizeChoiceCandidateScope(setup.choiceCandidateScope),
    supplementChoices: getDeckOptions(deck).supplementChoices,
    requireAll: getDeckOptions(deck).requireAll,
    questions,
    index: 0,
    correct: 0,
    correctStreak: 0,
    answered: 0,
    wrongWords: [],
    wrongItems: [],
    challenge: setup.challenge,
    timeLimit,
    reviewSources: { ...setup.reviewSources },
    startedAt: Date.now(),
    historyRecorded: false,
    current: null,
    locked: false,
  };

  showScreen("study");
  renderQuestion();
}

function updateStartState(deck) {
  if (!deck) return;
  const mode = getSelectedMode(deck);
  const plan = getHomeQuestionPlan(deck, mode);
  const selectedCount = plan.pool.length;
  const options = getAvailableCountOptions(selectedCount);
  const countOption = options.find((option) => option.id === setup.count) ?? options.find((option) => option.id === "all");
  if (countOption) setup.count = countOption.id;
  renderCountOptions(options);
  const canStart = selectedCount > 0;
  const count = countOption?.value ?? "all";
  const unit = getDeckUnit(deck);
  const timeLimit = timeLimitOptions.find((option) => option.id === setup.timeLimit)?.value ?? null;
  const orderText = setup.questionOrder === "smart" ? "おまかせ出題で" : "ランダムに";
  const sourceText = getActiveSourceLabel();

  startButton.disabled = !canStart;
  startButton.classList.toggle("is-disabled", !canStart);
  floatingStartButton.disabled = !canStart;
  floatingStartButton.classList.toggle("is-disabled", !canStart);
  floatingStartTitle.textContent = canStart ? "この設定で開始" : "開始できません";
  floatingStartTitle.classList.toggle("is-warning", !canStart);
  floatingStartDetail.textContent = getFloatingStartDetail(selectedCount, count);
  const countLabel = countOption?.label ?? "0問";
  startSummary.textContent = [mode.label, countLabel, timeLimit ? `1問${timeLimit}秒` : ""].filter(Boolean).join(" / ");

  if (!plan.requestedCount) {
    startNote.textContent = hasReviewSourceSelected()
      ? `選択中の範囲に復習セットの${unit === "問" ? "問題" : "単語"}がありません。範囲を広げるか、復習セットを切り替えてください。`
      : "出題範囲が未選択です。範囲を変更から選んでください。";
    startNote.className = "start-note is-warning";
  } else if (!canStart) {
    startNote.textContent = isClozeDeck(deck)
      ? "4択候補に不備がある問題があります。CSVの choices と answer を確認してください。"
      : setup.choiceCandidateScope === CHOICE_CANDIDATE_SCOPE_DECK
        ? "単語帳全体に4択を作れる候補が足りません。CSVの単語や意味の重複を確認してください。"
        : "4択を作れる候補が足りません。範囲を広げるか、詳細設定で選択肢を単語帳全体から作ってください。";
    startNote.className = "start-note is-warning";
  } else if (count === "endless") {
    startNote.textContent = `${selectedCount}${unit}を一周ずつ${orderText}出題します。`;
    startNote.className = "start-note";
  } else if (count === "all") {
    startNote.textContent = `${selectedCount}${unit}をすべて${orderText}出題します。`;
    startNote.className = "start-note";
  } else {
    startNote.textContent = `${sourceText}${selectedCount}${unit}から重複なしで${count}問、${orderText}出題します。`;
    startNote.className = "start-note";
  }
  scheduleFloatingStartUpdate();
}

function getFloatingStartDetail(selectedCount, count) {
  const unit = getDeckUnit();
  const countLabel = count === "endless"
    ? "エンドレス"
    : count === "all"
      ? `全部（${selectedCount}問）`
      : `${count}問`;
  const sourceLabel = hasReviewSourceSelected() ? "復習セット" : "選択範囲";
  const orderLabel = hasReviewSourceSelected()
    ? "復習"
    : setup.questionOrder === "smart" ? "おまかせ" : "ランダム";
  return `${sourceLabel} ${selectedCount}${unit} / ${countLabel} / ${orderLabel}`;
}

function getActiveSourceLabel() {
  return hasReviewSourceSelected() ? "復習セット" : "選択範囲";
}

function getDeckStudyData(deck) {
  const edits = getDeckAnswerEdits(deck);
  const cached = deckStudyCache.get(deck);
  if (cached?.edits === edits) return cached;
  const languages = getStudyLanguages(deck, { fromTerm: true });
  const data = {
    edits,
    index: createAnswerIndex(deck, edits, {
      term: !deck.fieldLabels && !isClozeDeck(deck) ? "en-legacy" : languages.prompt,
      meaning: languages.answer, answer: "en-legacy",
    }),
    plans: new Map(),
  };
  deckStudyCache.set(deck, data);
  return data;
}

function makeDeckQuestionPlan(deck, mode, words, range, scope, supplement) {
  const global = scope === CHOICE_CANDIDATE_SCOPE_DECK;
  const primary = global ? deck.words : range;
  const fallback = !global && supplement && mode.type === "choice" && !isClozeDeck(deck) ? deck.words : null;
  const plan = createQuestionPlan(getDeckStudyData(deck).index, words, primary, fallback, mode);
  plan.requestedCount = words.length;
  return plan;
}

function getHomeQuestionPlan(deck, mode) {
  const { plans } = getDeckStudyData(deck);
  const { supplementChoices } = getDeckOptions(deck);
  const review = hasReviewSourceSelected() ? getWordPool(deck.words) : null;
  const key = JSON.stringify([mode.id, setup.choiceCandidateScope, supplementChoices,
    [...setup.groups].sort(), review?.map(getWordKey)]);
  if (plans.has(key)) return plans.get(key);
  const range = getRangePool(deck.words);
  const plan = makeDeckQuestionPlan(deck, mode, review ?? range, range, setup.choiceCandidateScope, supplementChoices);
  if (plans.size >= 8) plans.delete(plans.keys().next().value);
  plans.set(key, plan);
  return plan;
}

function syncStudyVisualViewport() {
  if (studyKeyboardOpen || document.activeElement?.id === "answer-input") {
    updateStudyViewport();
  } else {
    scheduleStudyViewport();
  }
}

function scheduleStudyViewport() {
  if (studyViewportFrame !== undefined || !screens.study.classList.contains("is-active")) return;
  studyViewportFrame = requestAnimationFrame(() => {
    studyViewportFrame = undefined;
    updateStudyViewport();
  });
}

function resetStudyViewport() {
  cancelAnimationFrame(studyViewportFrame);
  studyViewportFrame = undefined;
  cancelStudyReadingLayout();
  clearStudyKeyboardLayout();
  screens.study.style.removeProperty("--study-reading-offset");
  studyKeyboardHeight = studyViewportTop = studyViewportHeight = studyViewportWidth = undefined;
  studyRestingViewportHeight = undefined;
}

function clearStudyKeyboardLayout() {
  screens.study.classList.remove("is-keyboard-adjusted");
  screens.study.style.removeProperty("--study-keyboard-top");
  screens.study.style.removeProperty("--study-keyboard-height");
  screens.study.style.removeProperty("--study-keyboard-inset");
  studyKeyboardOpen = false;
}

function cancelStudyReadingLayout() {
  clearTimeout(studyReadingLayoutTimer);
  studyReadingLayoutTimer = undefined;
}

function updateStudyViewport(relayout = true) {
  if (!screens.study.classList.contains("is-active")) return;
  const viewport = window.visualViewport;
  const layoutHeight = Math.max(window.innerHeight, document.documentElement.clientHeight);
  const visibleHeight = viewport?.height ?? layoutHeight;
  const width = screens.study.clientWidth;
  const inputFocused = document.activeElement?.id === "answer-input";
  const wasKeyboardOpen = studyKeyboardOpen;
  const touchViewport = window.matchMedia("(any-pointer: coarse)").matches;
  if (studyRestingViewportHeight === undefined || (!inputFocused && !wasKeyboardOpen) || !touchViewport) {
    studyRestingViewportHeight = visibleHeight;
  } else if (studyViewportWidth !== undefined && width !== studyViewportWidth) {
    studyRestingViewportHeight = layoutHeight;
  }
  const inset = Math.round(studyRestingViewportHeight - visibleHeight);
  const top = Math.max(0, Math.round(viewport?.offsetTop ?? 0));
  // A focus pan can arrive before Safari reports the reduced height.
  const keyboardOpen = Boolean(viewport && touchViewport && Math.abs(viewport.scale - 1) < .05
    && (inputFocused || wasKeyboardOpen) && (inset >= 3 || top >= 3));
  if (keyboardOpen) {
    if (!wasKeyboardOpen) {
      const offset = questionText.getBoundingClientRect().top - studyReadingWindow.getBoundingClientRect().top;
      screens.study.style.setProperty("--study-reading-offset", `${Math.max(0, Math.round(offset))}px`);
      screens.study.classList.add("is-keyboard-adjusted");
    }
    // Keep the reader and answer controls in order through very short viewport samples.
    const minimumHeight = Math.min(200, Math.floor(studyRestingViewportHeight * .5));
    const height = Math.max(minimumHeight, Math.floor(visibleHeight));
    if (top !== studyViewportTop) screens.study.style.setProperty("--study-keyboard-top", `${top}px`);
    if (height !== studyKeyboardHeight) screens.study.style.setProperty("--study-keyboard-height", `${height}px`);
    screens.study.style.setProperty("--study-keyboard-inset", `${Math.max(0, studyRestingViewportHeight - height)}px`);
    studyViewportTop = top;
    studyKeyboardHeight = height;
  } else if (wasKeyboardOpen) {
    clearStudyKeyboardLayout();
    studyKeyboardHeight = studyViewportTop = undefined;
    studyRestingViewportHeight = visibleHeight;
  }
  studyKeyboardOpen = keyboardOpen;
  const height = keyboardOpen ? studyKeyboardHeight : screens.study.clientHeight;
  if (!relayout) cancelStudyReadingLayout();
  if (height === studyViewportHeight && width === studyViewportWidth && keyboardOpen === wasKeyboardOpen) return;
  studyViewportHeight = height;
  studyViewportWidth = width;
  if (!keyboardOpen) screens.study.classList.toggle("is-compact", height < 440);
  if (!relayout) return;
  cancelStudyReadingLayout();
  if (keyboardOpen) {
    // Move the form with the viewport, but wait for a stable height before paginating.
    studyReadingLayoutTimer = setTimeout(() => {
      studyReadingLayoutTimer = undefined;
      // Standalone WebKit can report the final offset after its last resize event.
      updateStudyViewport(false);
      studyReading.layout({ keepSize: studyKeyboardOpen, onlyIfClipped: studyKeyboardOpen });
    }, 90);
  } else {
    // Restore the full passage in the same frame as the normal viewport.
    studyReading.layout();
  }
}

function renderQuestion() {
  stopQuestionTimer({ resetState: true });
  const mode = getAvailableModes(session.deck).find((item) => item.id === session.mode) || getSelectedMode();
  const word = session.count === "endless" ? getEndlessWord() : session.questions[session.index];
  const question = buildQuestion(word, mode, session.plan);
  question.requireAll = session.requireAll && question.answerInfo.mandatory.length > 1;
  const settings = getAppSettings();
  const passage = question.kind === "cloze";
  const written = mode.type === "input";
  const languages = getStudyLanguages(session.deck, mode);
  question.answerLanguage = languages.answer;
  session.current = question;
  session.locked = false;
  screens.study.dataset.layout = passage ? "passage" : "word";
  studyTitle.textContent = mode.instruction;
  studyModeLabel.textContent = `${passage ? "文章" : "単語"} · ${written ? "記述" : "4択"}`;
  studyFeedback.clear();
  feedback.textContent = "";
  if (settings.clozeInitialHint && question.initialHint) question.hint = question.initialHint;
  renderStudyHint(question);
  answerNote.textContent = "";
  clozeExplanationButton.classList.add("is-hidden");
  nextButton.disabled = true;
  nextButton.hidden = written;
  nextButton.classList.add("is-waiting");
  renderBookmarkButton();
  updateStudyStatus();

  if (written) renderInputAnswer(mode.answerField || (languages.answer === "ja" ? "日本語" : "英語"));
  else renderChoiceAnswer();
  updateStudyViewport(false);
  startQuestionTimer();
  studyReading.setQuestion({
    prompt: question.prompt,
    japanese: question.promptJa,
    language: passage ? undefined : languages.prompt,
  }, Boolean(settings.showClozeJapanese && question.promptJa), { keepSize: studyKeyboardOpen });
}

function getCompactLength(text) {
  return String(text).replace(/\s+/g, "").length;
}



function getChoiceTextClass(label) {
  const length = getCompactLength(label);
  if (length >= 34) return " is-extra-long";
  if (length >= 24) return " is-very-long";
  if (length >= 16) return " is-long";
  return "";
}

function renderInputAnswer(label) {
  const required = session.current.requireAll ? session.current.answerInfo.mandatory.length : 0;
  answerArea.innerHTML = `
    <form class="study-written" id="answer-form">
      ${required ? `<div class="study-answer-entries">
        <span id="study-answer-entry-count" aria-live="polite"></span>
        <div id="study-answer-entry-list" aria-label="入力済みの回答"></div>
      </div>` : ""}
      <div class="study-answer-field">
        <input class="study-input" id="answer-input" type="text" inputmode="text" enterkeyhint="done"
          autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" />
      </div>
      <button id="answer-submit-button" class="study-control study-primary" type="submit" disabled>回答</button>
      ${required ? '<button id="add-answer-entry-button" class="study-control" type="button" disabled>回答を追加</button>' : ""}
    </form>
  `;
  const form = answerArea.querySelector("#answer-form");
  const input = answerArea.querySelector("#answer-input");
  const answerSubmitButton = form.querySelector("#answer-submit-button");
  const addEntryButton = form.querySelector("#add-answer-entry-button");
  const entries = [];
  const { initialHint, hint, answerLanguage } = session.current;
  input.lang = answerLanguage;
  input.placeholder = `${label}を入力`;
  input.setAttribute("aria-label", `${label}の回答`);
  if (initialHint || hint) input.setAttribute("aria-describedby", studyHintDescription.id);
  if (hint && !initialHint) {
    const notice = document.createElement("span");
    notice.className = "study-hint";
    notice.textContent = `先頭 ${hint}`;
    input.after(notice);
  }
  function syncInputButtons() {
    answerSubmitButton.disabled = !input.value.trim() && !entries.length;
    if (addEntryButton) addEntryButton.disabled = !input.value.trim();
  }
  function renderEntries() {
    const list = form.querySelector("#study-answer-entry-list");
    list.replaceChildren(...entries.map((entry, index) => {
      const button = document.createElement("button");
      button.className = "study-control";
      button.type = "button";
      button.textContent = entry;
      button.setAttribute("aria-label", `${entry}を取り除く`);
      button.addEventListener("click", () => {
        entries.splice(index, 1);
        renderEntries();
        input.focus({ preventScroll: true });
      });
      return button;
    }));
    form.querySelector("#study-answer-entry-count").textContent = `${entries.length}件入力・${required}件の回答が必要`;
    syncInputButtons();
  }
  if (addEntryButton) {
    renderEntries();
    addEntryButton.addEventListener("click", () => {
      if (!input.value.trim()) return;
      const entry = input.value.trim();
      const normalize = session.current.answerInfo.normalize;
      if (!entries.some((value) => normalize(value) === normalize(entry))) entries.push(entry);
      input.value = "";
      renderEntries();
      input.focus({ preventScroll: true });
    });
  }
  input.addEventListener("input", syncInputButtons);
  input.addEventListener("focus", scheduleStudyViewport);
  input.addEventListener("blur", scheduleStudyViewport);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = [...entries, input.value.trim()].filter(Boolean);
    if (session.locked || !values.length) return;
    submitInputAnswer(input, values);
  });
  if (!window.matchMedia("(pointer: coarse)").matches) input.focus({ preventScroll: true });
}

function renderChoiceAnswer() {
  answerArea.innerHTML = '<div class="choice-grid"></div>';
  const grid = answerArea.querySelector(".choice-grid");
  session.current.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = `choice-button${getChoiceTextClass(choice.label)}`;
    button.type = "button";
    button.dataset.choiceId = choice.id;
    button.textContent = choice.label;
    button.addEventListener("click", () => {
      if (!session.locked) submitChoiceAnswer(choice);
    });
    grid.appendChild(button);
  });
}

function startQuestionTimer() {
  stopQuestionTimer({ resetState: true });
  if (!session?.timeLimit) {
    timeBar.classList.add("is-hidden");
    timeBar.setAttribute("aria-hidden", "true");
    return;
  }

  const duration = session.timeLimit * 1000;
  const endAt = Date.now() + duration;
  questionDeadline = endAt;
  timeBar.classList.remove("is-hidden", "is-low", "is-critical");
  timeBar.setAttribute("aria-hidden", "false");
  timeBarText.textContent = `${session.timeLimit}秒`;
  timeBarFill.style.transition = "none";
  timeBarFill.style.width = "100%";

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (questionTimer !== timer) return;
      timeBarFill.style.transition = `width ${duration}ms linear`;
      timeBarFill.style.width = "0%";
    });
  });

  questionTimerInterval = window.setInterval(() => {
    const remaining = Math.max(0, endAt - Date.now());
    const ratio = remaining / duration;
    timeBarText.textContent = `${Math.ceil(remaining / 1000)}秒`;
    timeBar.classList.toggle("is-low", ratio <= 0.45 && ratio > 0.18);
    timeBar.classList.toggle("is-critical", ratio <= 0.18);
  }, 120);

  const timer = window.setTimeout(handleTimeUp, duration);
  questionTimer = timer;
}

function stopQuestionTimer({ freezeProgress = true, resetState = false } = {}) {
  if (freezeProgress && (questionTimer || questionTimerInterval)) {
    const barWidth = timeBarTrack.getBoundingClientRect().width || 1;
    const fillWidth = timeBarFill.getBoundingClientRect().width;
    timeBarFill.style.transition = "none";
    timeBarFill.style.width = `${Math.max(0, Math.min(100, (fillWidth / barWidth) * 100))}%`;
  }
  window.clearTimeout(questionTimer);
  window.clearInterval(questionTimerInterval);
  questionTimer = null;
  questionTimerInterval = null;
  questionDeadline = 0;
  if (resetState) {
    timeBar.classList.remove("is-low", "is-critical");
    timeBarFill.style.transition = "";
  }
}

function expireQuestionIfDue() {
  if (!questionDeadline || Date.now() < questionDeadline) return false;
  handleTimeUp();
  return true;
}

function handleTimeUp() {
  if (!session || session.locked) return;
  stopQuestionTimer({ freezeProgress: false });
  timeBarText.textContent = "時間切れ";
  timeBar.classList.remove("is-low");
  timeBar.classList.add("is-critical");
  timeBarFill.style.transition = "none";
  timeBarFill.style.width = "0%";
  lockCurrentAnswerAsTimedOut();
  finishAnswer(false, "時間切れ", { timedOut: true });
}

function lockCurrentAnswerAsTimedOut() {
  const input = answerArea.querySelector("#answer-input");
  if (input) showWrittenAnswer(input);
  else markStudyChoices();
}

function submitInputAnswer(input, values) {
  if (expireQuestionIfDue()) return;
  const value = values.join(" / ");
  const { answerInfo, answerLanguage, requireAll } = session.current;
  const { correct } = gradeAnswerEntries(answerInfo, values, requireAll);
  const japaneseCharacters = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u;
  if (answerLanguage === "en" && !correct
    && values.some((entry) => japaneseCharacters.test(entry) && !answerInfo.accepted.has(answerInfo.normalize(entry)))) {
    showToast("英字で入力してください。", "error");
    input.focus({ preventScroll: true });
    return;
  }
  showWrittenAnswer(input, correct, value);
  finishAnswer(correct, value);
}

function showWrittenAnswer(input, correct = false, value = input.value.trim()) {
  const form = input.form;
  input.blur();
  const container = document.createElement("div");
  container.className = "study-written-result";
  container.toggleAttribute("data-multiple", session.current.requireAll);

  function createResultText(className, value) {
    const paragraph = document.createElement("p");
    paragraph.className = className;
    paragraph.lang = session.current.answerLanguage;
    const text = document.createElement("span");
    text.className = "study-written-result-text";
    text.textContent = value;
    paragraph.append(text);
    return paragraph;
  }
  if (value) {
    const answer = createResultText("study-written-verdict", value);
    answer.dataset.result = correct ? "correct" : "wrong";
    container.append(answer);
  }
  if (!correct) {
    container.append(createResultText("study-written-solution", session.current.answerLabel || session.current.answer));
  }
  form.replaceWith(container);
}

function markStudyChoices(selectedId) {
  answerArea.querySelectorAll(".choice-button").forEach((button) => {
    button.disabled = true;
    const choice = session.current.choices.find((item) => item.id === button.dataset.choiceId);
    const selected = button.dataset.choiceId === selectedId;
    if (!choice.isCorrect && !selected) return;
    button.dataset.result = choice.isCorrect ? "correct" : "wrong";
    button.setAttribute("aria-label", `${choice.label}、${choice.isCorrect ? "正解" : "あなたの回答、不正解"}`);
  });
}

function submitChoiceAnswer(choice) {
  if (expireQuestionIfDue()) return;
  markStudyChoices(choice.id);
  finishAnswer(choice.isCorrect, choice.label);
}

function finishAnswer(isCorrect, userAnswer, { timedOut = false } = {}) {
  if (session.locked) return;
  stopQuestionTimer();
  session.locked = true;
  session.answered += 1;
  recordLearningResult(session.current.word, {
    correct: isCorrect,
    timedOut,
  });
  recordDailyStudyResult(session.deck.id, {
    correct: isCorrect,
    timedOut,
  });
  if (isCorrect) {
    session.correct += 1;
    session.correctStreak = Number(session.correctStreak || 0) + 1;
  } else {
    session.correctStreak = 0;
    addWrongWord(session.current.word);
    addWrongItem(session.current, userAnswer);
  }
  const result = timedOut ? "timeout" : isCorrect ? "correct" : "wrong";
  const streak = session.correctStreak >= 3 ? `${session.correctStreak}連続正解` : "";
  const answer = session.current.answerLabel || session.current.answer;
  const status = timedOut ? "時間切れ" : isCorrect ? "正解" : "不正解";
  feedback.textContent = isCorrect ? [status, streak].filter(Boolean).join("。") : `${status}。正解は ${answer}`;
  const challengeEnded = session.challenge && !isCorrect;
  const completed = challengeEnded || (session.count !== "endless" && isLastQuestion());
  if (completed) {
    deleteSavedProgress(session.deck.id, false);
    recordStudyHistory();
    applyAfterStudyActions();
  } else if (session.challenge || session.count === "endless") {
    if (session.answered === 1) deleteSavedProgress(session.deck.id, false);
  } else {
    saveCurrentStudyProgress();
  }
  saveState();
  if (challengeEnded) {
    session.endedByTimeout = timedOut;
    showResultScreen();
    return;
  }
  const showMark = getAppSettings().studyEffect === "max";
  const feedbackPlayed = studyFeedback.play(result, streak, { showMark });
  answerNote.textContent = streak && !feedbackPlayed ? getCorrectStreakMessage(session.correctStreak) : "";
  syncStudyAnswerDetails();
  nextButton.hidden = false;
  nextButton.disabled = false;
  nextButton.textContent = session.count !== "endless" && isLastQuestion() ? "結果を見る" : "次へ";
  nextButton.classList.remove("is-waiting");
  renderStudyHint();
  updateStudyStatus();
  studyReading.layout({ keepSize: studyKeyboardOpen, onlyIfClipped: studyKeyboardOpen });
}

function getCorrectStreakMessage(streak) {
  const count = Number(streak || 0);
  if (count >= 50 && count % 50 === 0) return `${count}連続正解！完全にゾーン入ってる`;
  if (count === 10) return "10連続正解！すごい集中力";
  if (count >= 10) return `${count}連続正解！`;
  if (count === 5) return "5連続正解！いい調子";
  if (count >= 3) return `${count}連続正解！`;
  return "";
}

function nextQuestion() {
  if (!session?.locked || !screens.study.classList.contains("is-active")) return;
  if (session.count !== "endless" && isLastQuestion()) {
    showResultScreen();
    return;
  }
  session.index += 1;
  renderQuestion();
}

function showResultScreen() {
  if (!quitDialog.classList.contains("is-hidden")) closeConfirmDialog();
  renderResult();
  showScreen("result");
}

function recordStudyHistory() {
  if (!session?.deck?.id || session.historyRecorded) return;
  session.historyRecorded = true;
  const deckId = session.deck.id;
  const deckStats = getDeckStats(deckId);
  const entry = {
    id: createId(),
    at: new Date().toISOString(),
    mode: session.mode,
    count: session.count,
    answered: Number(session.answered || 0),
    correct: Number(session.correct || 0),
    wrong: Math.max(0, Number(session.answered || 0) - Number(session.correct || 0)),
    accuracy: getAccuracy(),
    challenge: Boolean(session.challenge),
    timeLimit: session.timeLimit || null,
    questionOrder: session.questionOrder || "random",
    reviewSources: { ...(session.reviewSources || {}) },
    durationMs: session.startedAt ? Date.now() - session.startedAt : 0,
  };
  state.stats = {
    ...(state.stats || {}),
    [deckId]: {
      ...deckStats,
      histories: [entry, ...deckStats.histories].slice(0, 100),
    },
  };
}

function applyAfterStudyActions() {
  if (!session || session.afterStudyActionsApplied) return;
  session.afterStudyActionsApplied = true;
  const settings = getAppSettings();
  const shouldBookmarkWrong = !session.challenge && settings.autoBookmarkWrong;
  const shouldBookmarkChallenge = session.challenge && settings.autoBookmarkChallenge && session.wrongWords.length > 0;
  if (!shouldBookmarkWrong && !shouldBookmarkChallenge) return;
  const keys = getBookmarkSet(session.deck.id);
  getResultWrongWords().forEach((word) => keys.add(getWordKey(word)));
  setBookmarkSet(session.deck.id, keys, false);
}

function renderLearningRecordScreen() {
  const deck = getSelectedDeck();
  if (!deck) return;
  learningRecordDeckName.textContent = deck.name;

  const today = getTodayKey();
  const deckStats = getDeckStats(deck.id);
  const todayStats = deckStats.days?.[today] || createEmptyDayStats();
  const historyCount = deckStats.histories.length;
  openStudyHistoryButton.disabled = historyCount === 0;
  openStudyHistoryButton.textContent = historyCount > 0 ? `履歴を見る (${historyCount})` : "履歴なし";
  renderRecordGoal(todayStats.answered);
  recordTodayCorrect.textContent = todayStats.correct;
  recordTodayAccuracy.textContent = todayStats.answered > 0
    ? `${Math.round((todayStats.correct / todayStats.answered) * 100)}%`
    : "0%";
  const streak = getCurrentStreak(deckStats, today);
  recordStreakDays.textContent = `${streak}日`;
  recordStreakNote.hidden = streak === 0 || deckStats.lastStudyDate === today;

  renderWeaknessSummary(deck);
}

function renderStudyHistoryDialog(deck = getSelectedDeck()) {
  if (!deck) return;
  const histories = getDeckStats(deck.id).histories;
  studyHistoryDeckName.textContent = deck.name;
  studyHistoryList.innerHTML = "";
  if (histories.length === 0) {
    studyHistoryList.innerHTML = '<p class="empty-state compact">まだ学習履歴がありません。学習を完了するとここに残ります。</p>';
    return;
  }

  histories.slice(0, studyHistoryVisibleCount).forEach((entry) => {
    const article = document.createElement("article");
    article.className = "study-history-item";
    const correct = Number(entry.correct || 0);
    const answered = Number(entry.answered || 0);
    const wrong = Number(entry.wrong || Math.max(0, answered - correct));
    const accuracyText = answered > 0 ? `${Math.round((correct / answered) * 100)}%` : "0%";
    const timeText = entry.timeLimit ? `制限 ${entry.timeLimit}秒` : "制限なし";
    const challengeText = entry.challenge ? "チャレンジ" : "通常";
    const sourceText = getHistorySourceLabel(entry);
    article.innerHTML = `
      <div class="study-history-main">
        <div>
          <strong>${escapeHtml(formatHistoryDate(entry.at))}</strong>
          <span>${escapeHtml(getModeLabel(entry.mode, deck))}</span>
        </div>
        <div class="study-history-score">
          <strong>${correct}/${answered}</strong>
          <span>${accuracyText}</span>
        </div>
      </div>
      <p>${escapeHtml(`${challengeText} / ${getQuestionOrderLabel(entry.questionOrder)} / ${timeText}${sourceText}`)}</p>
      <small>不正解 ${wrong}${getDeckUnit(deck)}・学習時間 ${formatDuration(entry.durationMs)}</small>
    `;
    studyHistoryList.appendChild(article);
  });

  if (histories.length > studyHistoryVisibleCount) {
    const moreButton = document.createElement("button");
    moreButton.className = "secondary-button study-history-more-button";
    moreButton.type = "button";
    moreButton.dataset.action = "show-more-history";
    moreButton.textContent = `さらに表示（${Math.min(STUDY_HISTORY_PAGE_SIZE, histories.length - studyHistoryVisibleCount)}件）`;
    studyHistoryList.appendChild(moreButton);
  }
}

function getModeLabel(modeId, deck, fallback = "学習") {
  return getAvailableModes(deck).find((mode) => mode.id === modeId)?.label
    || modes.find((mode) => mode.id === modeId)?.label || fallback;
}

function getQuestionOrderLabel(orderId) {
  return questionOrderOptions.find((option) => option.id === orderId)?.label || "ランダム";
}

function getHistorySourceLabel(entry) {
  const sources = entry.reviewSources || {};
  const labels = [];
  if (sources.bookmarks) labels.push("しおり");
  if (sources.recentMistakes) labels.push("最近ミス");
  if (sources.smartWeak) labels.push("苦手のみ");
  return labels.length > 0 ? ` / ${labels.join("+")}` : "";
}

function formatHistoryDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "日時不明";
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${month}/${day} ${hours}:${minutes}`;
}

function formatDuration(durationMs) {
  const totalSeconds = Math.max(0, Math.round(Number(durationMs || 0) / 1000));
  if (totalSeconds < 60) return `${totalSeconds}秒`;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return seconds > 0 ? `${minutes}分${seconds}秒` : `${minutes}分`;
}

function renderRecordGoal(answered) {
  const goal = Number(getAppSettings().dailyGoal || 0);
  recordGoalLabel.textContent = goal > 0 ? "今日の目標" : "今日の回答数";
  renderGoalProgress(answered, goal, null, recordGoalDetail, recordGoalProgress);
  recordGoalTrack.hidden = goal <= 0;
  recordGoalPanel.classList.toggle("is-complete", goal > 0 && answered >= goal);
}

function renderGoalProgress(answered, dailyGoal, labelEl, detailEl, progressEl) {
  const goal = Number(dailyGoal || 0);
  if (labelEl) labelEl.textContent = goal > 0 ? `目標 ${goal}問` : "目標なし";
  if (detailEl) detailEl.textContent = goal > 0 ? `${answered}問 / ${goal}問` : `${answered}問 学習済み`;
  const progress = goal > 0 ? Math.min(100, Math.round((answered / goal) * 100)) : 0;
  if (progressEl) progressEl.style.width = `${progress}%`;
}

function renderGoalOptions() {
  const value = Number(getAppSettings().dailyGoal || 0);
  const selected = goalOptions.find((option) => option.value === value)?.id;
  renderOptionButtons(goalOptionsEl, goalOptions, selected, (id) => {
    updateAppSetting("dailyGoal", goalOptions.find((option) => option.id === id).value);
    renderGoalOptions();
  }, { preserve: true, pressedState: true });
}

function renderWeaknessSummary(deck) {
  weaknessCategoryTab.classList.toggle("is-selected", weaknessSummaryView === "category");
  weaknessProblemTab.classList.toggle("is-selected", weaknessSummaryView === "problem");
  weaknessCategoryTab.setAttribute("aria-pressed", String(weaknessSummaryView === "category"));
  weaknessProblemTab.setAttribute("aria-pressed", String(weaknessSummaryView === "problem"));
  const summaries = weaknessSummaryView === "problem"
    ? getWeaknessProblemSummaries(deck)
    : getWeaknessSummaries(deck);
  weaknessSummaryList.innerHTML = "";
  if (summaries.length === 0) {
    const records = state.learning?.[deck.id];
    const hasAnswers = records && deck.words.some((word) => records[getWordKey(word)]?.seen > 0);
    const placeholder = document.createElement("p");
    placeholder.className = "empty-state compact";
    placeholder.textContent = hasAnswers ? "記録されているミスはありません。" : "学習すると、ここに弱点が表示されます。";
    weaknessSummaryList.appendChild(placeholder);
    return;
  }

  summaries.forEach((item, index) => {
    const card = document.createElement("div");
    if (weaknessSummaryView === "problem") {
      const bookmarked = isBookmarked(item.word, deck.id);
      const answerLine = isClozeDeck(deck)
        ? `<small>${escapeHtml(item.answerLabel)}</small>`
        : "";
      card.className = `weakness-card weakness-card-problem${bookmarked ? " is-bookmarked" : ""}`;
      card.innerHTML = `
        <div class="weakness-problem-main">
          <span class="weakness-rank">${index + 1}</span>
          <div class="weakness-problem-lines">
            <strong>${escapeHtml(item.label)}</strong>
            <p>${escapeHtml(getItemSubLabel(item.word))}</p>
            ${answerLine}
          </div>
        </div>
        <div class="weakness-problem-side">
          <p><strong>${item.wrong}</strong>ミス ${item.answered}回答 <span class="weakness-rate-inline">ミス率 ${item.rate}%</span></p>
          <small class="weakness-rate-block">ミス率 ${item.rate}%</small>
          <button class="secondary-button small weakness-bookmark-button${bookmarked ? " is-bookmarked" : ""}" type="button" data-action="toggle-review-bookmark" data-bookmark-key="${encodeURIComponent(getWordKey(item.word))}">${bookmarked ? "しおり解除" : "しおりに追加"}</button>
        </div>
      `;
    } else {
      card.className = "weakness-card";
      card.innerHTML = `
        <div>
          <span class="weakness-rank">${index + 1}</span>
          <strong>${escapeHtml(item.label)}</strong>
        </div>
        <p>${item.wrong}ミス / ${item.answered}回答</p>
        <small>ミス率 ${item.rate}%</small>
      `;
    }
    weaknessSummaryList.appendChild(card);
  });
}

function getWeaknessSummaries(deck) {
  const records = state.learning?.[deck.id];
  if (!records || !Object.keys(records).length) return [];
  const groups = new Map();
  deck.words.forEach((word) => {
    const record = records[getWordKey(word)];
    if (!record || !record.seen) return;
    const label = word.lesson || "未分類";
    const current = groups.get(label) || { label, answered: 0, wrong: 0 };
    current.answered += Number(record.seen || 0);
    current.wrong += Number(record.wrong || 0);
    groups.set(label, current);
  });

  return [...groups.values()]
    .filter((item) => item.wrong > 0)
    .map((item) => ({
      ...item,
      rate: Math.round((item.wrong / Math.max(1, item.answered)) * 100),
    }))
    .sort((a, b) => b.rate - a.rate || b.wrong - a.wrong || b.answered - a.answered)
    .slice(0, WEAKNESS_SUMMARY_LIMIT);
}

function getWeaknessProblemSummaries(deck) {
  const records = state.learning?.[deck.id];
  if (!records || !Object.keys(records).length) return [];
  return deck.words
    .map((word) => {
      const record = records[getWordKey(word)];
      if (!record || !record.wrong) return null;
      const answered = Number(record.seen || 0);
      const wrong = Number(record.wrong || 0);
      return {
        word,
        label: getItemMainLabel(word),
        answerLabel: isClozeDeck(deck) ? `正解: ${word.answer}` : getItemSubLabel(word),
        answered,
        wrong,
        rate: Math.round((wrong / Math.max(1, answered)) * 100),
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.wrong - a.wrong || b.rate - a.rate || b.answered - a.answered)
    .slice(0, WEAKNESS_SUMMARY_LIMIT);
}

function renderResult() {
  const presentation = wordDeckResultPresentation;
  const isPassage = isClozeDeck(session.deck);
  const mode = getAvailableModes(session.deck).find((item) => item.id === session.mode);
  const languages = getStudyLanguages(session.deck, mode);
  const itemName = isPassage ? "問題" : "単語";
  const wrong = session.answered - session.correct;
  presentation.renderSummary(screens.result.querySelector(".result-summary"), {
    mode: getModeLabel(session.mode, session.deck, ""),
    correct: session.correct,
    wrong,
    accuracy: getAccuracy(),
    challenge: session.challenge,
    timedOut: session.endedByTimeout,
  });
  presentation.renderActions(screens.result.querySelector(".result-actions"), {
    itemName,
    canRetry: !session.challenge && session.wrongWords.length > 0,
  });
  const target = Number(getAppSettings().dailyGoal || 0);
  const today = getDeckStats(session.deck.id).days?.[getTodayKey()]?.answered || 0;
  presentation.renderGoal(resultGoalPanel, { target, today, previous: Math.max(0, today - session.answered) });

  const attempts = session.wrongItems || [];
  const representedWords = new Set(attempts.map(({ word }) => getWordKey(word)));
  const olderAttempts = session.wrongWords.filter((word) => !representedWords.has(getWordKey(word))).map((word) => ({
    word,
    prompt: isPassage || mode?.fromTerm ? word.english : formatJapanese(word),
    answer: isPassage ? word.answer : mode?.fromTerm ? formatJapanese(word) : word.english,
  }));
  const wrongItems = [...olderAttempts, ...attempts];
  document.querySelector("#result-review-title").textContent = wrong
    ? `間違えた${itemName}` : "全問正解";
  resultWrongList.closest(".result-review").classList.toggle("is-perfect", !wrong);
  resultWrongList.classList.toggle("is-passage", isPassage);
  resultWrongList.hidden = wrongItems.length === 0;
  const cards = document.createDocumentFragment();
  for (const item of wrongItems) {
    const card = presentation.createReviewCard({
      prompt: item.prompt,
      promptLanguage: languages.prompt,
      translation: isPassage ? formatJapanese(item.word) : "",
      answer: item.userAnswer,
      correct: item.answer,
      answerLanguage: languages.answer,
    });
    const button = card.querySelector(".result-bookmark");
    button.dataset.action = "toggle-result-bookmark";
    button.dataset.bookmarkKey = encodeURIComponent(getWordKey(item.word));
    button.dataset.answer = item.answer;
    cards.append(card);
  }
  resultWrongList.replaceChildren(cards);
  syncResultBookmarks();
}

function syncResultBookmarks() {
  const bookmarks = getBookmarkSet(session.deck.id);
  for (const button of resultWrongList.querySelectorAll(".result-bookmark")) {
    wordDeckResultPresentation.syncBookmark(
      button, bookmarks.has(decodeURIComponent(button.dataset.bookmarkKey)), button.dataset.answer,
    );
  }
  const wrongWords = getResultWrongWords();
  toggleWrongBookmarksButton.hidden = session.challenge || wrongWords.length === 0;
  const allBookmarked = wrongWords.every((word) => bookmarks.has(getWordKey(word)));
  toggleWrongBookmarksButton.textContent = allBookmarked ? "まとめて解除" : "まとめてしおり";
}

function getResultWrongWords() {
  if (!session) return [];
  const words = [...session.wrongWords, ...(session.wrongItems || []).map((item) => item.word)];
  const seen = new Set();
  return words.filter((word) => {
    const key = getWordKey(word);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function retryWrongWords() {
  if (!session || session.challenge || session.wrongWords.length === 0) return;
  restartStudy(session.wrongWords, session.wrongWords.length, "random");
}

function repeatSameStudy() {
  if (!session) return;
  restartStudy(session.pool, session.count, session.questionOrder);
}

function restartStudy(pool, count, questionOrder) {
  const questions = makeQuestionList(pool, count, session.deck.id, questionOrder);
  session = {
    ...session,
    pool,
    questions,
    count,
    questionOrder,
    index: 0,
    correct: 0,
    correctStreak: 0,
    answered: 0,
    wrongWords: [],
    wrongItems: [],
    startedAt: Date.now(),
    historyRecorded: false,
    afterStudyActionsApplied: false,
    endedByTimeout: false,
    current: null,
    locked: false,
  };
  showScreen("study");
  renderQuestion();
}

function toggleResultBookmarkByKey(key) {
  if (!session?.deck) return;
  const word = session.deck.words.find((item) => getWordKey(item) === key);
  if (!word) return;
  const bookmarks = getBookmarkSet(session.deck.id);
  const willRemove = bookmarks.has(key);
  if (willRemove) {
    bookmarks.delete(key);
  } else {
    bookmarks.add(key);
  }
  setBookmarkSet(session.deck.id, bookmarks);
  syncResultBookmarks();
  showToast(willRemove ? "しおりを外しました。" : "しおりを付けました。", "success", { screen: "result" });
}

function toggleWrongBookmarks() {
  if (!session?.deck) return;
  const wrongWords = getResultWrongWords();
  if (wrongWords.length === 0) return;

  const bookmarks = getBookmarkSet(session.deck.id);
  const allBookmarked = wrongWords.every((word) => bookmarks.has(getWordKey(word)));
  wrongWords.forEach((word) => {
    const key = getWordKey(word);
    if (allBookmarked) {
      bookmarks.delete(key);
    } else {
      bookmarks.add(key);
    }
  });
  setBookmarkSet(session.deck.id, bookmarks);
  syncResultBookmarks();
  const itemName = isClozeDeck(session.deck) ? "問題" : "単語";
  showToast(allBookmarked ? `間違えた${itemName}のしおりを解除しました。` : `間違えた${itemName}をしおりに追加しました。`,
    "success", { screen: "result" });
}

function updateStudyStatus() {
  const currentNumber = session.count === "endless"
    ? session.answered + Number(!session.locked)
    : Math.min(session.index + 1, session.questions.length);
  const total = session.count === "endless" ? "∞" : session.questions.length;
  questionCount.textContent = `${currentNumber} / ${total}`;
  accuracy.textContent = `正答率 ${getAccuracy()}%`;
}

function getSelectedMode(deck = getSelectedDeck(), modeId = setup.mode) {
  const visible = getHomeModes(deck);
  return visible.find((item) => item.id === modeId) || visible[0];
}

function getHomeModes(deck) {
  const available = getAvailableModes(deck);
  const stored = state.homeModes?.[deck?.id];
  const visible = Array.isArray(stored) ? available.filter((mode) => stored.includes(mode.id)) : [];
  if (visible.length) return visible;
  if (deck?.fieldLabels || isClozeDeck(deck)) return available;
  return available.filter((mode) => mode.id !== FORWARD_WRITTEN_MODE_ID);
}

function getDeckOptions(deck) {
  return { ...defaultDeckOptions, ...state.deckOptions[deck?.id] };
}

function getDeckDisplayFields(deck) {
  return getDeckOptions(deck).fieldNames || deck?.fieldLabels || null;
}

function getDeckAnswerEdits(deck) {
  return state.answerEdits[deck.id] || emptyAnswerEdits;
}

function getAvailableModes(deck = getSelectedDeck()) {
  if (isClozeDeck(deck)) return modes.filter((mode) => mode.deckKind === "cloze");
  const wordModes = modes.filter((mode) => !mode.deckKind);
  // Mode capability and answer language still come from the original CSV format.
  const fields = deck && getDeckDisplayFields(deck);
  if (!fields) return wordModes;
  const { term, meaning } = fields;
  return wordModes.map((mode) => {
    const [from, to] = mode.fromTerm ? [term, meaning] : [meaning, term];
    const written = mode.type === "input";
    return {
      ...mode,
      answerField: to,
      label: `${written ? "記述" : "4択"} ${from} → ${to}`,
      instruction: written ? `${from}に合う${to}を入力してください` : `${from}に合う${to}を選んでください`,
    };
  });
}

function getStudyLanguages(deck, mode) {
  if (isClozeDeck(deck)) return { prompt: "en", answer: "en" };
  const fields = deck?.fieldLabels;
  const term = fields ? getFieldLanguage(fields.term) : "en";
  const meaning = fields ? getFieldLanguage(fields.meaning) : "ja";
  return mode?.fromTerm ? { prompt: term, answer: meaning } : { prompt: meaning, answer: term };
}

function getFieldLanguage(label) {
  if (["英語", "英単語", "英文"].includes(label)) return "en";
  if (["日本語", "漢字", "読み", "ふりがな", "ひらがな", "カタカナ"].includes(label)) return "ja";
  return "und";
}

function getDeckKind(deck) {
  return deck?.kind === "cloze" ? "cloze" : "word";
}

function isClozeDeck(deck) {
  return getDeckKind(deck) === "cloze";
}

function normalizeDeck(deck) {
  if (!deck) return null;
  let changed = false;
  if (!deck.kind) {
    deck.kind = "word";
    changed = true;
  }
  const needsPartOfSpeechNormalization = !isClozeDeck(deck) && !deck.fieldLabels
    && Array.isArray(deck.words)
    && deck.partOfSpeechDataVersion !== PART_OF_SPEECH_DATA_VERSION;
  if (needsPartOfSpeechNormalization) {
    deck.words.forEach((word) => {
      if (normalizeWordPartOfSpeech(word)) changed = true;
    });
    deck.partOfSpeechDataVersion = PART_OF_SPEECH_DATA_VERSION;
    changed = true;
  }
  if (changed) pendingDeckNormalizationSave = true;
  return deck;
}

function normalizeWordPartOfSpeech(word) {
  if (!word || typeof word !== "object") return false;
  const previousParts = Array.isArray(word.partsOfSpeech) ? [...word.partsOfSpeech] : [];
  const previousSource = word.partOfSpeechSource || "";
  const previousConfidence = Number(word.partOfSpeechConfidence || 0);
  let parts = normalizePartOfSpeechTags(word.partsOfSpeech || word.partOfSpeech);
  let source = parts.length ? normalizePartOfSpeechSource(word.partOfSpeechSource) : "";
  let confidence = parts.length ? normalizePartOfSpeechConfidence(word.partOfSpeechConfidence, source) : 0;

  if (!parts.length) {
    parts = inferPartsOfSpeechFromLesson(word.lesson);
    if (parts.length) {
      source = "lesson";
      confidence = 0.95;
    }
  }

  if (!parts.length) {
    const inferred = inferPartsOfSpeechFromWord(word);
    parts = inferred.parts;
    source = inferred.source;
    confidence = inferred.confidence;
  }

  word.partsOfSpeech = parts;
  word.partOfSpeechSource = source || "unknown";
  word.partOfSpeechConfidence = confidence;

  return previousSource !== word.partOfSpeechSource
    || previousConfidence !== word.partOfSpeechConfidence
    || previousParts.length !== parts.length
    || previousParts.some((part, index) => part !== parts[index]);
}

function normalizePartOfSpeechSource(value) {
  return ["csv", "lesson", "inferred", "unknown"].includes(value) ? value : "inferred";
}

function normalizePartOfSpeechConfidence(value, source) {
  const number = Number(value);
  if (Number.isFinite(number) && number >= 0 && number <= 1) return number;
  if (source === "csv") return 1;
  if (source === "lesson") return 0.95;
  if (source === "inferred") return 0.65;
  return 0;
}

function normalizePartOfSpeechTags(value) {
  if (Array.isArray(value)) {
    return [...new Set(value.flatMap((item) => normalizePartOfSpeechTags(item)))];
  }
  const text = String(value || "").trim();
  if (!text) return [];
  const direct = normalizePartOfSpeechTag(text);
  if (direct) return [direct];
  return [...new Set(
    text
      .split(/[\/|,;、]+/)
      .map(normalizePartOfSpeechTag)
      .filter(Boolean),
  )];
}

function normalizePartOfSpeechTag(value) {
  const tag = String(value || "").trim().toLowerCase().replace(/[\s_-]+/g, "");
  if (["verb", "v", "動詞"].includes(tag)) return "verb";
  if (["noun", "n", "名詞"].includes(tag)) return "noun";
  if (["adjective", "adj", "形容詞", "形容動詞"].includes(tag)) return "adjective";
  if (["adverb", "adv", "副詞", "副詞・その他"].includes(tag)) return "adverb";
  if (["other", "others", "その他"].includes(tag)) return "other";
  return "";
}

function inferPartsOfSpeechFromLesson(lesson) {
  const label = String(lesson || "");
  const parts = [];
  if (label.includes("形容詞") || label.includes("形容動詞")) parts.push("adjective");
  if (label.includes("動詞") && !label.includes("形容動詞")) parts.push("verb");
  if (label.includes("名詞")) parts.push("noun");
  if (label.includes("副詞")) parts.push("adverb");
  if (!parts.length && label.includes("その他")) parts.push("other");
  return [...new Set(parts)];
}

function inferPartsOfSpeechFromWord(word) {
  const scores = {
    verb: 0,
    noun: 0,
    adjective: 0,
    adverb: 0,
  };
  const english = String(word.english || "").trim().toLowerCase();
  const meanings = Array.isArray(word.japanese) ? word.japanese : [];

  meanings.forEach((meaningValue) => {
    const meaning = String(meaningValue || "")
      .trim()
      .replace(/[（(].*?[）)]/g, "")
      .replace(/[。．.!！?？]+$/g, "");
    if (!meaning) return;
    if (/(?:する|される|させる|できる|している)$/.test(meaning)) scores.verb += 6;
    else if (/[うくぐすつぬぶむる]$/.test(meaning)) scores.verb += 3;
    if (/(?:しい|い|的な)$/.test(meaning) && !/(?:ない|たい)$/.test(meaning)) scores.adjective += 4;
    if (/(?:的に|ように)$/.test(meaning)) scores.adverb += 5;
    if (/^[\p{Script=Han}\p{Script=Katakana}ー・]+$/u.test(meaning)) scores.noun += 4;
  });

  if (/^to\s+/.test(english)) scores.verb += 5;
  if (/(?:ize|ise|ify|ate|en)$/.test(english)) scores.verb += 3;
  if (/(?:tion|sion|ment|ness|ity|ance|ence|ship|ism|ist|hood|dom)$/.test(english)) scores.noun += 3;
  if (/(?:ous|ful|less|able|ible|ive|ical|ic|ary|ory)$/.test(english)) scores.adjective += 3;
  if (/ly$/.test(english)) scores.adverb += 4;

  const maxScore = Math.max(...Object.values(scores));
  if (maxScore < 3) return { parts: [], source: "unknown", confidence: 0 };
  const parts = Object.entries(scores)
    .filter(([, score]) => score >= maxScore - 1 && score >= 3)
    .map(([part]) => part);
  return {
    parts,
    source: "inferred",
    confidence: maxScore >= 6 ? 0.9 : maxScore >= 4 ? 0.78 : 0.62,
  };
}

function getLearningRecord(deckId, word) {
  const key = getWordKey(word);
  return {
    seen: 0,
    correct: 0,
    wrong: 0,
    timedOut: 0,
    streak: 0,
    lastAt: 0,
    lastResult: "",
    ...(state.learning?.[deckId]?.[key] || {}),
  };
}

function confirmResetLearning() {
  const deck = getSelectedDeck();
  if (!deck || Object.keys(state.learning?.[deck.id] || {}).length === 0) return;
  openConfirmDialog({
    title: "おまかせデータをリセットしますか？",
    message: `${deck.name} の内部学習データを削除します。しおりやCSVのデータは残ります。`,
    confirmLabel: "リセットする",
    cancelLabel: "やめる",
    onConfirm: () => resetLearningData(deck.id),
  });
}

function resetLearningData(deckId = selectedDeckId) {
  if (!deckId) return;
  if (state.learning) delete state.learning[deckId];
  saveState();
  const deck = getSelectedDeck();
  if (deck) {
    renderLearningResetState(deck);
    renderDataManagementState(deck);
  }
  showToast("おまかせデータをリセットしました。");
}

function confirmResetRecentMistakes() {
  const deck = getSelectedDeck();
  const count = deck ? getRecentMistakeWords(deck, { ignoreRange: true }).length : 0;
  if (!deck || count === 0) return;
  openConfirmDialog({
    title: "最近ミスをリセットしますか？",
    message: `${deck.name} の最近ミス ${count}語をリストから外します。おまかせ用の苦手データは残ります。`,
    confirmLabel: "リセットする",
    cancelLabel: "やめる",
    onConfirm: () => resetRecentMistakes(deck.id),
  });
}

function resetRecentMistakes(deckId = selectedDeckId) {
  if (!deckId || !state.learning?.[deckId]) return;
  const records = state.learning[deckId];
  Object.keys(records).forEach((key) => {
    const record = { ...records[key] };
    delete record.lastWrongAt;
    delete record.lastWrongType;
    if (record.lastResult === "wrong" || record.lastResult === "timedOut") {
      record.lastResult = "";
    }
    records[key] = record;
  });
  saveState();
  const deck = getSelectedDeck();
  if (deck) {
    renderBookmarkPanel(deck);
    renderDataManagementState(deck);
    updateStartState(deck);
  }
  showToast("最近ミスをリセットしました。");
}

function confirmResetStudyRecord() {
  const deck = getSelectedDeck();
  if (!deck) return;
  const deckStats = getDeckStats(deck.id);
  const hasRecord = Object.keys(deckStats.days).length > 0
    || deckStats.histories.length > 0
    || Number(deckStats.streak || 0) > 0;
  if (!hasRecord) return;
  openConfirmDialog({
    title: "学習記録をリセットしますか？",
    message: `${deck.name} の回答数・今日の目標進捗・学習履歴を削除します。おまかせデータ、最近ミス、しおりは残ります。`,
    confirmLabel: "リセットする",
    cancelLabel: "やめる",
    onConfirm: () => resetStudyRecord(deck.id),
  });
}

function resetStudyRecord(deckId = selectedDeckId) {
  if (!deckId || !state.stats?.[deckId]) return;
  delete state.stats[deckId];
  saveState();
  const deck = getSelectedDeck();
  if (deck) {
    renderLearningRecordScreen();
    renderDataManagementState(deck);
  }
  showToast("学習記録をリセットしました。");
}

function recordLearningResult(word, result) {
  if (!session?.deck?.id || !word) return;
  const deckId = session.deck.id;
  const key = getWordKey(word);
  const current = getLearningRecord(deckId, word);
  const next = {
    ...current,
    seen: current.seen + 1,
    lastAt: Date.now(),
  };

  if (result.correct) {
    next.correct += 1;
    next.streak += 1;
    next.lastResult = "correct";
  } else {
    next.wrong += 1;
    next.streak = 0;
    next.lastWrongAt = Date.now();
    next.lastWrongType = result.timedOut ? "timedOut" : "wrong";
    next.lastResult = result.timedOut ? "timedOut" : "wrong";
    if (result.timedOut) next.timedOut += 1;
  }

  state.learning = {
    ...(state.learning || {}),
    [deckId]: {
      ...(state.learning?.[deckId] || {}),
      [key]: next,
    },
  };
}

function recordDailyStudyResult(deckId, result) {
  if (!deckId) return;
  const today = getTodayKey();
  const deckStats = getDeckStats(deckId);
  const dayStats = {
    ...createEmptyDayStats(),
    ...(deckStats.days?.[today] || {}),
  };
  dayStats.answered += 1;
  if (result.correct) {
    dayStats.correct += 1;
  } else if (result.timedOut) {
    dayStats.timedOut += 1;
  } else {
    dayStats.wrong += 1;
  }

  const previousDate = deckStats.lastStudyDate || "";
  const streak = previousDate === today
    ? Number(deckStats.streak || 1)
    : isYesterday(previousDate, today)
      ? Number(deckStats.streak || 0) + 1
      : 1;

  state.stats = {
    ...(state.stats || {}),
    [deckId]: {
      ...deckStats,
      lastStudyDate: today,
      streak,
      days: {
        ...(deckStats.days || {}),
        [today]: dayStats,
      },
    },
  };
}

function getDeckStats(deckId = selectedDeckId) {
  const current = state.stats?.[deckId] || {};
  return {
    days: current.days && typeof current.days === "object" ? current.days : {},
    histories: Array.isArray(current.histories) ? current.histories : [],
    lastStudyDate: current.lastStudyDate || "",
    streak: Number(current.streak || 0),
  };
}

function createEmptyDayStats() {
  return { answered: 0, correct: 0, wrong: 0, timedOut: 0 };
}

function getTodayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isYesterday(previousDate, today) {
  if (!previousDate) return false;
  const previous = parseDateKey(previousDate);
  const current = parseDateKey(today);
  if (!previous || !current) return false;
  return current - previous === 86400000;
}

function parseDateKey(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

function getCurrentStreak(deckStats, today = getTodayKey()) {
  const last = deckStats.lastStudyDate;
  return last === today || isYesterday(last, today) ? Number(deckStats.streak || 0) : 0;
}

function getBookmarkSet(deckId = selectedDeckId) {
  if (!deckId) return new Set();
  return new Set(state.bookmarks?.[deckId] || []);
}

function setBookmarkSet(deckId, bookmarkSet, persist = true) {
  state.bookmarks = {
    ...(state.bookmarks || {}),
    [deckId]: [...bookmarkSet],
  };
  if (persist) saveState();
}

function getWordKey(word) {
  return word.entryId || getLegacyWordKey(word);
}

function isBookmarked(word, deckId = selectedDeckId) {
  return getBookmarkSet(deckId).has(getWordKey(word));
}

function addBookmark(word, deckId = selectedDeckId) {
  if (!deckId || !word) return false;
  const bookmarks = getBookmarkSet(deckId);
  const before = bookmarks.size;
  bookmarks.add(getWordKey(word));
  setBookmarkSet(deckId, bookmarks);
  return bookmarks.size > before;
}

function addWordsToBookmarks(words, deckId = selectedDeckId) {
  if (!deckId || !words?.length) return 0;
  const bookmarks = getBookmarkSet(deckId);
  const before = bookmarks.size;
  words.forEach((word) => {
    if (word) bookmarks.add(getWordKey(word));
  });
  setBookmarkSet(deckId, bookmarks);
  return bookmarks.size - before;
}

function removeBookmarkByKey(key, deckId = selectedDeckId) {
  if (!deckId) return;
  const bookmarks = getBookmarkSet(deckId);
  bookmarks.delete(key);
  setBookmarkSet(deckId, bookmarks);
  const deck = getSelectedDeck();
  if (deck) {
    renderBookmarkPanel(deck);
    renderDataManagementState(deck);
    updateStartState(deck);
  }
  if (session?.current) renderBookmarkButton();
}

function toggleReviewBookmarkByKey(key, deckId = selectedDeckId) {
  if (!deckId) return;
  const bookmarks = getBookmarkSet(deckId);
  if (bookmarks.has(key)) {
    bookmarks.delete(key);
  } else {
    bookmarks.add(key);
  }
  setBookmarkSet(deckId, bookmarks);
  const deck = getSelectedDeck();
  if (deck) {
    renderBookmarkPanel(deck);
    renderDataManagementState(deck);
    updateStartState(deck);
  }
  if (session?.current) renderBookmarkButton();
}

function getReviewBulkTargets(words, bookmarks) {
  const keys = [...new Set(words.map(getWordKey))];
  const missing = reviewListTab === "recentMistakes" ? keys.filter((key) => !bookmarks.has(key)) : [];
  return missing.length
    ? { add: true, keys: missing }
    : { add: false, keys: keys.filter((key) => bookmarks.has(key)) };
}

function handleReviewListBulkAction() {
  const deck = getSelectedDeck();
  if (!deck || !bookmarkDialog.open) return;
  const words = getVisibleReviewWords(deck);
  const bookmarks = getBookmarkSet(deck.id);
  const { add, keys } = getReviewBulkTargets(words, bookmarks);
  if (keys.length === 0) return;
  if (add) {
    keys.forEach((key) => bookmarks.add(key));
    setBookmarkSet(deck.id, bookmarks);
    keys.forEach((key) => syncReviewListSnapshotBookmark(deck.id, key, true));
    renderBookmarkPanel(deck);
    renderDataManagementState(deck);
    updateStartState(deck);
    if (screens.learningRecord.classList.contains("is-active")) renderWeaknessSummary(deck);
    showToast(`最近ミス ${keys.length}件をしおりに追加しました。`);
    return;
  }

  const isRecent = reviewListTab === "recentMistakes";
  openConfirmDialog({
    title: isRecent ? "最近ミスのしおりを解除しますか？" : "表示中のしおりを解除しますか？",
    message: `表示中の${isRecent ? "最近ミス " : ""}${keys.length}件のしおりを解除します。`,
    confirmLabel: "解除する",
    cancelLabel: "やめる",
    onConfirm: () => clearReviewListBookmarks(deck.id, keys, isRecent),
  });
}

function clearReviewListBookmarks(deckId, keys, isRecent) {
  const bookmarks = getBookmarkSet(deckId);
  keys.forEach((key) => {
    bookmarks.delete(key);
    if (isRecent) syncReviewListSnapshotBookmark(deckId, key, false);
  });
  setBookmarkSet(deckId, bookmarks);
  normalizeReviewSources();
  const deck = getSelectedDeck();
  if (deck) {
    renderBookmarkPanel(deck);
    renderDataManagementState(deck);
    updateStartState(deck);
  }
  if (session?.current) renderBookmarkButton();
  showToast(`表示中の${keys.length}件のしおりを解除しました。`);
}

function confirmClearBookmarks() {
  const deck = getSelectedDeck();
  if (!deck) return;
  const count = getBookmarkedWords(deck).length;
  if (count === 0) return;

  openConfirmDialog({
    title: "しおりをすべて解除しますか？",
    message: `${deck.name} のしおり ${count}語をすべて解除します。この操作は元に戻せません。`,
    confirmLabel: "解除する",
    cancelLabel: "やめる",
    onConfirm: () => clearBookmarks(deck.id),
  });
}

function clearBookmarks(deckId = selectedDeckId) {
  if (!deckId) return;
  setBookmarkSet(deckId, new Set());
  normalizeReviewSources();
  setup.reviewSources.bookmarks = false;
  const deck = getSelectedDeck();
  if (deck) {
    renderBookmarkPanel(deck);
    renderDataManagementState(deck);
    updateStartState(deck);
  }
  if (session?.current) renderBookmarkButton();
  showToast("しおりをすべて解除しました。");
}

function toggleCurrentBookmark() {
  if (!session?.current?.word) return;
  const deckId = session.deck.id;
  const word = session.current.word;
  const bookmarks = getBookmarkSet(deckId);
  const key = getWordKey(word);
  const willMark = !bookmarks.has(key);
  if (willMark) {
    bookmarks.add(key);
  } else {
    bookmarks.delete(key);
  }
  setBookmarkSet(deckId, bookmarks);
  renderBookmarkButton();
  triggerAnimation(bookmarkCurrentButton, "is-bouncing");
  showToast(willMark ? "しおりを付けました。" : "しおりを外しました。");
}

function renderBookmarkButton() {
  if (!session?.current?.word) return;
  const marked = isBookmarked(session.current.word, session.deck.id);
  bookmarkCurrentButton.classList.toggle("is-bookmarked", marked);
  bookmarkCurrentButton.textContent = marked ? "★" : "☆";
  bookmarkCurrentButton.setAttribute("aria-pressed", String(marked));
  bookmarkCurrentButton.setAttribute("aria-label", marked ? "しおりを外す" : "しおりを付ける");
}

function triggerAnimation(element, className, duration = 720) {
  if (!element) return;
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
  window.setTimeout(() => {
    element.classList.remove(className);
  }, duration);
}

function getBookmarkedWords(deck = getSelectedDeck()) {
  if (!deck) return [];
  const bookmarks = getBookmarkSet(deck.id);
  if (!bookmarks.size) return [];
  return deck.words.filter((word) => bookmarks.has(getWordKey(word)));
}

function getSelectedGroupSet(deck = getSelectedDeck()) {
  if (!deck) return new Set();
  const available = new Set(deck.words.map((word) => word.lesson));
  return new Set(setup.groups.filter((id) => available.has(id)));
}

function getReviewContext(deck = getSelectedDeck()) {
  return { rangeSet: getSelectedGroupSet(deck) };
}

function isWordInSelectedRange(word, deck = getSelectedDeck(), rangeSet = null) {
  const selected = rangeSet || getSelectedGroupSet(deck);
  return selected.has(word.lesson);
}

function getRangePool(words) {
  const selectedGroups = getSelectedGroupSet({ words });
  return words.filter((word) => selectedGroups.has(word.lesson));
}

function getReviewCounts(deck, context = getReviewContext(deck)) {
  return {
    bookmarks: getBookmarkedWords(deck).filter((word) => context.rangeSet.has(word.lesson)).length,
    recentMistakes: getRecentMistakeWords(deck, { rangeSet: context.rangeSet }).length,
    smartWeak: getSmartWeakWords(deck, { rangeSet: context.rangeSet }).length,
  };
}

function getReviewWords(deck = getSelectedDeck(), context = getReviewContext(deck)) {
  if (!deck || !hasReviewSourceSelected()) return [];
  const wordMap = new Map();
  const addWords = (words) => {
    words.forEach((word) => {
      if (context.rangeSet.has(word.lesson)) wordMap.set(getWordKey(word), word);
    });
  };

  if (setup.reviewSources.bookmarks) addWords(getBookmarkedWords(deck));
  if (setup.reviewSources.recentMistakes) addWords(getRecentMistakeWords(deck, { rangeSet: context.rangeSet }));
  if (setup.reviewSources.smartWeak) addWords(getSmartWeakWords(deck, { rangeSet: context.rangeSet }));
  return [...wordMap.values()];
}

function getRecentMistakeWords(deck = getSelectedDeck(), options = {}) {
  if (!deck) return [];
  const records = state.learning?.[deck.id];
  if (!records || !Object.keys(records).length) return [];
  const rangeSet = options.ignoreRange ? null : options.rangeSet || null;
  const includeTimedOut = getAppSettings().includeTimedOutInRecent;
  return deck.words
    .filter((word) => !rangeSet || rangeSet.has(word.lesson))
    .map((word) => ({ word, record: records[getWordKey(word)] }))
    .filter(({ record }) => record && isRecentMistakeRecord(record, includeTimedOut))
    .sort((a, b) => getLastWrongAt(b.record) - getLastWrongAt(a.record))
    .slice(0, 100)
    .map(({ word }) => word);
}

function isRecentMistakeRecord(record, includeTimedOut) {
  if (includeTimedOut) return Boolean(record.lastWrongAt || record.lastResult === "wrong" || record.lastResult === "timedOut");
  if (record.lastResult === "wrong") return true;
  if (!record.lastWrongAt) return false;
  if (!record.lastWrongType) return record.lastResult !== "timedOut";
  return record.lastWrongType === "wrong";
}

function getSmartWeakWords(deck = getSelectedDeck(), options = {}) {
  if (!deck) return [];
  const records = state.learning?.[deck.id];
  if (!records || !Object.keys(records).length) return [];
  const rangeSet = options.rangeSet || null;
  const candidates = [];
  for (const word of deck.words) {
    if (rangeSet && !rangeSet.has(word.lesson)) continue;
    const record = records[getWordKey(word)];
    if (!(record?.seen > 0)) continue;
    const weight = getSmartWordWeight(record, { includeCoverage: false, includeRecentSeenPenalty: false });
    if (weight >= 3.2) candidates.push({ word, record, weight });
  }
  return candidates
    .sort((a, b) => b.weight - a.weight || getLastWrongAt(b.record) - getLastWrongAt(a.record))
    .slice(0, 100)
    .map(({ word }) => word);
}

function getLastWrongAt(record) {
  return Number(record.lastWrongAt || (record.lastResult === "wrong" || record.lastResult === "timedOut" ? record.lastAt : 0) || 0);
}

function getWordMap(deck) {
  return new Map(deck.words.map((word) => [getWordKey(word), word]));
}

function getWordPool(words) {
  const rangedPool = getRangePool(words);
  if (!hasReviewSourceSelected()) return rangedPool;
  const deck = getSelectedDeck();
  const reviewKeys = new Set(getReviewWords(deck, { rangeSet: new Set(rangedPool.map((word) => word.lesson)) }).map(getWordKey));
  return rangedPool.filter((word) => reviewKeys.has(getWordKey(word)));
}

function makeQuestionList(pool, count, deckId = selectedDeckId, order = "random") {
  const shuffled = order === "smart"
    ? makeSmartQuestionList(pool, deckId)
    : shuffle(pool);
  if (count === "endless" || count === "all") return shuffled;
  return shuffled.slice(0, count);
}

function makeSmartQuestionList(pool, deckId) {
  return pool
    .map((word) => {
      const weight = getSmartWordWeight(getLearningRecord(deckId, word));
      const random = Math.max(Number.EPSILON, Math.random());
      return {
        word,
        // 苦手・未出題・最近ミスを優先しつつ、直近出題は少し下げる重み付き並び替え。
        rank: -Math.log(random) / weight,
      };
    })
    .sort((a, b) => a.rank - b.rank)
    .map((item) => item.word);
}

function getSmartWordWeight(record, options = {}) {
  const includeCoverage = options.includeCoverage !== false;
  const includeRecentSeenPenalty = options.includeRecentSeenPenalty !== false;
  const now = Date.now();
  if (!record.seen) return includeCoverage ? 4.8 : 0.7;

  let weight = 1;
  weight += getMistakePriority(record);
  if (includeCoverage) weight += getLowSeenBonus(record);
  weight += getRecentMistakeBonus(record, now);
  weight -= (record.correct ?? 0) * 0.12;
  weight -= (record.streak ?? 0) * 0.32;
  if (includeRecentSeenPenalty) weight -= getRecentSeenPenalty(record, now);
  weight += getReviewGapBonus(record, now);
  return Math.max(0.45, Math.min(10, weight));
}

function getMistakePriority(record) {
  return (Number(record.wrong || 0) * 1.8) + (Number(record.timedOut || 0) * 2.3);
}

function getLowSeenBonus(record) {
  const seen = Number(record.seen || 0);
  return Math.max(0, 5 - seen) * 0.65;
}

function getRecentMistakeBonus(record, now = Date.now()) {
  let bonus = 0;
  if (record.lastResult === "wrong") bonus += 2.2;
  if (record.lastResult === "timedOut") bonus += 2.6;

  const lastWrongAt = getLastWrongAt(record);
  if (!lastWrongAt) return bonus;
  const days = (now - lastWrongAt) / 86400000;
  if (days <= 1) bonus += 1.2;
  else if (days <= 3) bonus += 0.8;
  else if (days <= 7) bonus += 0.45;
  return bonus;
}

function getRecentSeenPenalty(record, now = Date.now()) {
  if (!record.lastAt) return 0;
  const minutes = (now - record.lastAt) / 60000;
  if (minutes <= 10) return 2.2;
  if (minutes <= 60) return 1.5;
  if (minutes <= 360) return 0.8;
  if (minutes <= 1440) return 0.35;
  return 0;
}

function getReviewGapBonus(record, now = Date.now()) {
  if (!record.lastAt) return 0;
  const days = (now - record.lastAt) / 86400000;
  if (days < 7) return 0;
  return Math.min(1.4, days / 14);
}

function getEndlessWord() {
  if (session.index >= session.questions.length) {
    session.questions = makeQuestionList(session.pool, "all", session.deck.id, session.questionOrder);
    session.index = 0;
  }
  return session.questions[session.index];
}

function canSaveStudyProgress() {
  return Boolean(session)
    && !session.challenge
    && session.count !== "endless"
    && Array.isArray(session.questions)
    && session.questions.length > 0;
}

function getProgressIndex() {
  if (!session) return 0;
  const nextIndex = session.locked ? session.index + 1 : session.index;
  return Math.min(nextIndex, session.questions.length);
}

function saveCurrentStudyProgress() {
  if (!canSaveStudyProgress()) return false;
  const index = getProgressIndex();
  if (index <= 0 || index >= session.questions.length) {
    return false;
  }

  state.progress = {
    ...(state.progress || {}),
    [session.deck.id]: {
      mode: session.mode,
      count: session.count,
      setupCount: setup.count,
      questionOrder: session.questionOrder || "random",
      choiceCandidateScope: normalizeChoiceCandidateScope(session.choiceCandidateScope),
      supplementChoices: session.supplementChoices,
      requireAll: session.requireAll,
      timeLimit: session.timeLimit,
      groups: [...(setup.groups || [])],
      reviewSources: { ...setup.reviewSources },
      questions: session.questions.map(getWordKey),
      pool: session.pool.map(getWordKey),
      index,
      correct: session.correct,
      correctStreak: session.correctStreak || 0,
      answered: session.answered,
      wrongWords: session.wrongWords.map(getWordKey),
      wrongItems: session.wrongItems.map((item) => ({
        key: getWordKey(item.word),
        prompt: item.prompt,
        answer: item.answer,
        userAnswer: item.userAnswer,
      })),
      savedAt: Date.now(),
    },
  };
  return true;
}

function getSavedProgress(deckId = selectedDeckId) {
  if (!deckId) return null;
  const progress = state.progress?.[deckId];
  if (!progress || !Array.isArray(progress.questions) || progress.questions.length === 0) return null;
  return progress;
}

function deleteSavedProgress(deckId = selectedDeckId, persist = true) {
  if (!deckId || !state.progress?.[deckId]) return true;
  delete state.progress[deckId];
  return persist ? saveState() : true;
}

function continueSavedStudy() {
  refreshStoredState();
  const deck = getSelectedDeck();
  const progress = deck ? getSavedProgress(deck.id) : null;
  if (!deck || !progress) return;
  const modeId = progress.mode || (isClozeDeck(deck) ? DEFAULT_CLOZE_MODE_ID : DEFAULT_MODE_ID);
  const wordMap = getWordMap(deck);
  const questions = progress.questions.map((key) => wordMap.get(key)).filter(Boolean);
  const pool = progress.pool?.length
    ? progress.pool.map((key) => wordMap.get(key)).filter(Boolean)
    : questions;

  const mode = getAvailableModes(deck).find((item) => item.id === modeId);
  if (questions.length !== progress.questions.length || pool.length === 0 || !mode) {
    showToast("現在の単語帳では再開できません。前回の進捗は保存されています。", "error");
    return;
  }

  const index = Math.min(Number(progress.index || 0), questions.length - 1);
  const groups = Array.isArray(progress.groups) ? progress.groups : getStudyGroups(deck.words).map((group) => group.id);
  const rangeSet = new Set(groups);
  const scope = normalizeChoiceCandidateScope(progress.choiceCandidateScope ?? getAppSettings().choiceCandidateScope);
  const supplementChoices = progress.supplementChoices ?? getDeckOptions(deck).supplementChoices;
  const plan = makeDeckQuestionPlan(deck, mode, pool, deck.words.filter((word) => rangeSet.has(word.lesson)), scope, supplementChoices);
  if (questions.slice(index).some((word) => !plan.possible.has(word.entryId))) {
    showToast("前回の続きに4択を作れない問題があります。進捗は保存されています。", "error");
    return;
  }
  setup.mode = getSelectedMode(deck, modeId).id;
  const savedSetupCount = String(progress.setupCount ?? progress.count);
  setup.count = countOptions.some((option) => option.id === savedSetupCount) ? savedSetupCount : "all";
  setup.questionOrder = progress.questionOrder || "random";
  setup.choiceCandidateScope = scope;
  setup.timeLimit = timeLimitOptions.find((option) => option.value === progress.timeLimit)?.id || "none";
  setup.groups = groups;
  setup.reviewSources = {
    ...createEmptyReviewSources(),
    ...(progress.reviewSources || {}),
  };
  if (progress.bookmarkedOnly) setup.reviewSources.bookmarks = true;
  setup.bookmarkedOnly = false;
  setup.challenge = false;

  session = {
    deck,
    pool,
    plan,
    mode: modeId,
    count: progress.count,
    questionOrder: progress.questionOrder || "random",
    choiceCandidateScope: setup.choiceCandidateScope,
    supplementChoices,
    requireAll: progress.requireAll ?? getDeckOptions(deck).requireAll,
    questions,
    index,
    correct: Number(progress.correct || 0),
    correctStreak: Number(progress.correctStreak || 0),
    answered: Number(progress.answered || 0),
    wrongWords: (progress.wrongWords || []).map((key) => wordMap.get(key)).filter(Boolean),
    wrongItems: (progress.wrongItems || [])
      .map((item) => ({
        word: wordMap.get(item.key),
        prompt: item.prompt,
        answer: item.answer,
        userAnswer: item.userAnswer,
      }))
      .filter((item) => item.word),
    challenge: false,
    timeLimit: progress.timeLimit ?? null,
    reviewSources: { ...setup.reviewSources },
    startedAt: Date.now(),
    historyRecorded: false,
    current: null,
    locked: false,
  };

  showScreen("study");
  renderQuestion();
}

function confirmDiscardProgress() {
  const deck = getSelectedDeck();
  if (!deck || !getSavedProgress(deck.id)) return;
  openConfirmDialog({
    title: "前回の続きを破棄しますか？",
    message: "保存されている途中経過を削除します。CSVデータやしおりは残ります。",
    confirmLabel: "破棄する",
    cancelLabel: "やめる",
    onConfirm: () => {
      deleteSavedProgress(deck.id);
      renderSetup();
      showToast("前回の続きを破棄しました。");
    },
  });
}

function isLastQuestion() {
  return session.index >= session.questions.length - 1;
}

function getAccuracy() {
  if (!session || session.answered === 0) return 0;
  return Math.round((session.correct / session.answered) * 100);
}

function addWrongWord(word) {
  const key = getWordKey(word);
  if (!session.wrongWords.some((item) => getWordKey(item) === key)) {
    session.wrongWords.push(word);
  }
}

function addWrongItem(question, userAnswer) {
  session.wrongItems.push({
    word: question.word,
    prompt: question.prompt,
    answer: question.answer || question.answerLabel,
    userAnswer,
  });
}

function getSelectedDeck() {
  return state.decks.find((deck) => deck.id === selectedDeckId);
}

function getLessons(words) {
  return [...new Set(words.map((word) => word.lesson))].sort(lessonOrder.compare);
}

function getStudyGroups(words) {
  return getLessons(words).map((lesson) => ({
    id: lesson,
    label: isLessonNumber(lesson) ? `Lesson ${lesson}` : lesson,
    type: isLessonNumber(lesson) ? "lesson" : "special",
  }));
}

function getGroupedStudyRanges(groups) {
  const ranges = new Map();

  groups.forEach((group) => {
    const { parent, child } = splitGroupLabel(group.label);
    if (!ranges.has(parent)) ranges.set(parent, []);
    ranges.get(parent).push({
      ...group,
      parentLabel: parent,
      childLabel: child,
    });
  });

  return [...ranges.entries()].map(([parent, children]) => ({
    parent,
    children: sortRangeChildren(children),
  }));
}

function splitGroupLabel(label) {
  const separatorIndex = label.indexOf("-");
  if (separatorIndex === -1) {
    return { parent: "その他", child: label };
  }

  const parent = label.slice(0, separatorIndex).trim();
  const child = normalizePartLabel(label.slice(separatorIndex + 1).trim());
  return {
    parent: parent || "その他",
    child: child || label,
  };
}

function sortRangeChildren(children) {
  return [...children].sort((a, b) => {
    const aIndex = getPartOrderIndex(a.childLabel);
    const bIndex = getPartOrderIndex(b.childLabel);
    if (aIndex !== bIndex) return aIndex - bIndex;
    return a.childLabel.localeCompare(b.childLabel, "ja", { numeric: true });
  });
}

function getPartOrderIndex(label) {
  const normalized = normalizePartLabel(label);
  const exactIndex = partOrder.indexOf(normalized);
  if (exactIndex !== -1) return exactIndex;
  if (normalized.includes("動詞")) return partOrder.indexOf("動詞");
  if (normalized.includes("名詞")) return partOrder.indexOf("名詞");
  if (normalized.includes("形容詞")) return partOrder.indexOf("形容詞");
  if (normalized.includes("副詞") || normalized.includes("その他")) return partOrder.indexOf("副詞・その他");
  return partOrder.length;
}

function normalizePartLabel(label) {
  const normalized = String(label).trim();
  if (normalized === "副詞" || normalized === "その他") return "副詞・その他";
  return normalized;
}

function getSelectedGroupIds(groups, groupIds = setup.groups) {
  const availableIds = new Set(groups.map((group) => group.id));
  return groupIds.filter((id) => availableIds.has(id));
}

function getDeckSummary(words, groups = getStudyGroups(words), deck = getSelectedDeck()) {
  return `${words.length}${getDeckUnit(deck)}・${groups.length}範囲`;
}

function getDeckUnit(deck = getSelectedDeck()) {
  return isClozeDeck(deck) ? "問" : "語";
}

function isLessonNumber(value) {
  return /^\d+$/.test(String(value).trim());
}

function getJapaneseMeanings(word) {
  if (Array.isArray(word.japanese)) return word.japanese;
  return typeof word.japanese === "string" ? [word.japanese] : [];
}

function formatJapanese(word) {
  return getJapaneseMeanings(word).join(" / ");
}

function normalizeEnglish(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[.,!?;:'"`()[\]{}、。！？・]/g, "")
    .replace(/\s+/g, "");
}

function shuffle(items) {
  const copied = [...items];
  for (let index = copied.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copied[index], copied[randomIndex]] = [copied[randomIndex], copied[index]];
  }
  return copied;
}

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

async function handleCsvImport(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  try {
    if (!refreshStoredState() && storageReadBlocked) throw new Error("保存データを読み込み直してから取り込んでください。");
    const text = await file.text();
    const parsed = parseDeckCsv(text);
    const { kind, words } = parsed;
    const deck = {
      id: createId(),
      name: file.name.replace(/\.csv$/i, ""),
      kind,
      createdAt: new Date().toISOString(),
      words,
    };
    if (parsed.fieldLabels) deck.fieldLabels = parsed.fieldLabels;
    const existingDeck = state.decks.find((item) => item.name === deck.name);
    if (existingDeck) {
      const progress = getSavedProgress(existingDeck.id);
      const matches = matchingCardEntries(existingDeck, deck);
      const matchedIds = new Set([...matches.values()].map(getWordKey));
      const edits = getDeckAnswerEdits(existingDeck);
      const editSnapshot = JSON.stringify(edits);
      const edited = [...matchedIds].filter((id) => Object.hasOwn(edits, id));
      const missing = Object.keys(edits).filter((id) => !matchedIds.has(id)).length;
      const conflicts = [];
      for (const [incoming, before] of matches) {
        const edit = edits[before.entryId];
        if (edit && Object.keys(edit).some((side) =>
          JSON.stringify(getSourceAnswerGroups(incoming, side)) !== JSON.stringify(getSourceAnswerGroups(before, side))
          && JSON.stringify(getSourceAnswerGroups(incoming, side)) !== JSON.stringify(edit[side]))) conflicts.push(before.entryId);
      }
      const affected = progress && progress.questions.some((key) => !matchedIds.has(key));
      const notices = [
        affected && "照合できない問題が含まれるため、現在のファイルでは前回の続きから再開できません。",
        edited.length > 0 && `照合できた${edited.length}件の編集を引き継ぎます。`,
        missing > 0 && `照合できなかった${missing}件の編集は保存し、別のカードには適用しません。`,
        conflicts.length > 0 && `CSVとアプリの編集が異なるカードが${conflicts.length}件あります。`,
      ].filter(Boolean);
      openConfirmDialog({
        title: "同じ名前の単語帳があります",
        message: [`${deck.name} を置き換えますか？学習履歴は保持します。`, ...notices].join(" "),
        confirmLabel: "置き換える",
        cancelLabel: "追加しない",
        csvConflict: conflicts.length > 0,
        onConfirm: () => replaceDeck(existingDeck.id, deck, {
          replaceEdits: document.querySelector("#csv-conflict-replace").checked ? conflicts : [],
          expectedCreatedAt: existingDeck.createdAt,
          editSnapshot,
        }),
      });
      return;
    }
    addDeck(deck);
  } catch (error) {
    showToast(error.message, "error");
  } finally {
    csvInput.value = "";
  }
}

function addDeck(deck, message = `${deck.name} を${deck.words.length}${getDeckUnit(deck)}で取り込みました。`) {
  deck = { ...deck, words: deck.words.map((word) => ({ ...word, entryId: word.entryId || `wd-${createId()}` })) };
  normalizeDeck(deck);
  const saved = saveState({ ...state, decks: [deck, ...state.decks] });
  renderDecks();
  if (saved) showToast(message);
  else showToast("単語帳を保存できませんでした。画面を閉じる前に再試行してください。", "error");
}

function replaceDeck(existingDeckId, deck, { replaceEdits, expectedCreatedAt, editSnapshot }) {
  if (!refreshStoredState() && storageReadBlocked) return;
  const existing = state.decks.find((item) => item.id === existingDeckId);
  if (!existing) return;
  if (existing.createdAt !== expectedCreatedAt || JSON.stringify(getDeckAnswerEdits(existing)) !== editSnapshot) {
    showToast("確認中に単語帳が更新されました。CSVをもう一度選んでください。", "error");
    return;
  }
  const matches = matchingCardEntries(existing, deck);
  const sameKind = getDeckKind(existing) === getDeckKind(deck);
  const replacement = normalizeDeck({
    ...deck, id: existingDeckId, words: deck.words.map((word) => ({
      ...word, entryId: matches.get(word)?.entryId || (sameKind && word.entryId) || `wd-${createId()}`,
    })),
  });
  const edits = { ...getDeckAnswerEdits(existing) };
  const allowed = new Set(replaceEdits);
  for (const [incoming, before] of matches) {
    if (!allowed.has(before.entryId) || !edits[before.entryId]) continue;
    const nextEdit = { ...edits[before.entryId] };
    for (const side of Object.keys(nextEdit)) {
      if (JSON.stringify(getSourceAnswerGroups(incoming, side)) !== JSON.stringify(getSourceAnswerGroups(before, side))) {
        delete nextEdit[side];
      }
    }
    if (Object.keys(nextEdit).length) edits[before.entryId] = nextEdit;
    else delete edits[before.entryId];
  }
  const next = {
    ...state,
    answerEdits: { ...state.answerEdits, [existingDeckId]: edits },
    decks: state.decks.map((item) => item.id === existingDeckId ? replacement : item),
  };
  if (!saveState(next)) {
    showToast("単語帳を置き換えられませんでした。保存済みの単語帳はそのままです。", "error");
    return;
  }
  if (wordListDeckId === existingDeckId) wordListDeckId = null;
  renderDecks();
  showToast(`${deck.name} を${deck.words.length}${getDeckUnit(deck)}で置き換えました。`);
}

function addSampleDeck() {
  if (state.decks.some((deck) => deck.name === sampleDeck.name)) {
    showToast("サンプル単語帳はすでに追加されています。");
    return;
  }

  const sample = {
    ...sampleDeck,
    id: createId(),
    createdAt: new Date().toISOString(),
  };
  addDeck(sample, "サンプル単語帳を追加しました。");
}

function addSampleClozeDeck() {
  if (state.decks.some((deck) => deck.name === sampleClozeDeck.name)) {
    showToast("穴埋めサンプルはすでに追加されています。");
    return;
  }

  const sample = {
    ...sampleClozeDeck,
    id: createId(),
    createdAt: new Date().toISOString(),
  };
  addDeck(sample, "穴埋めサンプルを追加しました。");
}

function deleteDeckCard(card) {
  const id = card.dataset.deckId;
  refreshStoredState();
  const deck = state.decks.find((entry) => entry.id === id);
  if (!deck || card.classList.contains("is-removing")) return false;
  const snapshot = { deck, records: {} };
  const next = { ...state, decks: state.decks.filter((entry) => entry.id !== id) };
  for (const key of DECK_DATA_KEYS) {
    if (!Object.hasOwn(state[key], id)) continue;
    snapshot.records[key] = state[key][id];
    next[key] = { ...state[key] };
    delete next[key][id];
  }
  if (!saveState(next)) {
    showToast("単語帳を削除できませんでした。", "error");
    return false;
  }

  const hadFocus = card.contains(document.activeElement);
  const neighbor = card.nextElementSibling ?? card.previousElementSibling;
  deletedDecks.push(snapshot);
  window.clearTimeout(deckUndoTimer);
  animateDeckRemoval(card, () => {
    updateDeckListEmptyState();
    if (hadFocus && document.activeElement === document.body && screens.decks.classList.contains("is-active")) {
      const nextButton = neighbor?.isConnected && !neighbor.inert ? neighbor.querySelector("[data-swipe-surface]") : csvInput;
      nextButton.focus({ preventScroll: true });
    }
    if (deletedDecks.includes(snapshot)) showDeckUndoToast();
  });
  return true;
}

function showDeckUndoToast() {
  window.clearTimeout(deckUndoTimer);
  resetDeckUndoSwipe();
  deckUndoToast.classList.remove("is-swipe-dismissed");
  syncToastContainer();
  const count = deletedDecks.length;
  deckUndoMessage.textContent = count === 1 ? "単語帳を削除しました" : `単語帳を${count}冊削除しました`;
  undoDeckDeleteButton.disabled = false;
  deckUndoToast.classList.add("is-visible");
  deckUndoTimer = window.setTimeout(clearDeckUndo, 8000);
}

function clearDeckUndo() {
  window.clearTimeout(deckUndoTimer);
  resetDeckUndoSwipe();
  if (document.activeElement === undoDeckDeleteButton && screens.decks.classList.contains("is-active")) {
    openCsvHelpButton.focus({ preventScroll: true });
  }
  deckUndoToast.classList.remove("is-visible");
  undoDeckDeleteButton.disabled = true;
  deletedDecks = [];
}

function restoreDeletedDecks() {
  if (!deletedDecks.length) return;
  refreshStoredState();
  const missing = deletedDecks.filter(({ deck }) => !state.decks.some((entry) => entry.id === deck.id));
  const next = { ...state, decks: [...missing.map(({ deck }) => deck), ...state.decks] };
  for (const key of DECK_DATA_KEYS) {
    next[key] = { ...state[key] };
    for (const { deck, records } of missing) {
      if (Object.hasOwn(records, key)) next[key][deck.id] = records[key];
    }
  }
  if (missing.length && !saveState(next)) {
    showToast("単語帳を復元できませんでした。もう一度お試しください。", "error");
    showDeckUndoToast();
    return;
  }

  const hadFocus = document.activeElement === undoDeckDeleteButton;
  clearDeckUndo();
  renderDecks();
  if (hadFocus && screens.decks.classList.contains("is-active") && !csvHelpDialog.open) {
    deckList.querySelector("[data-swipe-surface]")?.focus({ preventScroll: true });
  }
  showToast("単語帳を復元しました。");
}

async function copyCsvExample(example) {
  const text = example.textContent.trim();
  try {
    await navigator.clipboard.writeText(text);
    showToast("CSV例をコピーしました。");
    return;
  } catch {
    const focus = document.activeElement;
    const field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.style.cssText = "position:fixed;inset:0 auto auto 0;opacity:0;font-size:16px;pointer-events:none";
    csvHelpDialog.appendChild(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch {}
    field.remove();
    focus?.focus({ preventScroll: true });
    if (copied) {
      showToast("CSV例をコピーしました。");
      return;
    }
  }

  const range = document.createRange();
  range.selectNodeContents(example);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
  showToast("CSV例を選択しました。コピー操作を行ってください。");
}

function createId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function escapeHtml(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

function escapeAttribute(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
