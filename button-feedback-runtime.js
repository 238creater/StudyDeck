// worddeck-button-feedback-1.0.0 · ui-lab/button-feedback.final.json · SHA-256 3e0af962d4044fdfe4b592384f7f47e9a54c413004789923e71ee7815d2bcf3b
(() => {
  // ui-lab/button-feedback/feedback.mjs
  var neutral = "translateY(0px) scale(1)", current = "translateY(1px) scale(.985)";
  function feedbackSettings(group, profile, key) {
    let active = group.scope[key] && group.feel !== "current";
    return {
      feel: active ? profile === "settings" ? "glass" : "depth" : "current",
      profile,
      bounce: active && group.feel === "bounce",
      releaseTime: active ? group.release : 170,
      spread: group.spread,
      light: group.light,
      depth: group.depth
    };
  }
  function addSurface(button) {
    let surface = document.createElement("span"), light = document.createElement("span"), label = document.createElement("span");
    return surface.className = "feedback-surface", light.className = "feedback-light", label.className = "feedback-label", surface.setAttribute("aria-hidden", "true"), label.append(...button.childNodes), surface.append(light), button.append(surface, label), { surface, light, label };
  }
  function attachButtonFeedback(button) {
    let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)"), { surface, light, label } = addSurface(button), animations = /* @__PURE__ */ new Map(), settings = { feel: "current" }, pressController, pressedKey, canceledPointerClick = !1;
    function animate(element, property, keyframes, duration) {
      let previous = animations.get(element);
      if (!previous && keyframes.length === 1 && keyframes[0] === neutral) return;
      let start = getComputedStyle(element)[property];
      previous?.cancel();
      let animation = element.animate(
        [start, ...keyframes].map((value) => ({ [property]: value })),
        { duration, easing: "cubic-bezier(.2, .7, .3, 1)", fill: "forwards" }
      );
      animations.set(element, animation), animation.onfinish = () => {
        animations.get(element) === animation && [neutral, "0"].includes(keyframes.at(-1)) && (animations.delete(element), animation.cancel());
      };
    }
    function press(x, y) {
      let { feel, profile, spread, depth, light: strength } = settings, duration = reducedMotion.matches ? 0 : 85;
      if (feel === "glass")
        light.style.setProperty("--press-x", x + "%"), light.style.setProperty("--press-y", y + "%"), animate(light, "opacity", [String(strength / 100)], duration), reducedMotion.matches || animate(surface, "transform", [`scale(${1 + spread / 100})`], duration);
      else if (reducedMotion.matches)
        animate(light, "opacity", ["0.25"], 0);
      else if (feel === "depth")
        animate(surface, "transform", [`translateY(${depth}px) scale(.985)`], duration);
      else {
        let baselineDuration = profile === "home" ? 90 : duration;
        animate(surface, "transform", [current], baselineDuration), animate(label, "transform", [current], baselineDuration);
      }
    }
    function release(canceled = !1) {
      let { feel, bounce, depth, spread, releaseTime } = settings, duration = reducedMotion.matches ? 0 : canceled ? 120 : releaseTime, rebound = bounce && !canceled && duration > 0, surfaceFrames = [neutral];
      rebound && feel === "glass" ? surfaceFrames.unshift(`scale(${1 - spread / 430})`, `scale(${1 + spread / 1200})`) : rebound && feel === "depth" && surfaceFrames.unshift(`translateY(${-depth * 0.46}px)`, `translateY(${depth * 0.12}px)`), animations.has(light) && animate(light, "opacity", ["0"], duration), animations.has(surface) && animate(surface, "transform", surfaceFrames, duration), animations.has(label) && animate(label, "transform", [neutral], duration);
    }
    function endPointer(canceled) {
      pressController?.abort(), pressController = void 0, canceledPointerClick = canceled, release(canceled);
    }
    return button.addEventListener("pointerdown", (event) => {
      if (button.disabled || !event.isPrimary || event.button !== 0 || pressController || pressedKey) return;
      canceledPointerClick = !1;
      let { pointerId, clientX, clientY } = event, rect = button.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pressController = new AbortController();
      let listenerOptions = { capture: !0, signal: pressController.signal };
      press(100 * (clientX - rect.left) / rect.width, 100 * (clientY - rect.top) / rect.height), window.addEventListener("pointermove", (move) => {
        move.pointerId === pointerId && (move.clientX < rect.left || move.clientX > rect.right || move.clientY < rect.top || move.clientY > rect.bottom) && endPointer(!0);
      }, listenerOptions), window.addEventListener("pointerup", (up) => {
        up.pointerId === pointerId && endPointer(up.clientX < rect.left || up.clientX > rect.right || up.clientY < rect.top || up.clientY > rect.bottom);
      }, listenerOptions), window.addEventListener("pointercancel", (cancel) => {
        cancel.pointerId === pointerId && endPointer(!0);
      }, listenerOptions), window.addEventListener("blur", () => endPointer(!0), { signal: pressController.signal }), document.addEventListener("visibilitychange", () => {
        document.hidden && endPointer(!0);
      }, listenerOptions);
    }), button.addEventListener("click", (event) => {
      event.detail && canceledPointerClick && (event.preventDefault(), event.stopImmediatePropagation());
    }, { capture: !0 }), button.addEventListener("keydown", (event) => {
      button.disabled || pressedKey || pressController || event.repeat || event.key !== " " && event.key !== "Enter" || (pressedKey = event.key, light.style.removeProperty("--press-x"), light.style.removeProperty("--press-y"), press(50, 50));
    }), button.addEventListener("keyup", (event) => {
      event.key === pressedKey && (pressedKey = void 0, release());
    }), button.addEventListener("blur", () => {
      pressedKey && (pressedKey = void 0, release(!0));
    }), (nextSettings) => {
      settings.feel !== nextSettings.feel && pressController && endPointer(!0), settings = nextSettings, button.dataset.feel = settings.feel;
    };
  }

  // ui-lab/button-feedback/production.mjs
  function mountSettingsButtonFeedback(settings) {
    if (!(!window.PointerEvent || !Element.prototype.animate))
      for (let button of document.querySelectorAll("button[data-settings-feedback]")) {
        let options = feedbackSettings(settings, "settings", button.dataset.settingsFeedback);
        if (options.feel === "current") continue;
        let primary = button.classList.contains("primary-button"), small = button.classList.contains("small");
        button.classList.remove("primary-button", "secondary-button", "small"), button.classList.add("feedback-button"), primary && button.classList.add("button-primary"), small && button.classList.add("button-small"), attachButtonFeedback(button)(options);
      }
  }

  // worddeck-button-feedback.mjs
  mountSettingsButtonFeedback({
    feel: "bounce",
    spread: 6,
    light: 0,
    release: 220,
    scope: {
      apply: !0,
      cancel: !0,
      clear: !0,
      save: !0
    }
  });
})();
