const wordListStageOrder = new Intl.Collator("ja", { numeric: true });
const wordListItemOrder = new Intl.Collator("en", { numeric: true });
const wordListVisibleCount = document.querySelector("#word-list-visible-count");
const wordListSearchSummary = document.querySelector("#word-list-search-summary");
const wordFilterDragArea = document.querySelector(".word-list-filter-drag-area");
const wordFilterSurface = wordFilterDragArea.parentElement;
const wordFilterBody = wordFilterSurface.querySelector(".word-list-filter-body");
let wordListGroups = [];
let wordListSearchFields = new WeakMap();
let wordListAnswerEdits;
let wordListFilters = { bookmarks: false, stages: new Set(), parts: new Set() };
let wordListFilterDraft = null;
let wordListDialogSession = null;
let wordFilterDrag = null;
let wordFilterLabelWidth = 0;
let wordSearchTimer = null;
let wordSearchPageLimit = 100;
let wordSearchRenderedQuery = "";
let wordListPresentation = null;
const wordPageLoaders = new Map();
let wordPageObserver;
const wordListKeyboardScrollClass = "word-list-keyboard-scroll";
const wordAnswerEditor = document.querySelector("#word-answer-editor");
const wordAnswerEditButton = document.querySelector("#word-answer-edit-button");
const wordAnswerEditorFields = document.querySelector("#word-answer-editor-fields");

wordAnswerEditButton.addEventListener("click", openWordAnswerEditor);
document.querySelector("#word-answer-edit-cancel").addEventListener("click", closeWordAnswerEditor);
wordAnswerEditor.addEventListener("submit", saveWordAnswerEditor);

function usesWordListKeyboardScroll() {
  return document.body.classList.contains(wordListKeyboardScrollClass);
}

function hasPersistentWordListScroll() {
  return document.body.classList.contains("word-list-scrollport") && wordListScreen.classList.contains("is-active");
}

function getWordListScrollContainer() {
  return hasPersistentWordListScroll() || usesWordListKeyboardScroll() ? appShell : document.scrollingElement;
}

function getWordListScrollMax() {
  const container = getWordListScrollContainer();
  return Math.max(0, container.scrollHeight - container.clientHeight);
}

function getWordListScrollTop() {
  return getWordListScrollContainer() === appShell ? appShell.scrollTop : window.scrollY;
}

function scrollWordListTo(top) {
  top = Math.max(0, Math.min(top, getWordListScrollMax()));
  if (getWordListScrollContainer() === appShell) appShell.scrollTop = top;
  else window.scrollTo(0, top);
}

function enableWordListInteractions() {
  wordListPresentation = window.WordDeckListToolbar?.mount({
    source: appShell,
    screen: wordListScreen,
    toolbar: wordListScreen.querySelector(".word-list-toolbar"),
    toggle: wordSearchToggle,
    filter: wordFilterToggle,
    select: wordListSelectToggle,
    count: wordListVisibleCount,
    input: wordSearchInput,
    searchField: wordSearchField,
    searchBox: wordSearchField.querySelector(".word-list-search-box"),
    close: document.querySelector("#word-list-search-close"),
    clear: clearWordSearchButton,
    dialog: wordFilterDialog,
    surface: wordFilterSurface,
    dragArea: wordFilterDragArea,
    getScrollTop: getWordListScrollTop,
    getScrollContainer: getWordListScrollContainer,
    scrollTo: scrollWordListTo,
  }) ?? null;
  bindWordSearchKeyboard();
  wordSearchInput.addEventListener("input", () => {
    syncWordSearchIndicator();
    scheduleWordSearchResults();
  });
  wordSearchInput.addEventListener("compositionupdate", scheduleWordSearchResults);
  wordSearchInput.addEventListener("compositionend", scheduleWordSearchResults);
  wordSearchToggle.addEventListener("click", () => {
    setWordListSearchOpen(true);
    if (wordListPresentation?.focusOnOpen !== false) wordSearchInput.focus({ preventScroll: true });
  });
  const closeSearch = () => {
    setWordListSearchOpen(false);
    wordSearchToggle.focus({ preventScroll: true });
  };
  document.querySelector("#word-list-search-close").addEventListener("click", closeSearch);
  wordSearchField.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.isComposing) return;
    event.preventDefault();
    closeSearch();
  });
  clearWordSearchButton.addEventListener("click", () => {
    wordSearchInput.value = "";
    wordSearchInput.focus({ preventScroll: true });
    syncWordSearchIndicator();
    refreshWordListResults();
  });
  wordFilterToggle.addEventListener("click", openWordListFilters);
  if (!wordListPresentation) enableWordFilterSheetDrag();
  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(() => {
      if (wordFilterBody.clientWidth !== wordFilterLabelWidth) fitWordFilterLabels();
    });
    observer.observe(wordFilterBody);
  } else {
    window.addEventListener("resize", fitWordFilterLabels);
  }
  document.querySelector("#word-list-filter-reset").addEventListener("click", () => {
    wordListFilterDraft = { bookmarks: false, stages: new Set(), parts: new Set() };
    renderWordSearchFilters();
  });
  document.querySelector("#word-list-filter-cancel").addEventListener("click", () => closeWordListDialog(wordFilterDialog));
  document.querySelector("#word-list-filter-apply").addEventListener("click", () => closeWordListDialog(wordFilterDialog, { apply: true }));
  wordBookmarkFilter.addEventListener("click", () => {
    if (!wordListFilterDraft) return;
    wordListFilterDraft.bookmarks = !wordListFilterDraft.bookmarks;
    renderWordSearchFilters();
  });
  wordSearchFilters.addEventListener("click", handleWordListFilterOption);
  wordFilterChips.addEventListener("click", removeWordListFilter);
  wordListContent.addEventListener("click", handleWordListCardClick);
  wordSearchResults.addEventListener("click", handleWordListCardClick);
  wordListSelectToggle.addEventListener("click", toggleWordListSelectionMode);
  wordListBulkBookmarkButton.addEventListener("click", () => bulkSetWordListBookmarks(true));
  wordListBulkUnbookmarkButton.addEventListener("click", () => bulkSetWordListBookmarks(false));
  wordDetailBookmarkButton.addEventListener("click", toggleWordDetailBookmark);
  for (const dialog of [wordFilterDialog, wordDetailPanel]) {
    if (dialog === wordFilterDialog && wordListPresentation) continue;
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeWordListDialog(dialog);
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeWordListDialog(dialog);
    });
  }
  for (const surface of [wordListScreen, wordListSelectionBar, wordDetailPanel]) {
    let pressing = null;
    surface.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "touch" || !event.isPrimary) return;
      pressing = event.target.closest("button:enabled:not(.feedback-button)");
      pressing?.classList.add("is-pressing");
    });
    for (const eventName of ["pointerup", "pointercancel", "lostpointercapture"]) {
      surface.addEventListener(eventName, (event) => {
        if (event.pointerType !== "touch" || !event.isPrimary) return;
        pressing?.classList.remove("is-pressing");
        pressing = null;
      });
    }
  }
}

function bindWordSearchKeyboard() {
  const viewport = window.visualViewport;
  const touch = window.matchMedia("(any-pointer: coarse)");
  const hiddenClass = "word-list-keyboard-open";
  const restoringClass = "word-list-keyboard-restoring";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let layoutWidth = window.innerWidth;
  let restingHeight = document.documentElement.clientHeight;
  let restingViewportBottom = (viewport?.height ?? window.innerHeight) + (viewport?.offsetTop ?? 0);
  let restingListHeight = 0;
  let fullListHeight = 0;
  let keyboardOpen = false;
  let openingTimer;
  let restoreTimer;
  let viewportTimer;
  let recoveryTimer;
  let previousHeight;
  let edgeTouch;
  let edgeGuardActive = false;
  const needsEdgeGuard = !CSS.supports("overscroll-behavior-y", "none");

  function startEdgeTouch(event) {
    const point = event.touches.length === 1 ? event.touches[0] : null;
    edgeTouch = point && !event.target.closest?.("input, textarea, [contenteditable], dialog[open]") ? point : null;
  }

  function guardScrollEdge(event) {
    const point = event.touches.length === 1 ? event.touches[0] : null;
    if (!edgeTouch || !point || point.identifier !== edgeTouch.identifier) {
      edgeTouch = null;
      return;
    }
    const dy = point.clientY - edgeTouch.clientY;
    const dx = point.clientX - edgeTouch.clientX;
    edgeTouch = point;
    if (Math.abs(dx) >= Math.abs(dy) || !event.cancelable) return;
    const scrollTop = getWordListScrollTop();
    const atTop = scrollTop <= 0;
    const atBottom = scrollTop >= getWordListScrollMax() - 1;
    if ((dy > 0 && atTop) || (dy < 0 && atBottom)) event.preventDefault();
  }

  function syncEdgeGuard(active) {
    if (!needsEdgeGuard || active === edgeGuardActive) return;
    edgeGuardActive = active;
    if (active) {
      appShell.addEventListener("touchstart", startEdgeTouch, { passive: true });
      appShell.addEventListener("touchmove", guardScrollEdge, { passive: false });
    } else {
      appShell.removeEventListener("touchstart", startEdgeTouch);
      appShell.removeEventListener("touchmove", guardScrollEdge);
      edgeTouch = null;
    }
  }

  function updateScrollViewport(height) {
    const scrollLocked = usesWordListKeyboardScroll();
    appShell.style.setProperty("--word-list-keyboard-top", `${Math.max(0, Math.round(viewport?.offsetTop ?? 0))}px`);
    appShell.style.setProperty("--word-list-keyboard-height", `${Math.floor(height)}px`);
    if (keyboardOpen && !scrollLocked) {
      const scrollTop = getWordListScrollTop();
      appShell.style.setProperty("--word-list-keyboard-page-top", getComputedStyle(appShell).paddingTop);
      document.body.classList.add(wordListKeyboardScrollClass);
      scrollWordListTo(scrollTop);
    }
  }

  function updatePersistentKeyboardViewport(height, growing, widthChanged) {
    const locked = usesWordListKeyboardScroll();
    if (!locked || widthChanged) {
      fullListHeight = widthChanged
        ? Math.max(height, document.documentElement.clientHeight)
        : restingListHeight || appShell.clientHeight || document.documentElement.clientHeight;
      appShell.style.setProperty("--word-list-keyboard-base-height", `${fullListHeight}px`);
    }
    const top = Math.max(0, Math.round(viewport?.offsetTop ?? 0));
    const occluded = Math.max(0, Math.ceil(fullListHeight - height - top));
    // The keyboard covers the bottom of the full-height list. Reserve room
    // to reach its last row without clipping the list to the keyboard's edge.
    document.body.classList.toggle(restoringClass, locked && growing && !reducedMotion.matches);
    appShell.style.setProperty("--word-list-keyboard-top", `${top}px`);
    appShell.style.setProperty("--word-list-keyboard-inset", `${occluded}px`);
    if (!locked) document.body.classList.add(wordListKeyboardScrollClass);
  }

  function finishViewportRecovery() {
    window.clearTimeout(recoveryTimer);
    recoveryTimer = undefined;
    document.body.classList.remove(restoringClass);
    if (!keyboardOpen && !openingTimer) document.body.classList.remove(hiddenClass);
  }

  function releaseKeyboardViewport(restorePosition) {
    if (!keyboardOpen && !openingTimer) document.body.classList.remove(hiddenClass);
    if (!usesWordListKeyboardScroll()) {
      finishViewportRecovery();
      return;
    }
    const persistent = hasPersistentWordListScroll();
    const restoreDocument = restorePosition && !persistent;
    const scrollTop = restoreDocument ? getWordListScrollTop() : 0;
    const max = restoreDocument ? getWordListScrollMax() : 0;
    const animate = restorePosition && persistent && !reducedMotion.matches;
    if (animate) document.body.classList.add(restoringClass);
    document.body.classList.remove(wordListKeyboardScrollClass);
    appShell.style.removeProperty("--word-list-keyboard-top");
    appShell.style.removeProperty("--word-list-keyboard-height");
    appShell.style.removeProperty("--word-list-keyboard-page-top");
    appShell.style.removeProperty("--word-list-keyboard-base-height");
    appShell.style.removeProperty("--word-list-keyboard-inset");
    if (restoreDocument) scrollWordListTo(max > 0 && scrollTop >= max - 2 ? getWordListScrollMax() : scrollTop);
    if (animate) recoveryTimer = window.setTimeout(finishViewportRecovery, 220);
    else finishViewportRecovery();
  }

  function canGrowScrollViewport(growth) {
    return getWordListScrollTop() + growth < getWordListScrollMax() - 1;
  }

  function syncKeyboard() {
    const active = wordListScreen.classList.contains("is-active");
    syncEdgeGuard(active);
    const focused = document.activeElement === wordSearchInput;
    const persistent = hasPersistentWordListScroll();
    const locked = usesWordListKeyboardScroll();
    const layoutHeight = document.documentElement.clientHeight;
    const widthChanged = layoutWidth !== window.innerWidth;
    if (widthChanged || (!focused && !keyboardOpen && !openingTimer)) {
      layoutWidth = window.innerWidth;
      restingHeight = layoutHeight;
    }
    const height = viewport?.height ?? window.innerHeight;
    const visibleBottom = height + (viewport?.offsetTop ?? 0);
    const heightChanged = Math.floor(height) !== previousHeight;
    const growing = previousHeight !== undefined && Math.floor(height) > previousHeight;
    previousHeight = Math.floor(height);
    if (persistent && !focused && !keyboardOpen && !locked) {
      restingListHeight = appShell.clientHeight;
      restingViewportBottom = visibleBottom;
    }
    const lostHeight = Math.max(restingHeight, layoutHeight) - height;
    // Browser chrome can change the viewport slightly. Use a smaller recovery
    // threshold once the keyboard has opened so its animation cannot flash the dock.
    keyboardOpen = active && (focused || keyboardOpen || openingTimer !== undefined) && (viewport?.scale ?? 1) < 1.05 &&
      lostHeight >= (keyboardOpen ? 68 : 110);

    window.clearTimeout(viewportTimer);
    if (persistent && (keyboardOpen || locked)) {
      if (recoveryTimer) finishViewportRecovery();
      if (!locked || heightChanged || widthChanged) updatePersistentKeyboardViewport(height, growing, widthChanged);
    } else if (keyboardOpen) {
      if (recoveryTimer) finishViewportRecovery();
      const appliedHeight = parseFloat(appShell.style.getPropertyValue("--word-list-keyboard-height"));
      const growth = height - appliedHeight;
      if (!usesWordListKeyboardScroll() || height < appliedHeight - 2) updateScrollViewport(height);
      // A growing viewport can be the keyboard retracting. Defer changing the
      // scroll range and keep it intact if the new height would clamp the position.
      else if (growth >= 8 && lostHeight >= 160 && canGrowScrollViewport(growth)) {
        viewportTimer = window.setTimeout(() => {
          if (keyboardOpen && usesWordListKeyboardScroll() && canGrowScrollViewport(growth))
            updateScrollViewport(height);
        }, 240);
      }
    }
    if (keyboardOpen || !active) {
      window.clearTimeout(openingTimer);
      openingTimer = undefined;
    }
    if (active && (keyboardOpen || openingTimer || (!viewport && touch.matches && focused))) {
      window.clearTimeout(restoreTimer);
      restoreTimer = undefined;
      document.body.classList.toggle(hiddenClass, true);
    } else if (!active) {
      window.clearTimeout(restoreTimer);
      restoreTimer = undefined;
      releaseKeyboardViewport(false);
      document.body.classList.remove(hiddenClass);
    } else if (!recoveryTimer && (!restoreTimer || heightChanged) && document.body.classList.contains(hiddenClass)) {
      window.clearTimeout(restoreTimer);
      restoreTimer = undefined;
      if (persistent && visibleBottom >= restingViewportBottom - 8) {
        releaseKeyboardViewport(true);
      } else {
        restoreTimer = window.setTimeout(() => {
          restoreTimer = undefined;
          releaseKeyboardViewport(true);
        }, persistent ? 65 : 120);
      }
    }
  }

  wordSearchInput.addEventListener("focus", () => {
    if (hasPersistentWordListScroll() && !usesWordListKeyboardScroll()) {
      restingListHeight = appShell.clientHeight;
      restingViewportBottom = Math.max(restingViewportBottom,
        (viewport?.height ?? window.innerHeight) + (viewport?.offsetTop ?? 0));
    }
    // Touch focus usually arrives before the first keyboard resize.
    if (touch.matches && !keyboardOpen) {
      window.clearTimeout(openingTimer);
      openingTimer = window.setTimeout(() => {
        openingTimer = undefined;
        syncKeyboard();
      }, 400);
    }
    syncKeyboard();
  });
  wordSearchInput.addEventListener("blur", syncKeyboard);
  appShell.addEventListener("transitionend", (event) => {
    if (recoveryTimer && event.target === appShell && event.propertyName === "padding-bottom")
      finishViewportRecovery();
  });
  viewport?.addEventListener("resize", syncKeyboard);
  window.addEventListener("resize", syncKeyboard);
  new MutationObserver(syncKeyboard).observe(wordListScreen, { attributes: true, attributeFilter: ["class"] });
}

function renderWordListScreen() {
  const deck = getSelectedDeck();
  if (!deck) return;
  wordListDeckName.textContent = deck.name;
  document.querySelector("#word-list-title").textContent = isClozeDeck(deck) ? "問題一覧" : "単語一覧";
  const fields = getDeckDisplayFields(deck);
  const edits = getDeckAnswerEdits(deck);
  wordSearchInput.placeholder = isClozeDeck(deck) ? "英文・日本語・正解で検索"
    : fields ? `${fields.term}・${fields.meaning}で検索` : "英語・日本語で検索";
  if (wordListDeckId !== deck.id || wordListDeckVersion !== deck.createdAt) {
    wordListDeckId = deck.id;
    wordListDeckVersion = deck.createdAt;
    wordListScroll = null;
    wordSearchPageLimit = 100;
    wordListSearchFields = new WeakMap();
    wordSearchInput.value = "";
    setWordListSearchOpen(false);
    wordListFilters = { bookmarks: false, stages: new Set(), parts: new Set() };
    resetWordListSelection();
    renderWordListContent(deck);
    renderWordFilterChips();
  }
  if (wordListAnswerEdits !== edits) {
    wordListAnswerEdits = edits;
    wordListSearchFields = new WeakMap();
    const words = getWordMap(deck);
    for (const card of wordListContent.querySelectorAll(".word-list-card")) {
      const word = words.get(decodeURIComponent(card.dataset.wordKey));
      if (word) syncWordCardText(card, word, deck);
    }
  }
  const bookmarks = getBookmarkSet(deck.id);
  for (const button of wordListContent.querySelectorAll(".word-list-bookmark-button")) {
    updateWordCardBookmarkButton(button, bookmarks.has(decodeURIComponent(button.dataset.bookmarkKey)));
  }
  renderWordSearchResults();
}

function leaveWordListScreen() {
  if (wordListDialogSession) closeWordListDialog(wordListDialogSession.dialog, { immediate: true });
  wordListScroll = { pageY: getWordListScrollTop() };
  window.clearTimeout(wordSearchTimer);
  wordSearchTimer = null;
  setWordListSearchOpen(false);
  resetWordListSelection();
}

function resetWordListSelection() {
  if (!wordListSelectionMode) return;
  wordListSelectionMode = false;
  wordListSelectedKeys.clear();
  updateWordListSelectionState();
}

function toggleWordListSelectionMode() {
  wordListSelectionMode = !wordListSelectionMode;
  if (wordListSelectionMode) wordSearchInput.blur();
  if (!wordListSelectionMode) wordListSelectedKeys.clear();
  updateWordListSelectionState();
}

function updateWordListSelectionState() {
  wordListScreen.classList.toggle("is-selecting", wordListSelectionMode);
  document.body.classList.toggle("word-list-selecting-active", wordListSelectionMode);
  wordListSelectToggle.classList.toggle("is-selected", wordListSelectionMode);
  wordListSelectToggle.setAttribute("aria-pressed", String(wordListSelectionMode));
  wordListSelectToggle.textContent = wordListSelectionMode ? "完了" : "選択";
  wordListPresentation?.selectionTo(wordListSelectionMode);
  appBottomNav.inert = wordListSelectionMode;
  wordListSelectionBar.inert = !wordListSelectionMode;
  wordListScreen.querySelectorAll(".word-list-card").forEach(syncWordListCardSelection);
  updateWordListSelectionCount();
}

function updateWordListSelectionCount() {
  const count = wordListSelectedKeys.size;
  wordListSelectionCount.textContent = `${count}件選択中`;
  wordListBulkBookmarkButton.disabled = count === 0;
  wordListBulkUnbookmarkButton.disabled = count === 0;
  syncBottomBar?.();
}

function syncWordListCardSelection(card) {
  const selected = wordListSelectedKeys.has(decodeURIComponent(card.dataset.wordKey));
  card.classList.toggle("is-selected", selected);
  const button = card.querySelector(".word-list-card-body");
  if (wordListSelectionMode) button.setAttribute("aria-pressed", String(selected));
  else button.removeAttribute("aria-pressed");
}

function toggleWordListCardSelection(key) {
  if (wordListSelectedKeys.has(key)) {
    wordListSelectedKeys.delete(key);
  } else {
    wordListSelectedKeys.add(key);
  }
  wordListScreen.querySelectorAll(`[data-word-key="${encodeURIComponent(key)}"]`).forEach(syncWordListCardSelection);
  updateWordListSelectionCount();
}

function bulkSetWordListBookmarks(shouldBookmark) {
  const deck = getSelectedDeck();
  if (!deck || wordListSelectedKeys.size === 0) return;
  const selectedKeys = new Set(wordListSelectedKeys);
  const bookmarks = getBookmarkSet(deck.id);
  let changed = 0;
  selectedKeys.forEach((key) => {
    if (shouldBookmark) {
      if (!bookmarks.has(key)) changed += 1;
      bookmarks.add(key);
    } else {
      if (bookmarks.has(key)) changed += 1;
      bookmarks.delete(key);
    }
  });
  setBookmarkSet(deck.id, bookmarks);
  selectedKeys.forEach((key) => updateWordListBookmarkButtons(key, bookmarks.has(key)));
  if (wordListFilters.bookmarks) renderWordSearchResults();
  renderBookmarkPanel(deck);
  const itemName = isClozeDeck(deck) ? "問題" : "単語";
  showToast(shouldBookmark
    ? `${changed}${itemName}をしおりに追加しました。`
    : `${changed}${itemName}のしおりを解除しました。`);
}

function renderWordListContent(deck) {
  wordListGroups = getGroupedWordsByRange(deck.words);
  unobserveWordCardPages(wordListContent);
  wordListContent.replaceChildren();
  if (!wordListGroups.length) {
    wordListContent.innerHTML = '<div class="empty-state">表示できる項目がありません。</div>';
    return;
  }

  const sections = document.createDocumentFragment();
  for (const stage of wordListGroups) {
    const section = document.createElement("section");
    section.className = "word-browse-stage";
    const title = document.createElement("h2");
    title.textContent = stage.parent;
    section.appendChild(title);
    const partList = document.createElement("div");
    partList.className = "word-part-list";
    for (const part of stage.children) {
      const details = document.createElement("article");
      details.className = "word-part";
      details.innerHTML = `
        <button class="word-part-summary" type="button" aria-expanded="false">
          <span>${escapeHtml(part.childLabel)}</span>
          <strong>${part.words.length}${getDeckUnit(deck)}</strong>
        </button>
        <div class="word-part-content" hidden><div class="word-card-grid"></div></div>
      `;
      prepareWordAccordion(details, part.words, deck);
      partList.appendChild(details);
    }
    section.appendChild(partList);
    sections.appendChild(section);
  }
  wordListContent.appendChild(sections);
}

function getGroupedWordsByRange(words) {
  const stages = new Map();
  const rangeByLesson = new Map();
  for (const word of words) {
    if (!rangeByLesson.has(word.lesson)) rangeByLesson.set(word.lesson, getWordListRange(word.lesson));
    const { parent, child } = rangeByLesson.get(word.lesson);
    if (!stages.has(parent)) stages.set(parent, new Map());
    const parts = stages.get(parent);
    if (!parts.has(child)) parts.set(child, []);
    parts.get(child).push(word);
  }

  return [...stages.entries()]
    .sort(([a], [b]) => wordListStageOrder.compare(a, b))
    .map(([parent, parts]) => {
      const children = [...parts.entries()]
        .sort(([a], [b]) => getPartOrderIndex(a) - getPartOrderIndex(b) || wordListStageOrder.compare(a, b))
        .map(([childLabel, entries]) => ({
          childLabel,
          words: entries.sort((a, b) => wordListItemOrder.compare(a.english, b.english)),
        }));
      return { parent, children };
    });
}

function getWordListRange(lesson) {
  return splitGroupLabel(isLessonNumber(lesson) ? `Lesson ${lesson}` : lesson);
}

function renderWordSearchResults() {
  const deck = getSelectedDeck();
  if (!deck) return;
  const query = wordSearchInput.value.trim();
  wordSearchRenderedQuery = query;
  const normalized = normalizeSearchText(query);
  const { bookmarks: bookmarksOnly, stages, parts } = wordListFilters;
  const categoryFiltered = stages.size > 0 || parts.size > 0;
  const isFiltered = Boolean(query || bookmarksOnly || categoryFiltered);
  wordListContent.classList.toggle("is-hidden", isFiltered);
  wordSearchResults.classList.toggle("is-hidden", !isFiltered);
  unobserveWordCardPages(wordSearchResults);
  wordSearchResults.replaceChildren();
  wordListSearchSummary.textContent = query;
  wordListSearchSummary.hidden = !query;
  if (!isFiltered) {
    renderWordListCount(deck.words.length);
    return;
  }

  const bookmarks = getBookmarkSet(deck.id);
  const rangeByLesson = new Map();
  const matches = [];
  const isCloze = isClozeDeck(deck);
  for (const word of deck.words) {
    if (bookmarksOnly && !bookmarks.has(getWordKey(word))) continue;
    if (categoryFiltered) {
      if (!rangeByLesson.has(word.lesson)) rangeByLesson.set(word.lesson, getWordListRange(word.lesson));
      const { parent, child } = rangeByLesson.get(word.lesson);
      if ((stages.size && !stages.has(parent)) || (parts.size && !parts.has(child))) continue;
    }
    const score = normalized ? getItemSearchScore(word, normalized, isCloze) : 0;
    if (Number.isFinite(score)) matches.push({ word, score });
  }
  matches.sort((a, b) => a.score - b.score
    || wordListStageOrder.compare(a.word.lesson, b.word.lesson)
    || wordListItemOrder.compare(a.word.english, b.word.english));

  renderWordListCount(matches.length);
  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "条件に合う" + (isClozeDeck(deck) ? "問題" : "単語") + "がありません。";
    wordSearchResults.appendChild(empty);
    return;
  }

  const grid = document.createElement("div");
  grid.className = "word-card-grid word-card-grid-search";
  wordSearchResults.appendChild(grid);
  addWordCardPages(grid, matches.map(({ word }) => word), deck, 100, true);
}

function renderWordListCount(count) {
  const label = `${count}件`;
  if (wordListVisibleCount.textContent !== label) wordListVisibleCount.textContent = label;
}

function unobserveWordCardPages(container) {
  for (const card of wordPageLoaders.keys()) {
    if (container.contains(card)) {
      wordPageObserver.unobserve(card);
      wordPageLoaders.delete(card);
    }
  }
}

function observeWordCardPage(card, load) {
  wordPageObserver ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const appendNext = wordPageLoaders.get(entry.target);
      wordPageObserver.unobserve(entry.target);
      wordPageLoaders.delete(entry.target);
      if (entry.target.isConnected) appendNext?.();
    }
  }, {
    root: document.body.classList.contains("word-list-scrollport") ? appShell : null,
    rootMargin: "0px 0px 400px",
  });
  wordPageLoaders.set(card, load);
  wordPageObserver.observe(card);
}

function addWordCardPages(grid, words, deck, pageSize, isSearch = false) {
  let next = 0;
  const appendPage = (size) => {
    const bookmarks = getBookmarkSet(deck.id);
    const fragment = document.createDocumentFragment();
    const limit = Math.min(next + size, words.length);
    for (; next < limit; next += 1) {
      fragment.appendChild(createWordCard(words[next], deck, bookmarks, isSearch));
    }
    grid.appendChild(fragment);
    if (isSearch) wordSearchPageLimit = Math.max(pageSize, next);
    if (next < words.length) observeWordCardPage(grid.lastElementChild, () => appendPage(pageSize));
  };

  appendPage(window.IntersectionObserver ? (isSearch ? wordSearchPageLimit : pageSize) : words.length);
}

function setWordListSearchOpen(open) {
  if (!open && wordSearchField.contains(document.activeElement)) document.activeElement.blur();
  wordSearchField.inert = !open;
  wordSearchToggle.inert = open;
  wordListScreen.classList.toggle("is-search-open", open);
  wordSearchToggle.setAttribute("aria-expanded", String(open));
  syncWordSearchIndicator();
  wordListPresentation?.searchTo(open);
}

function syncWordSearchIndicator() {
  const hasQuery = wordSearchInput.value.length > 0;
  clearWordSearchButton.hidden = !hasQuery;
  wordSearchToggle.classList.toggle("has-query", hasQuery);
  wordSearchToggle.setAttribute("aria-label", hasQuery ? "検索を開く（入力あり）" : "検索を開く");
}

function scheduleWordSearchResults() {
  window.clearTimeout(wordSearchTimer);
  wordSearchTimer = window.setTimeout(() => {
    wordSearchTimer = null;
    syncWordSearchIndicator();
    if (wordSearchInput.value.trim() !== wordSearchRenderedQuery) refreshWordListResults();
  }, 90);
}

function refreshWordListResults() {
  window.clearTimeout(wordSearchTimer);
  wordSearchTimer = null;
  wordSearchPageLimit = 100;
  renderWordSearchResults();
  if (wordListScreen.classList.contains("is-active")) scrollWordListTo(0);
}

function openWordListFilters() {
  if (wordListPresentation?.sheet.closing) {
    wordListPresentation.sheet.open();
    return;
  }
  if (wordListDialogSession) return;
  wordSearchInput.blur();
  if (wordSearchTimer !== null) refreshWordListResults();
  wordListFilterDraft = {
    bookmarks: wordListFilters.bookmarks,
    stages: new Set(wordListFilters.stages),
    parts: new Set(wordListFilters.parts),
  };
  renderWordSearchFilters();
  openWordListDialog(wordFilterDialog, wordFilterToggle, (apply) => {
    wordFilterSurface.style.removeProperty("height");
    wordFilterBody.style.removeProperty("--word-filter-scroll-space");
    const draft = wordListFilterDraft;
    wordListFilterDraft = null;
    if (!apply) return;
    const changed = draft.bookmarks !== wordListFilters.bookmarks
      || draft.stages.size !== wordListFilters.stages.size
      || draft.parts.size !== wordListFilters.parts.size
      || [...draft.stages].some(stage => !wordListFilters.stages.has(stage))
      || [...draft.parts].some(part => !wordListFilters.parts.has(part));
    if (!changed) return;
    wordListFilters = draft;
    renderWordFilterChips();
    refreshWordListResults();
  });
  if (!wordListPresentation) wordFilterSurface.style.height = `${wordFilterSurface.offsetHeight}px`;
  fitWordFilterLabels();
}

function enableWordFilterSheetDrag() {
  wordFilterDragArea.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return;
    if (!event.isPrimary || event.button !== 0 || wordFilterDrag || !wordFilterDialog.classList.contains("is-open")) return;
    const transform = getComputedStyle(wordFilterSurface).transform;
    const initialOffset = transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
    const height = wordFilterSurface.offsetHeight;
    wordFilterDragArea.setPointerCapture(event.pointerId);
    wordFilterDrag = { pointerId: event.pointerId, startY: event.clientY, initialOffset, height };
    updateWordFilterSheetOffset(initialOffset, height);
    wordFilterDialog.classList.add("is-dragging");
  });
  wordFilterDragArea.addEventListener("pointermove", (event) => {
    if (wordFilterDrag?.pointerId !== event.pointerId) return;
    const { startY, initialOffset, height } = wordFilterDrag;
    updateWordFilterSheetOffset(Math.max(0, initialOffset + event.clientY - startY), height);
  });
  wordFilterDragArea.addEventListener("pointerup", (event) => {
    if (wordFilterDrag?.pointerId !== event.pointerId) return;
    const distance = event.clientY - wordFilterDrag.startY;
    const threshold = Math.min(110, Math.max(64, wordFilterDrag.height * .22));
    if (distance >= threshold) closeWordListDialog(wordFilterDialog);
    else clearWordFilterSheetDrag();
  });
  for (const type of ["pointercancel", "lostpointercapture"]) {
    wordFilterDragArea.addEventListener(type, (event) => {
      if (wordFilterDrag?.pointerId === event.pointerId) clearWordFilterSheetDrag();
    });
  }
}

function updateWordFilterSheetOffset(offset, height) {
  wordFilterDialog.style.setProperty("--word-filter-drag-offset", `${offset}px`);
  wordFilterDialog.style.setProperty("--word-filter-drag-shade", String(Math.max(0, 1 - offset / height)));
}

function clearWordFilterSheetDrag() {
  const drag = wordFilterDrag;
  if (!drag) return;
  wordFilterDrag = null;
  wordFilterDialog.classList.remove("is-dragging");
  wordFilterDialog.style.removeProperty("--word-filter-drag-offset");
  wordFilterDialog.style.removeProperty("--word-filter-drag-shade");
  if (wordFilterDragArea.hasPointerCapture(drag.pointerId)) wordFilterDragArea.releasePointerCapture(drag.pointerId);
}

function renderWordSearchFilters() {
  if (!wordListFilterDraft) return;
  const { bookmarks, stages, parts } = wordListFilterDraft;
  const scrollTop = wordFilterBody.scrollTop;
  wordFilterBody.style.removeProperty("--word-filter-scroll-space");
  wordBookmarkFilter.setAttribute("aria-pressed", String(bookmarks));
  const stagesChanged = renderWordFilterGroup("stages", "大分類", wordListGroups.map(group => group.parent), stages);
  const partsChanged = renderWordFilterGroup("parts", "小分類", getWordFilterPartOptions(stages), parts);
  if (stagesChanged || partsChanged) fitWordFilterLabels();
  if (scrollTop > 0) {
    // Keep the tapped row in place if the new options shorten the scroll area.
    const spaceNeeded = scrollTop + wordFilterBody.clientHeight - wordFilterBody.scrollHeight;
    if (spaceNeeded > 0) wordFilterBody.style.setProperty("--word-filter-scroll-space", `${Math.ceil(spaceNeeded)}px`);
    wordFilterBody.scrollTop = scrollTop;
  }
}

function renderWordFilterGroup(type, label, values, selected) {
  let group = wordSearchFilters.querySelector('[data-word-filter-group="' + type + '"]');
  if (!group) {
    group = document.createElement("section");
    group.className = "word-list-filter-group";
    group.dataset.wordFilterGroup = type;
    const heading = document.createElement("h3");
    heading.textContent = label;
    const options = document.createElement("div");
    options.className = "word-list-filter-options";
    group.append(heading, options);
    wordSearchFilters.appendChild(group);
  }
  const options = group.lastElementChild;
  const buttons = Array.from(options.children);
  const changed = buttons.length !== values.length + 1
    || values.some((value, index) => buttons[index + 1]?.dataset.value !== value);
  if (changed) {
    const fragment = document.createDocumentFragment();
    for (const value of [undefined, ...values]) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "word-list-filter-option";
      if (value !== undefined) button.dataset.value = value;
      const optionLabel = document.createElement("span");
      optionLabel.className = "word-list-filter-label";
      optionLabel.textContent = value ?? "すべて";
      button.appendChild(optionLabel);
      fragment.appendChild(button);
    }
    options.replaceChildren(fragment);
  }
  for (const button of options.children) {
    const active = button.dataset.value === undefined ? selected.size === 0 : selected.has(button.dataset.value);
    if (button.getAttribute("aria-pressed") !== String(active)) button.setAttribute("aria-pressed", String(active));
  }
  return changed;
}

function fitWordFilterLabels() {
  if (!wordFilterDialog.open) return;
  wordFilterLabelWidth = wordFilterBody.clientWidth;
  const labels = Array.from(wordFilterBody.querySelectorAll(".word-list-filter-label"));
  for (const label of labels) label.style.removeProperty("font-size");
  const defaultSize = Number.parseFloat(getComputedStyle(wordBookmarkFilter).fontSize);
  const minimumSize = defaultSize * .8;
  // Measure all labels before updating any sizes to avoid repeated layout work.
  const sizes = labels.map((label) => {
    const { clientWidth, scrollWidth } = label;
    if (scrollWidth <= clientWidth) return defaultSize;
    return Math.floor(defaultSize * (clientWidth - 1) / scrollWidth * 10) / 10;
  });
  labels.forEach((label, index) => {
    const size = sizes[index];
    if (size < defaultSize) label.style.fontSize = `${Math.max(minimumSize, size)}px`;
    if (size < minimumSize) label.parentElement.title = label.textContent;
    else label.parentElement.removeAttribute("title");
  });
}

function handleWordListFilterOption(event) {
  const button = event.target.closest(".word-list-filter-option");
  if (!button || !wordListFilterDraft) return;
  const type = button.closest("[data-word-filter-group]").dataset.wordFilterGroup;
  const { value } = button.dataset;
  const target = wordListFilterDraft[type];
  if (value === undefined) target.clear();
  else if (target.has(value)) target.delete(value);
  else target.add(value);

  const optionsCount = type === "stages" ? wordListGroups.length : getWordFilterPartOptions(wordListFilterDraft.stages).length;
  if (target.size === optionsCount) target.clear();
  if (type === "stages") reconcileWordFilterParts(wordListFilterDraft);
  renderWordSearchFilters();
}

function renderWordFilterChips() {
  const { bookmarks, stages, parts } = wordListFilters;
  const filters = [];
  if (bookmarks) filters.push({ type: "bookmarks", value: "しおりのみ" });
  for (const value of stages) filters.push({ type: "stages", value });
  for (const value of parts) filters.push({ type: "parts", value });
  const fragment = document.createDocumentFragment();
  for (const { type, value } of filters) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "word-list-filter-chip";
    chip.dataset.filterType = type;
    chip.dataset.value = value;
    const label = type === "stages" ? "大分類 " + value : type === "parts" ? "小分類 " + value : value;
    chip.textContent = label + " ×";
    chip.setAttribute("aria-label", label + "を解除");
    fragment.appendChild(chip);
  }
  wordFilterChips.replaceChildren(fragment);
  wordFilterChips.hidden = filters.length === 0;
  wordFilterToggle.classList.toggle("has-filters", filters.length > 0);
  wordFilterToggle.setAttribute("aria-label", filters.length ? "絞り込み（" + filters.length + "件適用中）" : "絞り込み");
}

function removeWordListFilter(event) {
  const chip = event.target.closest(".word-list-filter-chip");
  if (!chip) return;
  const { filterType, value } = chip.dataset;
  if (filterType === "bookmarks") wordListFilters.bookmarks = false;
  else wordListFilters[filterType].delete(value);
  if (filterType === "stages") reconcileWordFilterParts(wordListFilters);
  renderWordFilterChips();
  refreshWordListResults();
  wordFilterToggle.focus({ preventScroll: true });
}

function getWordFilterPartOptions(stages) {
  const options = new Set();
  for (const group of wordListGroups) {
    if (stages.size && !stages.has(group.parent)) continue;
    for (const part of group.children) options.add(part.childLabel);
  }
  return [...options].sort((a, b) => getPartOrderIndex(a) - getPartOrderIndex(b) || wordListStageOrder.compare(a, b));
}

function reconcileWordFilterParts(filters) {
  const available = new Set(getWordFilterPartOptions(filters.stages));
  for (const part of filters.parts) {
    if (!available.has(part)) filters.parts.delete(part);
  }
}

function getItemSearchScore(word, query, isCloze) {
  let fields = wordListSearchFields.get(word);
  if (!fields) {
    const edits = getDeckAnswerEdits(getSelectedDeck());
    const values = isCloze
      ? [word.english, ...getJapaneseMeanings(word), ...getEntryAnswerGroups(word, "answer", edits).flat()]
      : ["term", "meaning"].flatMap((side) => getEntryAnswerGroups(word, side, edits).flat());
    fields = values.map(normalizeSearchText);
    wordListSearchFields.set(word, fields);
  }
  let best = Infinity;
  for (const text of fields) {
    if (text === query) return 0;
    if (text.startsWith(query)) best = Math.min(best, 1);
    else if (text.includes(query)) best = Math.min(best, 2);
  }
  return best;
}

function prepareWordAccordion(details, words, deck) {
  const summary = details.querySelector(".word-part-summary");
  const content = details.querySelector(".word-part-content");
  const grid = details.querySelector(".word-card-grid");
  summary.addEventListener("click", () => {
    const open = !details.classList.contains("is-open");
    let collapsedScrollY;
    if (!open) {
      const viewportTop = getWordListScrollContainer() === appShell ? appShell.getBoundingClientRect().top : 0;
      const pinnedTop = Number.parseFloat(getComputedStyle(summary).top) + viewportTop;
      const naturalTop = details.getBoundingClientRect().top + details.clientTop;
      if (naturalTop < pinnedTop - 1) {
        collapsedScrollY = Math.max(0, getWordListScrollTop() + naturalTop - pinnedTop);
      }
    }
    if (open && grid.childElementCount === 0) {
      addWordCardPages(grid, words, deck, 50);
    }
    details.classList.toggle("is-open", open);
    summary.setAttribute("aria-expanded", String(open));
    content.hidden = !open;
    if (collapsedScrollY !== undefined) scrollWordListTo(collapsedScrollY);
  });
}

function createWordCard(word, deck, bookmarks, showRange = false) {
  const card = document.createElement("article");
  const key = getWordKey(word);
  card.className = "word-list-card";
  card.dataset.wordKey = encodeURIComponent(key);
  const rangeLabel = showRange ? `<span class="word-list-range">${escapeHtml(formatRangeSummaryLabel(word.lesson))}</span>` : "";
  const answerLine = isClozeDeck(deck)
    ? `<span class="word-list-answer">正解 ${escapeHtml(getEntryAnswerGroups(word, "answer", getDeckAnswerEdits(deck))[0][0])}</span>` : "";
  card.innerHTML = `
    <button class="word-list-card-body" type="button">
      ${rangeLabel}
      <strong class="word-list-term">${escapeHtml(getItemMainLabel(word, deck))}</strong>
      <span class="word-list-meaning">${escapeHtml(getItemSubLabel(word, deck))}</span>
      ${answerLine}
      <span class="word-list-card-check" aria-hidden="true"></span>
    </button>
    <button class="secondary-button small word-list-bookmark-button" type="button" aria-label="しおり" data-action="toggle-list-bookmark" data-bookmark-key="${encodeURIComponent(key)}"></button>
  `;
  updateWordCardBookmarkButton(card.querySelector(".word-list-bookmark-button"), bookmarks.has(key));
  if (wordListSelectionMode) syncWordListCardSelection(card);
  return card;
}

function syncWordCardText(card, word, deck) {
  card.querySelector(".word-list-term").textContent = getItemMainLabel(word, deck);
  card.querySelector(".word-list-meaning").textContent = getItemSubLabel(word, deck);
  const answer = card.querySelector(".word-list-answer");
  if (answer) answer.textContent = `正解 ${getEntryAnswerGroups(word, "answer", getDeckAnswerEdits(deck))[0][0]}`;
}

function handleWordListCardClick(event) {
  const card = event.target.closest(".word-list-card");
  if (!card || event.target.closest(".word-list-bookmark-button")) return;
  const body = event.target.closest(".word-list-card-body");
  const key = decodeURIComponent(card.dataset.wordKey);
  if (wordListSelectionMode) toggleWordListCardSelection(key);
  else if (body) openWordDetail(key, body);
}

function updateWordCardBookmarkButton(button, bookmarked) {
  const pressed = String(bookmarked);
  if (button.getAttribute("aria-pressed") === pressed) return;
  button.classList.toggle("is-bookmarked", bookmarked);
  button.setAttribute("aria-pressed", pressed);
  button.title = bookmarked ? "しおりを外す" : "しおりに追加";
  button.textContent = bookmarked ? "★" : "☆";
}

function openWordListDialog(dialog, opener, onClose) {
  if (wordListDialogSession) return;
  const scrollY = getWordListScrollTop();
  if (appBottomNav.classList.contains("is-dragging")) resetAppNavInteraction();
  const session = { dialog, opener, onClose, scrollY, openFrame: 0 };
  wordListDialogSession = session;
  if (dialog === wordFilterDialog && wordListPresentation) {
    wordListPresentation.sheet.open(opener, (apply) => {
      wordListDialogSession = null;
      syncToastContainer();
      session.onClose?.(apply);
    });
    if (toast.classList.contains("is-visible")) syncToastContainer();
    return;
  }
  dialog.showModal();
  if (toast.classList.contains("is-visible")) syncToastContainer();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    dialog.classList.add("is-open");
    return;
  }
  session.openFrame = requestAnimationFrame(() => {
    session.openFrame = requestAnimationFrame(() => dialog.classList.add("is-open"));
  });
}

function closeWordListDialog(dialog, { apply = false, immediate = false } = {}) {
  const session = wordListDialogSession;
  if (session?.dialog !== dialog) return;
  if (dialog === wordFilterDialog && wordListPresentation) {
    wordListPresentation.sheet.dismiss(apply, immediate);
    return;
  }
  if (session.finish) {
    if (immediate) session.finish(false, false);
    return;
  }
  const panel = dialog.querySelector(".word-list-modal-panel");
  cancelAnimationFrame(session.openFrame);
  const animate = dialog.classList.contains("is-open") && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const closingProperty = dialog === wordFilterDialog ? "transform" : "opacity";
  let timeout;
  const onTransitionEnd = (event) => {
    if (event.target === panel && event.propertyName === closingProperty) session.finish();
  };
  session.finish = (applyChanges = apply, restoreFocus = !immediate) => {
    window.clearTimeout(timeout);
    panel.removeEventListener("transitionend", onTransitionEnd);
    dialog.close();
    syncToastContainer();
    if (dialog === wordFilterDialog) clearWordFilterSheetDrag();
    dialog.classList.remove("is-open", "is-closing");
    wordListDialogSession = null;
    if (getWordListScrollTop() !== session.scrollY) scrollWordListTo(session.scrollY);
    session.onClose?.(applyChanges);
    if (restoreFocus) {
      const target = session.opener?.isConnected ? session.opener : wordSearchToggle;
      target.focus({ preventScroll: true });
    }
  };
  if (immediate || !animate) {
    session.finish();
    return;
  }
  panel.addEventListener("transitionend", onTransitionEnd);
  dialog.classList.add("is-closing");
  dialog.classList.remove("is-open");
  if (dialog === wordFilterDialog) clearWordFilterSheetDrag();
  timeout = window.setTimeout(session.finish, 360);
}

function openWordDetail(key, opener) {
  const deck = getSelectedDeck();
  if (!deck || wordListDialogSession) return;
  const word = deck.words.find((item) => getWordKey(item) === key);
  if (!word) return;
  closeWordAnswerEditor(false);
  renderWordDetail(deck, word);
  openWordListDialog(wordDetailPanel, opener, () => {
    closeWordAnswerEditor(false);
    wordDetailBookmarkButton.dataset.bookmarkKey = "";
  });
}

function closeWordDetailPanel() {
  closeWordListDialog(wordDetailPanel);
}

function renderWordDetail(deck, word) {
  const isCloze = isClozeDeck(deck);
  const fields = getDeckDisplayFields(deck);
  const edits = getDeckAnswerEdits(deck);
  const key = getWordKey(word);
  wordDetailDeckName.textContent = deck.name;
  wordDetailRange.textContent = formatRangeSummaryLabel(word.lesson);
  wordDetailMainLabel.textContent = isCloze ? "英文" : fields?.term || "英単語";
  wordDetailMain.textContent = getItemMainLabel(word, deck);
  wordDetailSubLabel.textContent = isCloze ? "日本語訳" : fields?.meaning || "日本語";
  wordDetailSub.textContent = getItemSubLabel(word, deck);
  wordDetailAnswerBlock.classList.toggle("is-hidden", !isCloze);
  wordDetailAnswer.textContent = isCloze ? getEntryAnswerGroups(word, "answer", edits).map((group) => group[0]).join(" / ") : "";
  wordDetailExplanation.textContent = word.explanation || "";
  wordDetailExplanation.hidden = !wordDetailExplanation.textContent;
  const variants = (isCloze ? ["answer"] : ["term", "meaning"])
    .flatMap((side) => getEntryAnswerGroups(word, side, edits))
    .filter((group) => group.length > 1)
    .map(([main, ...alternatives]) => `${main}（${alternatives.join(" / ")}）`);
  const variantNote = document.querySelector("#word-detail-variants");
  variantNote.textContent = variants.length ? `表記違い　${variants.join("、")}` : "";
  variantNote.hidden = !variants.length;
  document.querySelector("#word-detail-title").textContent = isCloze ? "問題詳細" : "単語詳細";
  wordDetailBookmarkButton.dataset.bookmarkKey = encodeURIComponent(key);
  updateWordDetailBookmarkButton(isBookmarked(word, deck.id));
}

function toggleWordDetailBookmark() {
  const key = wordDetailBookmarkButton.dataset.bookmarkKey;
  if (!key) return;
  toggleWordListBookmarkByKey(decodeURIComponent(key));
  const deck = getSelectedDeck();
  if (!deck) return;
  const word = deck.words.find((item) => getWordKey(item) === decodeURIComponent(key));
  if (!word) return;
  updateWordDetailBookmarkButton(isBookmarked(word, deck.id));
}

function updateWordDetailBookmarkButton(bookmarked) {
  wordDetailBookmarkButton.classList.toggle("is-bookmarked", bookmarked);
  wordDetailBookmarkButton.textContent = bookmarked ? "しおり解除" : "しおりに追加";
}

function getItemMainLabel(word, deck = getSelectedDeck()) {
  if (!deck || isClozeDeck(deck)) return word.english;
  return getEntryAnswerGroups(word, "term", getDeckAnswerEdits(deck)).map((group) => group[0]).join(" / ");
}

function getItemSubLabel(word, deck = getSelectedDeck()) {
  if (!deck || isClozeDeck(deck)) return formatJapanese(word);
  return getEntryAnswerGroups(word, "meaning", getDeckAnswerEdits(deck)).map((group) => group[0]).join(" / ");
}

function openWordAnswerEditor() {
  if (!wordAnswerEditor.hidden) {
    closeWordAnswerEditor();
    return;
  }
  const deck = getSelectedDeck();
  const key = decodeURIComponent(wordDetailBookmarkButton.dataset.bookmarkKey);
  const word = deck?.words.find((item) => item.entryId === key);
  if (!word) return;
  const edits = getDeckAnswerEdits(deck);
  const fields = isClozeDeck(deck) ? [["answer", "正解"]]
    : [["term", wordDetailMainLabel.textContent], ["meaning", wordDetailSubLabel.textContent]];
  wordAnswerEditor.dataset.deckId = deck.id;
  wordAnswerEditor.dataset.entryId = key;
  wordAnswerEditorFields.replaceChildren(...fields.map(([side, title]) => {
    const section = document.createElement("section");
    section.dataset.answerSide = side;
    const heading = document.createElement("h3");
    heading.textContent = title;
    const add = createWordAnswerEditorButton("別の正解を追加", () => {
      const group = createWordAnswerGroup([""]);
      add.before(group);
      group.querySelector("textarea").focus();
    });
    section.append(heading, ...getEntryAnswerGroups(word, side, edits).map(createWordAnswerGroup), add);
    return section;
  }));
  wordAnswerEditor.hidden = false;
  wordAnswerEditButton.setAttribute("aria-expanded", "true");
}

function createWordAnswerEditorButton(text, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "secondary-button small";
  button.textContent = text;
  button.addEventListener("click", action);
  return button;
}

function createWordAnswerGroup(values) {
  const group = document.createElement("fieldset");
  const legend = document.createElement("legend");
  legend.textContent = "正解";
  function createEntry(value, main) {
    const entry = document.createElement("div");
    entry.className = "word-answer-entry";
    const row = document.createElement("label");
    row.textContent = main ? "表示する答え" : "表記違い";
    const input = document.createElement("textarea");
    input.rows = 1;
    input.required = main;
    input.value = value;
    row.append(input);
    entry.append(row);
    if (!main) entry.append(createWordAnswerEditorButton("表記を削除", () => entry.remove()));
    return entry;
  }
  const add = createWordAnswerEditorButton("この正解の表記違いを追加", () => {
    const row = createEntry("", false);
    add.before(row);
    row.querySelector("textarea").focus();
  });
  const remove = createWordAnswerEditorButton("この正解を削除", () => group.remove());
  group.append(legend, ...values.map((value, i) => createEntry(value, i === 0)), add, remove);
  return group;
}

function closeWordAnswerEditor(restoreFocus = true) {
  const wasOpen = !wordAnswerEditor.hidden;
  wordAnswerEditor.hidden = true;
  wordAnswerEditButton.setAttribute("aria-expanded", "false");
  wordAnswerEditorFields.replaceChildren();
  if (wasOpen && restoreFocus) wordAnswerEditButton.focus({ preventScroll: true });
}

function saveWordAnswerEditor(event) {
  event.preventDefault();
  const deck = getSelectedDeck();
  const key = wordAnswerEditor.dataset.entryId;
  const word = deck?.id === wordAnswerEditor.dataset.deckId
    && deck.words.find((item) => item.entryId === key);
  if (!word) return;
  const edits = { ...getDeckAnswerEdits(deck) };
  const updated = {};
  for (const section of wordAnswerEditorFields.querySelectorAll("[data-answer-side]")) {
    const side = section.dataset.answerSide;
    const groups = [...section.querySelectorAll("fieldset")].map((group) =>
      [...new Set([...group.querySelectorAll("textarea")].map((input) => input.value.trim()).filter(Boolean))]);
    if (!groups.length || groups.some((group) => !group.length)) {
      showToast("各項目に答えを1つ以上入力してください。", "error");
      return;
    }
    if (JSON.stringify(groups) !== JSON.stringify(getSourceAnswerGroups(word, side))) updated[side] = groups;
  }
  if (Object.keys(updated).length) edits[key] = updated;
  else delete edits[key];
  if (!saveState({ ...state, answerEdits: { ...state.answerEdits, [deck.id]: edits } })) {
    showToast("正解の編集を保存できませんでした。", "error");
    return;
  }
  wordListSearchFields = new WeakMap();
  const current = getSelectedDeck();
  wordListAnswerEdits = getDeckAnswerEdits(current);
  renderWordDetail(current, word);
  for (const card of wordListContent.querySelectorAll(`[data-word-key="${encodeURIComponent(key)}"]`)) {
    syncWordCardText(card, word, current);
  }
  renderWordSearchResults();
  closeWordAnswerEditor();
  showToast("正解・表記を保存しました。");
}

function toggleWordListBookmarkByKey(key) {
  const deck = getSelectedDeck();
  if (!deck) return;
  const word = deck.words.find((item) => getWordKey(item) === key);
  if (!word) return;
  const bookmarks = getBookmarkSet(deck.id);
  const willRemove = bookmarks.has(key);
  if (willRemove) {
    bookmarks.delete(key);
  } else {
    bookmarks.add(key);
  }
  setBookmarkSet(deck.id, bookmarks);
  renderBookmarkPanel(deck);
  updateWordListBookmarkButtons(key, !willRemove);
  if (wordListFilters.bookmarks) {
    const previousFocus = document.activeElement;
    renderWordSearchResults();
    if (!previousFocus.isConnected) wordFilterToggle.focus({ preventScroll: true });
  }
  showToast(willRemove ? "しおりを外しました。" : "しおりを付けました。");
}

function toggleReviewSummaryBookmarkByKey(key) {
  const deck = getSelectedDeck();
  if (!deck) return;
  const word = deck.words.find((item) => getWordKey(item) === key);
  if (!word) return;
  const bookmarks = getBookmarkSet(deck.id);
  const willRemove = bookmarks.has(key);
  if (willRemove) {
    bookmarks.delete(key);
  } else {
    bookmarks.add(key);
  }
  setBookmarkSet(deck.id, bookmarks);
  syncReviewListSnapshotBookmark(deck.id, key, !willRemove);
  renderBookmarkPanel(deck);
  renderDataManagementState(deck);
  updateStartState(deck);
  if (screens.learningRecord.classList.contains("is-active")) renderWeaknessSummary(deck);
  if (session?.current) renderBookmarkButton();
  showToast(willRemove ? "しおりを外しました。" : "しおりを付けました。");
}

function syncReviewListSnapshotBookmark(deckId, key, isBookmarkedNow) {
  if (!reviewListSnapshot || reviewListSnapshot.deckId !== deckId) return;
  const keys = new Set(reviewListSnapshot.keys || []);
  if (isBookmarkedNow) {
    keys.add(key);
  } else {
    keys.delete(key);
  }
  reviewListSnapshot = {
    ...reviewListSnapshot,
    keys: [...keys],
  };
}

function updateWordListBookmarkButtons(key, isBookmarkedNow) {
  const encoded = encodeURIComponent(key);
  wordListScreen.querySelectorAll(`.word-list-bookmark-button[data-bookmark-key="${encoded}"]`)
    .forEach((button) => updateWordCardBookmarkButton(button, isBookmarkedNow));
  if (wordDetailBookmarkButton.dataset.bookmarkKey === encoded) {
    updateWordDetailBookmarkButton(isBookmarkedNow);
  }
}
