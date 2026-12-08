const wordDeckStudyPresentation = (() => {
  const sizes = [21, 20, 18, 17, 16];
  const segmentJapanese = typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter("ja", { granularity: "word" })
    : null;

  function englishUnits(text) {
    const words = text.match(/\S+\s*/g) ?? [];
    const blank = words.findIndex(word => word.includes("_"));
    if (blank < 0) return words;
    const first = Math.max(0, blank - 1);
    const last = Math.min(words.length, blank + 2);
    words.splice(first, last - first, words.slice(first, last).join(""));
    return words;
  }

  function japaneseUnits(text) {
    return segmentJapanese
      ? Array.from(segmentJapanese.segment(text), part => part.segment)
      : Array.from(text);
  }

  // Every page uses the same font and can be measured by the browser itself.
  function paginate(units, fits) {
    const pages = [];
    for (let start = 0; start < units.length;) {
      let low = start + 1;
      let high = units.length;
      let end = start;
      while (low <= high) {
        const middle = (low + high) >> 1;
        if (fits(units.slice(start, middle).join("").trim())) {
          end = middle;
          low = middle + 1;
        } else {
          high = middle - 1;
        }
      }
      if (end === start) {
        // An imported, unbroken token can be taller than a whole page.
        const characters = Array.from(units[start]);
        if (characters.length > 1 && fits(characters[0])) {
          const split = Math.ceil(characters.length / 2);
          units.splice(start, 1, characters.slice(0, split).join(""), characters.slice(split).join(""));
          continue;
        }
        end = start + 1;
      }
      pages.push({ start, text: units.slice(start, end).join("").trim() });
      start = end;
    }
    return pages;
  }

  function paragraph(text, language, style) {
    const node = document.createElement("p");
    node.lang = language;
    node.className = style;
    if (style === "english" && text.includes("_")) {
      const [before, after] = text.split("_");
      const blank = document.createElement("span");
      blank.className = "blank";
      blank.textContent = "\u00a0";
      blank.setAttribute("role", "img");
      blank.setAttribute("aria-label", "空欄");
      node.append(before, blank, after);
    } else {
      node.textContent = text;
    }
    return node;
  }

  function createReading({ windowElement, content, nav, languages, pager, number, previous, next }) {
    let question;
    let showTranslation;
    let language = "en";
    let pages = [];
    let index = 0;
    let anchors = {};
    let keepCurrentSize = false;
    let pageHeight = 0;
    const languageButtons = [...languages.querySelectorAll("button")];

    function size(english) {
      content.style.setProperty("--reading-size", `${english}px`);
      content.style.setProperty("--translation-size", `${Math.max(14, english - 5)}px`);
    }

    function fits() {
      return content.getBoundingClientRect().height <= windowElement.getBoundingClientRect().height + 0.01;
    }

    function fitSizes(fonts, applySize, keepSize) {
      if (keepSize) return fits();
      return fonts.some(font => {
        applySize(font);
        return fits();
      });
    }

    function bodyStyle() {
      if (question.language) return "word";
      return language === "ja" ? "translation" : "english";
    }

    function paintPage() {
      const { text } = pages[index];
      content.replaceChildren(paragraph(text, language, bodyStyle()));
      pager.hidden = pages.length <= 1;
      previous.disabled = index === 0;
      next.disabled = index === pages.length - 1;
      number.textContent = `${index + 1} / ${pages.length}`;
    }

    function showPages(body, style, preferBlank) {
      nav.hidden = false;
      pager.hidden = false;
      pageHeight = windowElement.getBoundingClientRect().height;
      const units = language === "ja" ? japaneseUnits(body) : englishUnits(body);
      const measurement = paragraph("", language, style);
      content.replaceChildren(measurement);
      pages = paginate(units, text => {
        measurement.replaceChildren(...paragraph(text, language, style).childNodes);
        return fits();
      });
      if (preferBlank && style === "english" && anchors[language] === undefined) {
        const blankPage = pages.find(page => page.text.includes("_"));
        if (blankPage) anchors[language] = blankPage.start;
      }
      const anchor = anchors[language] ?? 0;
      index = Math.max(0, pages.findIndex((page, position) => (pages[position + 1]?.start ?? Infinity) > anchor));
      paintPage();
    }

    function layout({ keepSize = false, onlyIfClipped = false } = {}) {
      keepCurrentSize = keepSize;
      if (!question || (onlyIfClipped && fits()
        && (pager.hidden || pageHeight <= windowElement.getBoundingClientRect().height))) return;
      nav.hidden = true;
      languages.hidden = true;
      pager.hidden = true;
      if (question.language) {
        content.replaceChildren(paragraph(question.prompt, question.language, "word"));
        if (fitSizes([44, 36, 28, 22, 18, 16],
          font => content.style.setProperty("--word-size", `${font}px`), keepSize)) return;
        showPages(question.prompt, "word", false);
        return;
      }

      if (showTranslation) {
        content.replaceChildren(paragraph(question.prompt, "en", "english"), paragraph(question.japanese, "ja", "translation"));
        if (fitSizes(sizes, size, keepSize)) return;
        nav.hidden = false;
        languages.hidden = false;
        languageButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
      }

      const japanese = language === "ja";
      const body = japanese ? question.japanese : question.prompt;
      const style = bodyStyle();
      content.replaceChildren(paragraph(body, language, style));
      if (fitSizes(sizes, size, keepSize)) return;

      showPages(body, style, keepSize);
    }

    function navigate(offset) {
      if (pager.hidden) return;
      index = Math.min(pages.length - 1, Math.max(0, index + offset));
      anchors[language] = pages[index].start;
      paintPage();
    }

    previous.addEventListener("click", () => navigate(-1));
    next.addEventListener("click", () => navigate(1));
    languageButtons.forEach(button => button.addEventListener("click", () => {
      if (language === button.dataset.language) return;
      language = button.dataset.language;
      layout({ keepSize: keepCurrentSize });
    }));
    return {
      layout,
      setQuestion(nextQuestion, translation, options) {
        question = nextQuestion;
        showTranslation = translation;
        language = nextQuestion.language || "en";
        anchors = {};
        layout(options);
      }
    };
  }

  function createFeedback(element) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const caption = element.querySelector(".float-caption");
    const clear = () => element.classList.remove("is-playing");
    element.addEventListener("animationend", event => {
      if (event.animationName === "float-mark") clear();
    });
    return {
      clear,
      play(result, streak = "", { showMark = true } = {}) {
        if (reducedMotion.matches) return false;
        const timedOut = result === "timeout";
        element.dataset.result = timedOut ? "wrong" : result;
        element.toggleAttribute("data-hide-mark", !showMark);
        caption.textContent = timedOut ? "時間切れ" : streak;
        element.classList.add("is-playing");
        return true;
      }
    };
  }

  return { createReading, createFeedback };
})();
