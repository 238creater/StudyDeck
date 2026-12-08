document.querySelector(".app-shell").innerHTML = [
  wordDeckViews.library,
  wordDeckViews.home,
  wordDeckViews.settings,
  wordDeckViews.navigation,
  wordDeckViews.wordList,
  wordDeckViews.study,
  wordDeckViews.dialogs,
].join("");
document.body.insertAdjacentHTML("beforeend", wordDeckViews.deckCard + wordDeckViews.toast);
