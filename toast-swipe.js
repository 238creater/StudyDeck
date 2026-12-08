function enableToastSwipeDismiss(toast, dismiss) {
  const startDistance = 8;
  const dismissDistance = 32;
  let gesture;
  let suppressClick = false;

  function reset() {
    const pointerId = gesture?.id;
    gesture = null;
    if (pointerId !== undefined && toast.hasPointerCapture(pointerId)) {
      toast.releasePointerCapture(pointerId);
    }
    toast.classList.remove("is-swipe-dragging");
    toast.style.removeProperty("--toast-drag-y");
  }

  toast.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0 || !toast.classList.contains("is-visible")) return;
    suppressClick = false;
    const viewportTop = window.visualViewport?.offsetTop ?? 0;
    const distance = Math.max(startDistance, Math.min(dismissDistance, event.clientY - viewportTop - 4));
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, distance, dragging: false };
  });

  window.addEventListener("pointermove", (event) => {
    if (event.pointerId !== gesture?.id) return;
    const up = gesture.y - event.clientY;
    const sideways = Math.abs(event.clientX - gesture.x);
    if (!gesture.dragging) {
      if (Math.max(Math.abs(up), sideways) < startDistance) return;
      suppressClick = true;
      if (up < startDistance || up <= sideways) {
        reset();
        return;
      }
      gesture.dragging = true;
      toast.classList.add("is-swipe-dragging");
      if (event.isTrusted) toast.setPointerCapture(event.pointerId);
    }
    toast.style.setProperty("--toast-drag-y", `${-Math.max(0, up)}px`);
  });

  window.addEventListener("pointerup", (event) => {
    if (event.pointerId !== gesture?.id) return;
    const shouldDismiss = gesture.dragging && gesture.y - event.clientY >= gesture.distance;
    if (shouldDismiss) toast.classList.add("is-swipe-dismissed");
    reset();
    if (shouldDismiss) dismiss();
  });

  window.addEventListener("pointercancel", (event) => {
    if (event.pointerId === gesture?.id) reset();
  });
  toast.addEventListener("lostpointercapture", (event) => {
    if (event.target === toast && event.pointerId === gesture?.id) reset();
  });

  toast.addEventListener("click", (event) => {
    if (!suppressClick || (!event.detail && !event.pointerType)) return;
    suppressClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, { capture: true });

  return reset;
}
