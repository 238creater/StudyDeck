function createAnimatedDialog(dialog, opener, { onShow, beforeClose, onClose } = {}) {
  const panel = dialog.querySelector(".dialog-panel");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let openFrame;
  let closeTimer;
  let scrollY;

  function open() {
    if (dialog.open) {
      if (!dialog.classList.contains("is-closing")) return;
      window.clearTimeout(closeTimer);
      dialog.classList.remove("is-closing");
      dialog.classList.add("is-open");
      return;
    }
    scrollY = window.scrollY;
    dialog.showModal();
    onShow?.();
    if (reducedMotion.matches) {
      dialog.classList.add("is-open");
      return;
    }
    openFrame = requestAnimationFrame(() => {
      openFrame = requestAnimationFrame(() => dialog.classList.add("is-open"));
    });
  }

  function finishClose() {
    if (!dialog.classList.contains("is-closing")) return;
    window.clearTimeout(closeTimer);
    beforeClose?.();
    dialog.close();
    dialog.classList.remove("is-closing");
    onClose?.();
    if (window.scrollY !== scrollY) window.scrollTo(0, scrollY);
    opener.focus({ preventScroll: true });
  }

  function close() {
    if (!dialog.open || dialog.classList.contains("is-closing")) return;
    clearPress();
    cancelAnimationFrame(openFrame);
    const animate = dialog.classList.contains("is-open") && !reducedMotion.matches;
    dialog.classList.add("is-closing");
    dialog.classList.remove("is-open");
    if (animate) closeTimer = window.setTimeout(finishClose, 300);
    else finishClose();
  }

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });
  panel.addEventListener("transitionend", (event) => {
    if (event.target === panel && event.propertyName === "opacity" && Number(getComputedStyle(panel).opacity) === 0) finishClose();
  });

  let pressedButton;
  dialog.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    pressedButton = event.target.closest("button:enabled");
    pressedButton?.classList.add("is-pressing");
  });
  function clearPress() {
    pressedButton?.classList.remove("is-pressing");
    pressedButton = null;
  }
  for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) {
    dialog.addEventListener(event, (pointer) => {
      if (pointer.pointerType === "touch" && pointer.isPrimary) clearPress();
    });
  }
  return { open, close };
}
