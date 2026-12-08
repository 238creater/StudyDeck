function enableDeckSwipe(list, onDelete) {
  const faceSelector = "[data-swipe-surface]";
  const cardSelector = ".deck-swipe-card";
  const deleteSelector = '[data-role="delete"]';
  let openCard = null;
  let drag = null;
  let blockedCard = null;
  let blockUntil = 0;

  function settle(card, isOpen) {
    if (isOpen && openCard !== card) closeOpenCard();
    card.classList.toggle("is-open", isOpen);
    card.style.removeProperty("--deck-swipe-distance");
    const button = card.querySelector(deleteSelector);
    button.inert = !isOpen;
    button.tabIndex = isOpen ? 0 : -1;
    button.setAttribute("aria-hidden", String(!isOpen));
    if (isOpen) openCard = card;
    else if (openCard === card) openCard = null;
  }

  function closeOpenCard() {
    if (openCard) settle(openCard, false);
  }

  function begin(target, x, y, id, source) {
    if (drag) return;
    blockedCard = null;
    const face = target.closest(faceSelector);
    if (!face) return;
    const card = face.closest(cardSelector);
    if (card.classList.contains("is-removing")) return;
    if (openCard !== card) closeOpenCard();
    const limit = card.querySelector(deleteSelector).offsetWidth;
    const bounds = card.getBoundingClientRect();
    const from = Math.max(0, Math.min(limit, bounds.left - face.getBoundingClientRect().left));
    drag = {
      card, x, y, id, source, from, limit, width: bounds.width, distance: from,
      wasOpen: openCard === card, horizontal: false, armed: false, retractUntil: 0,
    };
  }

  function suppressSwipeClick(card) {
    blockedCard = card;
    blockUntil = performance.now() + 450;
  }

  function updateDistance(x) {
    const travel = drag.x - x;
    drag.distance = Math.max(0, Math.min(drag.width, drag.from + travel));
    const armed = travel >= drag.width * 0.55;
    const now = performance.now();
    if (drag.armed && !armed) drag.retractUntil = now + 120;
    if (armed !== drag.armed) drag.card.classList.toggle("is-armed", armed);
    drag.armed = armed;
    drag.card.classList.toggle("is-retracting", !armed && now < drag.retractUntil);
    drag.card.style.setProperty("--deck-swipe-distance", `${drag.distance}px`);
  }

  function move(x, y, event) {
    const dx = x - drag.x;
    const dy = y - drag.y;
    if (!drag.horizontal) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 10) return;
      if (Math.abs(dx) < 10 || Math.abs(dx) <= Math.abs(dy) * 1.5 || (!drag.wasOpen && dx > 0)) {
        suppressSwipeClick(drag.card);
        drag = null;
        return;
      }
      drag.horizontal = true;
      drag.card.classList.add("is-dragging");
      if (drag.source === "pointer" && event.isTrusted) drag.card.setPointerCapture?.(drag.id);
    }
    if (drag.source === "touch" && !event.cancelable) {
      finish(true);
      return;
    }
    if (event.cancelable) event.preventDefault();
    updateDistance(x);
  }

  function finish(cancelled, x) {
    if (drag?.horizontal && !cancelled && Number.isFinite(x)) updateDistance(x);
    const finished = drag;
    drag = null;
    if (!finished?.horizontal) return;
    const { card, id, source, limit, wasOpen, distance, armed } = finished;
    const removing = !cancelled && armed && onDelete(card);
    card.classList.remove("is-dragging");
    card.classList.remove("is-armed");
    card.classList.remove("is-retracting");
    if (source === "pointer" && card.hasPointerCapture?.(id)) card.releasePointerCapture(id);
    const threshold = Math.min(26, limit * 0.35);
    const stayedOpen = wasOpen ? distance > limit - threshold : distance >= threshold;
    settle(card, !removing && (cancelled ? wasOpen : stayedOpen));
    suppressSwipeClick(card);
  }

  // Handle touch directly so WebKit can keep vertical scrolling and give us horizontal moves.
  list.addEventListener("touchstart", (event) => {
    if (event.touches.length !== 1) {
      if (drag?.source === "touch") finish(true);
      return;
    }
    const touch = event.changedTouches[0];
    if (touch) begin(event.target, touch.clientX, touch.clientY, touch.identifier, "touch");
  }, { passive: true });

  list.addEventListener("touchmove", (event) => {
    if (drag?.source !== "touch") return;
    const touch = Array.from(event.changedTouches).find((entry) => entry.identifier === drag.id);
    if (touch) move(touch.clientX, touch.clientY, event);
  }, { passive: false });

  for (const type of ["touchend", "touchcancel"]) {
    list.addEventListener(type, (event) => {
      if (drag?.source !== "touch") return;
      const touch = Array.from(event.changedTouches).find((entry) => entry.identifier === drag.id);
      if (!touch) return;
      if (drag.horizontal && event.cancelable) event.preventDefault();
      finish(type === "touchcancel", touch.clientX);
    });
  }

  list.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch" || event.button !== 0 || !event.isPrimary) return;
    begin(event.target, event.clientX, event.clientY, event.pointerId, "pointer");
  });

  document.addEventListener("pointermove", (event) => {
    if (drag?.source === "pointer" && drag.id === event.pointerId) move(event.clientX, event.clientY, event);
  });

  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    document.addEventListener(type, (event) => {
      if (drag?.source === "pointer" && drag.id === event.pointerId) finish(type !== "pointerup", event.clientX);
    });
  }

  list.addEventListener("click", (event) => {
    const card = event.target.closest(cardSelector);
    if (!card) return;
    if ((event.detail || event.pointerType) && blockedCard === card && performance.now() < blockUntil) {
      blockedCard = null;
    } else if (!card.classList.contains("is-removing")) {
      if (openCard !== card || !event.target.closest(faceSelector)) return;
      closeOpenCard();
    }
    event.preventDefault();
    event.stopImmediatePropagation();
  }, { capture: true });

  document.addEventListener("click", (event) => {
    if (openCard && !openCard.contains(event.target) && !document.body.classList.contains("dialog-open")) closeOpenCard();
  }, { capture: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) finish(true);
  });

  list.addEventListener("keydown", (event) => {
    const card = event.target.closest(cardSelector);
    if (!card || card.classList.contains("is-removing")) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      settle(card, true);
      card.querySelector(deleteSelector).focus({ preventScroll: true });
    } else if (openCard === card && (event.key === "ArrowRight" || event.key === "Escape")) {
      event.preventDefault();
      event.stopPropagation();
      closeOpenCard();
      card.querySelector(faceSelector).focus({ preventScroll: true });
    }
  });

  return () => {
    finish(true);
    closeOpenCard();
    blockedCard = null;
  };
}

function animateDeckRemoval(card, afterRemoval) {
  function remove() {
    window.clearTimeout(timer);
    card.removeEventListener("animationend", onEnd);
    card.remove();
    afterRemoval();
  }

  function onEnd(event) {
    if (event.target === card && event.animationName === "deck-row-remove") remove();
  }

  let timer;
  if (!card.isConnected || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    remove();
    return;
  }
  card.style.setProperty("--deck-row-height", `${card.offsetHeight}px`);
  card.classList.add("is-removing");
  card.inert = true;
  card.addEventListener("animationend", onEnd);
  timer = window.setTimeout(remove, 430);
}
