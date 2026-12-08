// WordDeck bottom bar · worddeck-bottom-bar-1.4.7 · ui-lab/bottom-bar.final.json · SHA-256 e68eca062ec549a9895146a222131512f6f6eb1780866566e7eacc3339fb7b90
var WordDeckBottomBar = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // worddeck-bottom-bar.mjs
  var worddeck_bottom_bar_exports = {};
  __export(worddeck_bottom_bar_exports, {
    mount: () => mount
  });

  // ui-lab/bottom-bar/presets/settings.mjs
  var number = (key, label, value, min, max, unit, step = 1, requirement) => ({ key, label, value, min, max, unit, step, requirement, type: "number" });
  var choice = (key, label, value, options, requirement) => ({ key, label, value, options, requirement, type: "choice" });
  var toggle = (key, label, value, requirement) => ({ key, label, value, requirement, type: "boolean" });
  var color = (key, label, value, requirement) => ({ key, label, value, requirement, type: "color" });
  var sections = [
    { id: "design", label: "\u57FA\u672C\u30C7\u30B6\u30A4\u30F3", fields: [
      choice("layout", "\u30D0\u30FC\u306E\u69CB\u6210", "capsule", { capsule: "\u6D6E\u904A\u30AB\u30D7\u30BB\u30EB", split: "\u5206\u96E2\u578B", compact: "\u30B3\u30F3\u30D1\u30AF\u30C8", full: "\u30D5\u30EB\u5E45" }),
      choice("splitTab", "\u5206\u96E2\u3059\u308B\u30BF\u30D6", "detailSettings", { setup: "\u30DB\u30FC\u30E0", wordList: "\u5358\u8A9E\u4E00\u89A7", learningRecord: "\u5B66\u7FD2\u8A18\u9332", detailSettings: "\u8A73\u7D30\u8A2D\u5B9A" }, "split"),
      number("height", "\u9AD8\u3055", 68, 44, 90, "px"),
      number("margin", "\u5DE6\u53F3\u306E\u4F59\u767D", 11, 0, 40, "px"),
      number("bottom", "\u30BB\u30FC\u30D5\u30A8\u30EA\u30A2\u4E0A\u306E\u4F59\u767D", 12, 0, 30, "px"),
      number("radius", "\u89D2\u306E\u4E38\u307F", 34, 0, 50, "px"),
      toggle("pill", "\u30AB\u30D7\u30BB\u30EB\u5F62\u72B6", true),
      number("padding", "\u5185\u5074\u306E\u4F59\u767D", 7, 0, 20, "px"),
      number("icon", "\u30A2\u30A4\u30B3\u30F3\u306E\u5927\u304D\u3055", 22, 16, 32, "px"),
      number("label", "\u30E9\u30D9\u30EB\u306E\u6587\u5B57\u30B5\u30A4\u30BA", 11, 9, 16, "px"),
      number("labelGap", "\u30A2\u30A4\u30B3\u30F3\u3068\u6587\u5B57\u306E\u9593\u9694", 4, 0, 12, "px"),
      number("tabGap", "\u30BF\u30D6\u540C\u58EB\u306E\u9593\u9694", 3, 0, 16, "px"),
      choice("distribution", "\u30BF\u30D6\u5E45", "equal", { equal: "\u5747\u7B49", content: "\u5185\u5BB9\u306B\u5FDC\u3058\u308B" }),
      choice("labels", "\u30E9\u30D9\u30EB\u8868\u793A", "always", { always: "\u5E38\u6642", selected: "\u9078\u629E\u4E2D\u306E\u307F", none: "\u975E\u8868\u793A" }),
      color("activeColor", "\u9078\u629E\u6642\u306E\u8272", "#1760bd"),
      color("idleColor", "\u975E\u9078\u629E\u6642\u306E\u8272", "#344c67")
    ] },
    { id: "glass", label: "\u30AC\u30E9\u30B9\u306E\u8CEA\u611F", fields: [
      number("glassTransparency", "\u900F\u660E\u5EA6", 68, 0, 100, "%"),
      number("glassRefraction", "\u5C48\u6298\u306E\u5F37\u3055", 62, 0, 100, "%", 1, "optics"),
      number("glassBevel", "\u5C48\u6298\u3059\u308B\u7E01\u306E\u5E45", 16, 0, 30, "px", 1, "optics"),
      number("glassThickness", "\u539A\u307F", 55, 0, 100, "%"),
      number("glassBlur", "\u80CC\u666F\u306E\u307C\u304B\u3057", 5, 0, 40, "px", 0.5, "filter"),
      number("glassSaturation", "\u80CC\u666F\u306E\u5F69\u5EA6", 126, 0, 200, "%", 1, "filter"),
      number("glassGloss", "\u7E01\u306E\u5149\u6CA2", 77, 0, 100, "%"),
      number("glossWidth", "\u5149\u6CA2\u306E\u5E45", 2, 0, 8, "px", 0.25),
      number("reflection", "\u53CD\u5C04\u5149\u306E\u5F37\u3055", 46, 0, 100, "%"),
      number("lightAngle", "\u53CD\u5C04\u5149\u306E\u65B9\u5411", 145, 0, 360, "\xB0"),
      number("dispersion", "\u8272\u53CE\u5DEE", 8, 0, 100, "%", 1, "optics"),
      number("glassBrightness", "\u30AC\u30E9\u30B9\u306E\u660E\u308B\u3055", 106, 0, 200, "%", 1, "filter"),
      color("glassTint", "\u30AC\u30E9\u30B9\u306E\u8272\u5408\u3044", "#e6f2ff"),
      number("shadow", "\u5F71\u306E\u6FC3\u3055", 23, 0, 100, "%"),
      number("shadowSpread", "\u5F71\u306E\u5E83\u304C\u308A", 26, 0, 40, "px"),
      toggle("adapt", "\u80CC\u5F8C\u306E\u660E\u6697\u306B\u81EA\u52D5\u9069\u5FDC", true),
      choice("backend", "\u63CF\u753B\u65B9\u5F0F", "auto", { auto: "\u81EA\u52D5", webgl: "WebGL\u3067\u5C48\u6298", canvas: "Canvas 2D\u3067\u5C48\u6298", svg: "SVG\u3067\u5C48\u6298", css: "CSS\u3059\u308A\u30AC\u30E9\u30B9\uFF08\u6BD4\u8F03\u7528\uFF09" })
    ] },
    { id: "lens", label: "\u9078\u629E\u30EC\u30F3\u30BA", fields: [
      number("lensWidth", "\u30BF\u30D6\u5E45\u306B\u5BFE\u3059\u308B\u6BD4\u7387", 99, 70, 120, "%"),
      number("lensHeight", "\u5185\u5074\u306E\u9AD8\u3055\u306B\u5BFE\u3059\u308B\u6BD4\u7387", 94, 60, 100, "%"),
      number("lensRadius", "\u89D2\u306E\u4E38\u307F", 28, 0, 50, "px"),
      number("lensTransparency", "\u900F\u660E\u5EA6", 64, 0, 100, "%"),
      number("lensRefraction", "\u5C48\u6298\u306E\u5F37\u3055", 47, 0, 100, "%", 1, "optics"),
      number("lensThickness", "\u539A\u307F", 48, 0, 100, "%"),
      number("lensBlur", "\u80CC\u666F\u306E\u307C\u304B\u3057", 2, 0, 40, "px", 0.5, "filter"),
      number("lensGloss", "\u5149\u6CA2", 82, 0, 100, "%"),
      color("lensTint", "\u8272\u5408\u3044", "#c3e0fc"),
      choice("emphasis", "\u9078\u629E\u30A2\u30A4\u30B3\u30F3\u306E\u5F37\u8ABF", "both", { color: "\u8272", scale: "\u62E1\u5927", both: "\u8272\u3068\u62E1\u5927", none: "\u306A\u3057" })
    ] },
    { id: "motion", label: "\u30BF\u30C3\u30C1\u30FB\u30A2\u30CB\u30E1\u30FC\u30B7\u30E7\u30F3", fields: [
      number("switchTime", "\u30BF\u30D6\u5207\u308A\u66FF\u3048", 280, 100, 1e3, "ms"),
      number("pressTime", "\u62BC\u4E0B\u306E\u53CD\u5FDC\u901F\u5EA6", 105, 0, 300, "ms"),
      number("pressScale", "\u62BC\u4E0B\u6642\u306E\u62E1\u5927", 109, 100, 150, "%"),
      number("holdScale", "\u9577\u62BC\u3057\u6642\u306E\u81A8\u5F35", 126, 100, 150, "%", 1, "hold"),
      number("holdTime", "\u9577\u62BC\u3057\u958B\u59CB", 340, 100, 1500, "ms", 10, "hold"),
      number("follow", "\u6307\u3078\u306E\u8FFD\u5F93\u6027", 83, 0, 100, "%", 1, "drag"),
      number("stretch", "\u79FB\u52D5\u65B9\u5411\u3078\u306E\u4F38\u3073", 26, 0, 50, "%", 1, "drag"),
      number("pressGloss", "\u62BC\u4E0B\u6642\u306E\u5149\u6CA2\u5909\u5316", 58, 0, 100, "%"),
      number("iconScale", "\u30A2\u30A4\u30B3\u30F3\u306E\u62E1\u5927", 109, 100, 130, "%"),
      number("elasticity", "\u5F3E\u529B\u306E\u5F37\u3055", 61, 0, 100, "%", 1, "spring"),
      number("damping", "\u63FA\u308C\u306E\u53CE\u307E\u308A\u65B9", 60, 0, 100, "%", 1, "spring"),
      number("releaseTime", "\u96E2\u3057\u305F\u969B\u306E\u53CE\u7E2E", 370, 100, 800, "ms"),
      choice("motion", "\u52D5\u304D\u306E\u7A2E\u985E", "spring", { spring: "\u7269\u7406\u30D0\u30CD", ease: "\u6ED1\u3089\u304B\u306A\u52A0\u6E1B\u901F", linear: "\u4E00\u5B9A\u901F\u5EA6" }),
      toggle("drag", "\u30C9\u30E9\u30C3\u30B0\u3067\u30BF\u30D6\u3092\u5207\u308A\u66FF\u3048\u308B", true),
      toggle("hold", "\u9577\u62BC\u3057\u3067\u5909\u5F62\u3059\u308B", true)
    ] },
    { id: "selection", label: "\u9078\u629E\u5C02\u7528\u30D0\u30FC", fields: [
      number("selectionWidth", "\u901A\u5E38\u30D0\u30FC\u306B\u5BFE\u3059\u308B\u6A2A\u5E45", 100, 60, 100, "%"),
      number("selectionHeight", "\u9AD8\u3055", 68, 44, 90, "px"),
      number("selectionRadius", "\u89D2\u306E\u4E38\u307F", 34, 0, 50, "px"),
      choice("selectionLayout", "\u4EF6\u6570\u3068\u64CD\u4F5C\u306E\u914D\u7F6E", "countLeft", { countLeft: "\u5DE6\u306B\u4EF6\u6570", countCenter: "\u4E2D\u592E\u306B\u4EF6\u6570", countRight: "\u53F3\u306B\u4EF6\u6570" }),
      choice("transition", "\u30D0\u30FC\u306E\u5207\u308A\u66FF\u3048\u65B9", "morph", { morph: "\u30E2\u30FC\u30D5\u30A3\u30F3\u30B0", slide: "\u30B9\u30E9\u30A4\u30C9", fade: "\u30D5\u30A7\u30FC\u30C9" }),
      number("selectionTime", "\u30D0\u30FC\u306E\u5207\u308A\u66FF\u3048\u6642\u9593", 310, 100, 1e3, "ms"),
      number("selectionElasticity", "\u5207\u308A\u66FF\u3048\u6642\u306E\u5F3E\u529B", 33, 0, 100, "%", 1, "morph"),
      number("oldFade", "\u65E7\u30A2\u30A4\u30B3\u30F3\u304C\u6D88\u3048\u308B\u30BF\u30A4\u30DF\u30F3\u30B0", 46, 0, 100, "%"),
      number("newFade", "\u65B0\u30A2\u30A4\u30B3\u30F3\u304C\u51FA\u308B\u30BF\u30A4\u30DF\u30F3\u30B0", 34, 0, 100, "%"),
      choice("countMotion", "\u9078\u629E\u4EF6\u6570\u306E\u5909\u5316", "roll", { instant: "\u5373\u6642", fade: "\u30D5\u30A7\u30FC\u30C9", roll: "\u6570\u5B57\u30B9\u30AF\u30ED\u30FC\u30EB" }),
      number("countTime", "\u4EF6\u6570\u5909\u5316\u306E\u6642\u9593", 220, 100, 600, "ms", 1, "countAnimation"),
      choice("returnMode", "\u901A\u5E38\u30D0\u30FC\u3078\u306E\u5FA9\u5E30", "reverse", { reverse: "\u9006\u518D\u751F", custom: "\u500B\u5225\u8A2D\u5B9A" }),
      number("returnTime", "\u901A\u5E38\u30D0\u30FC\u3078\u306E\u5FA9\u5E30\u6642\u9593", 240, 100, 1e3, "ms", 1, "customReturn"),
      choice("returnTransition", "\u5FA9\u5E30\u6642\u306E\u5207\u308A\u66FF\u3048\u65B9", "fade", { morph: "\u30E2\u30FC\u30D5\u30A3\u30F3\u30B0", slide: "\u30B9\u30E9\u30A4\u30C9", fade: "\u30D5\u30A7\u30FC\u30C9" }, "customReturn")
    ] },
    { id: "scroll", label: "\u30B9\u30AF\u30ED\u30FC\u30EB\u9023\u52D5", fields: [
      choice("scrollMode", "\u4E0B\u65B9\u5411\u3078\u30B9\u30AF\u30ED\u30FC\u30EB\u3057\u305F\u3068\u304D", "fixed", { fixed: "\u5E38\u6642\u8868\u793A", shrink: "\u81EA\u52D5\u7E2E\u5C0F", hide: "\u81EA\u52D5\u53CE\u7D0D" }),
      choice("shrinkShape", "\u7E2E\u5C0F\u5F62\u72B6", "pill", { pill: "\u5C0F\u578B\u30AB\u30D7\u30BB\u30EB", circle: "\u5186\u5F62", icon: "\u30A2\u30A4\u30B3\u30F3\u306E\u307F" }, "shrink"),
      number("shrinkSize", "\u7E2E\u5C0F\u5F8C\u306E\u30B5\u30A4\u30BA", 52, 30, 90, "%", 1, "shrink"),
      number("hideDistance", "\u7E2E\u5C0F\u30FB\u53CE\u7D0D\u307E\u3067\u306E\u8DDD\u96E2", 55, 0, 150, "px", 1, "scroll"),
      number("showDistance", "\u5FA9\u5E30\u307E\u3067\u306E\u8DDD\u96E2", 18, 0, 100, "px", 1, "scroll"),
      number("hideTime", "\u7E2E\u5C0F\u30FB\u53CE\u7D0D\u306E\u6642\u9593", 260, 100, 800, "ms", 1, "scroll"),
      number("showTime", "\u5FA9\u5E30\u306E\u6642\u9593", 300, 100, 800, "ms", 1, "scroll"),
      toggle("autoRestore", "\u30B9\u30AF\u30ED\u30FC\u30EB\u505C\u6B62\u5F8C\u306B\u5FA9\u5E30", false, "scroll"),
      number("restoreDelay", "\u505C\u6B62\u5F8C\u306E\u5F85\u3061\u6642\u9593", 900, 0, 3e3, "ms", 10, "autoRestore"),
      choice("selectionScroll", "\u9078\u629E\u30E2\u30FC\u30C9\u3067\u306E\u52D5\u304D", "fixed", { fixed: "\u5E38\u6642\u8868\u793A", same: "\u901A\u5E38\u6642\u3068\u540C\u3058" }, "scroll")
    ] }
  ];
  var legacyFields = sections.flatMap((section) => section.fields);
  var lensOverhangFields = [
    toggle("lensOverhang", "\u98DB\u3073\u51FA\u3057\u3092\u8ABF\u6574\u3059\u308B", false),
    toggle("lensSides", "\u5DE6\u53F3\u7AEF\u304B\u3089\u306E\u98DB\u3073\u51FA\u3057\u3092\u8A31\u53EF", true, "lensOverhang"),
    number("lensOverhangX", "\u6A2A\u65B9\u5411\u306E\u6700\u5927\u98DB\u3073\u51FA\u3057", 22, 0, 40, "px", 1, "overhangSides"),
    number("lensOverhangY", "\u4E0A\u4E0B\u305D\u308C\u305E\u308C\u306E\u6700\u5927\u98DB\u3073\u51FA\u3057", 14, 0, 30, "px", 1, "lensOverhang"),
    number("lensDragWidth", "\u30C9\u30E9\u30C3\u30B0\u4E2D\u306E\u30EC\u30F3\u30BA\u306E\u6A2A\u5E45", 125, 100, 180, "%", 1, "overhangDrag"),
    number("lensDragHeight", "\u30C9\u30E9\u30C3\u30B0\u4E2D\u306E\u30EC\u30F3\u30BA\u306E\u9AD8\u3055", 112, 100, 150, "%", 1, "overhangDrag"),
    number("lensOutsideTransparency", "\u98DB\u3073\u51FA\u3057\u90E8\u5206\u306E\u900F\u660E\u5EA6", 74, 0, 100, "%", 1, "outside"),
    number("lensOutsideGloss", "\u98DB\u3073\u51FA\u3057\u90E8\u5206\u306E\u5149\u6CA2", 84, 0, 100, "%", 1, "outside"),
    number("lensOutsideRefraction", "\u98DB\u3073\u51FA\u3057\u90E8\u5206\u306E\u5C48\u6298", 58, 0, 100, "%", 1, "outsideOptics")
  ];
  sections.find((section) => section.id === "lens").fields.push(...lensOverhangFields);
  var bookmarkFields = [
    choice("content", "\u30DC\u30BF\u30F3\u306E\u69CB\u6210", "text", { icon: "\u30A2\u30A4\u30B3\u30F3\u306E\u307F", text: "\u6587\u5B57\u306E\u307F", row: "\u30A2\u30A4\u30B3\u30F3\u3068\u6587\u5B57\u3092\u6A2A\u4E26\u3073", column: "\u30A2\u30A4\u30B3\u30F3\u3068\u6587\u5B57\u3092\u7E26\u4E26\u3073" }),
    choice("icon", "\u30A2\u30A4\u30B3\u30F3\u306E\u7A2E\u985E", "bookmark", { bookmark: "\u3057\u304A\u308A\u3068\uFF0B\uFF0F\u2212", simple: "\u3057\u304A\u308A", star: "\u661F\u3068\uFF0B\uFF0F\u2212", symbol: "\uFF0B\uFF0F\u2212" }, "bookmarkIcon"),
    number("iconSize", "\u30A2\u30A4\u30B3\u30F3\u30B5\u30A4\u30BA", 22, 16, 36, "px", 1, "bookmarkIcon"),
    number("textSize", "\u6587\u5B57\u30B5\u30A4\u30BA", 13, 9, 18, "px", 1, "bookmarkText"),
    number("weight", "\u6587\u5B57\u306E\u592A\u3055", 700, 400, 900, "", 100, "bookmarkText"),
    number("gap", "\u30A2\u30A4\u30B3\u30F3\u3068\u6587\u5B57\u306E\u9593\u9694", 5, 0, 12, "px", 1, "bookmarkMixed"),
    number("width", "\u30DC\u30BF\u30F3\u306E\u5E45", 108, 44, 180, "px"),
    number("height", "\u30DC\u30BF\u30F3\u306E\u9AD8\u3055", 44, 44, 90, "px"),
    number("radius", "\u89D2\u306E\u4E38\u307F", 16, 0, 50, "px", 1, "bookmarkBackground"),
    number("padding", "\u30DC\u30BF\u30F3\u5185\u90E8\u306E\u4F59\u767D", 5, 0, 18, "px"),
    choice("align", "\u30DC\u30BF\u30F3\u306E\u914D\u7F6E", "center", { start: "\u67A0\u5185\u306E\u5DE6\u5BC4\u305B", center: "\u67A0\u5185\u306E\u4E2D\u592E", end: "\u67A0\u5185\u306E\u53F3\u5BC4\u305B" }),
    color("iconColor", "\u30A2\u30A4\u30B3\u30F3\u8272", "#175f9f", "bookmarkIcon"),
    color("textColor", "\u6587\u5B57\u8272", "#183957", "bookmarkText"),
    choice("background", "\u80CC\u666F\u30B9\u30BF\u30A4\u30EB", "solid", { none: "\u306A\u3057", solid: "\u5358\u8272", glass: "\u30AC\u30E9\u30B9" }),
    color("backgroundColor", "\u80CC\u666F\u8272", "#e6f2ff", "bookmarkBackground"),
    number("transparency", "\u80CC\u666F\u306E\u900F\u660E\u5EA6", 24, 0, 100, "%", 1, "bookmarkBackground"),
    choice("press", "\u62BC\u4E0B\u6642\u306E\u5909\u5F62", "shrink", { grow: "\u62E1\u5927", shrink: "\u7E2E\u5C0F", none: "\u306A\u3057" }),
    number("pressScale", "\u62BC\u4E0B\u6642\u306E\u5927\u304D\u3055", 92, 80, 130, "%", 1, "bookmarkScale"),
    number("pressTime", "\u62BC\u4E0B\u6642\u306E\u53CD\u5FDC\u901F\u5EA6", 90, 0, 300, "ms", 1, "bookmarkMotion"),
    number("releaseTime", "\u6307\u3092\u96E2\u3057\u305F\u969B\u306E\u5FA9\u5143\u6642\u9593", 300, 100, 1e3, "ms", 1, "bookmarkMotion"),
    number("elasticity", "\u5FA9\u5143\u6642\u306E\u5F3E\u529B", 50, 0, 100, "%", 1, "bookmarkMotion"),
    number("pressGloss", "\u62BC\u4E0B\u6642\u306E\u5149\u6CA2\u5909\u5316", 45, 0, 100, "%", 1, "bookmarkGlass"),
    number("disabledOpacity", "\u7121\u52B9\u6642\u306E\u4E0D\u900F\u660E\u5EA6", 48, 0, 100, "%"),
    color("disabledColor", "\u7121\u52B9\u6642\u306E\u30A2\u30A4\u30B3\u30F3\u3068\u6587\u5B57\u306E\u8272", "#526777")
  ];
  var bookmarkProfiles = { shared: "\u5171\u901A\u8A2D\u5B9A", add: "\u3057\u304A\u308A\u8FFD\u52A0\u306E\u500B\u5225\u8A2D\u5B9A", remove: "\u3057\u304A\u308A\u89E3\u9664\u306E\u500B\u5225\u8A2D\u5B9A" };
  var bookmarkKey = (profile, key) => `bookmark-${profile}-${key}`;
  function bookmarkProfile(settings2, action) {
    return settings2[action === "add" ? "bookmarkSeparateAdd" : "bookmarkSeparateRemove"] ? action : "shared";
  }
  function bookmarkStyle(settings2, action) {
    const profile = bookmarkProfile(settings2, action);
    return Object.fromEntries(bookmarkFields.map(({ key }) => [key, settings2[bookmarkKey(profile, key)]]));
  }
  sections.push({ id: "bookmarks", label: "\u3057\u304A\u308A\u30DC\u30BF\u30F3\u30FB\u9078\u629E\u4EF6\u6570", fields: [
    toggle("bookmarkCustom", "\u3057\u304A\u308A\u30DC\u30BF\u30F3\u306E\u5916\u89B3\u3068\u52D5\u304D\u3092\u8ABF\u6574\u3059\u308B", false),
    toggle("bookmarkSeparateAdd", "\u8FFD\u52A0\u30DC\u30BF\u30F3\u306B\u500B\u5225\u8A2D\u5B9A\u3092\u4F7F\u3046", false, "bookmarkCustom"),
    toggle("bookmarkSeparateRemove", "\u89E3\u9664\u30DC\u30BF\u30F3\u306B\u500B\u5225\u8A2D\u5B9A\u3092\u4F7F\u3046", false, "bookmarkCustom"),
    number("bookmarkGap", "\u30DC\u30BF\u30F3\u540C\u58EB\u30FB\u4EF6\u6570\u3068\u306E\u9593\u9694", 6, 0, 24, "px", 1, "bookmarkCustom"),
    ...Object.keys(bookmarkProfiles).flatMap((profile) => bookmarkFields.map((field) => ({
      ...field,
      key: bookmarkKey(profile, field.key),
      property: field.key,
      group: profile,
      requirement: field.requirement || "bookmarkCustom"
    }))),
    toggle("countCustom", "\u9078\u629E\u4EF6\u6570\u306E\u8868\u793A\u3092\u8ABF\u6574\u3059\u308B", false),
    number("countSize", "\u4EF6\u6570\u306E\u6587\u5B57\u30B5\u30A4\u30BA", 13, 9, 22, "px", 1, "countCustom"),
    number("countWeight", "\u4EF6\u6570\u306E\u6587\u5B57\u306E\u592A\u3055", 700, 400, 900, "", 100, "countCustom"),
    color("countColor", "\u4EF6\u6570\u306E\u6587\u5B57\u8272", "#183957", "countCustom"),
    number("countGap", "\u6570\u5B57\u3068\u8AAC\u660E\u6587\u306E\u9593\u9694", 3, 0, 12, "px", 1, "countCustom"),
    choice("countDirection", "\u6570\u5B57\u3068\u8AAC\u660E\u6587\u306E\u4E26\u3073", "row", { row: "\u6A2A\u4E26\u3073", column: "\u7E26\u4E26\u3073" }, "countCustom")
  ] }, { id: "edge", label: "\u4E21\u7AEF\u306E\u5F3E\u6027\u5909\u5F62", fields: [
    toggle("edgeElastic", "\u4E21\u7AEF\u3067\u306E\u5F3E\u6027\u5909\u5F62", false, "drag"),
    choice("edgePattern", "\u5909\u5F62\u30D1\u30BF\u30FC\u30F3", "both", { lens: "\u30EC\u30F3\u30BA\u306E\u307F", stretch: "\u30D0\u30FC\u3092\u6A2A\u306B\u4F38\u9577", squash: "\u6A2A\u306B\u4F38\u9577\u3057\u7E26\u306B\u53CE\u7E2E", shift: "\u5F62\u72B6\u3092\u7DAD\u6301\u3057\u6A2A\u79FB\u52D5", both: "\u30EC\u30F3\u30BA\u30FB\u4F38\u9577\u30FB\u53CE\u7E2E\u30FB\u6A2A\u79FB\u52D5" }, "edge"),
    number("edgeExtension", "\u6700\u5927\u6A2A\u65B9\u5411\u4F38\u9577\u91CF", 28, 0, 40, "px", 1, "edgeStretch"),
    number("edgeSquash", "\u6700\u5927\u7E26\u65B9\u5411\u53CE\u7E2E\u7387", 16, 0, 30, "%", 1, "edgeSquash"),
    number("edgeResistance", "\u5F15\u3063\u5F35\u3063\u305F\u969B\u306E\u62B5\u6297", 50, 0, 100, "%", 1, "edge"),
    number("edgeForce", "\u30D0\u30FC\u3078\u306E\u529B\u306E\u4F1D\u9054\u7387", 78, 0, 100, "%", 1, "edgeBar"),
    number("edgeStart", "\u7AEF\u306E\u30BF\u30D6\u4E2D\u5FC3\u304B\u3089\u5909\u5F62\u958B\u59CB\u307E\u3067", 0, 0, 80, "px", 1, "edge"),
    number("edgeShift", "\u30D0\u30FC\u5168\u4F53\u306E\u6700\u5927\u6A2A\u79FB\u52D5\u91CF", 12, 0, 20, "px", 1, "edgeShift"),
    choice("edgeAnchor", "\u4F38\u9577\u306E\u57FA\u6E96\u4F4D\u7F6E", "opposite", { center: "\u4E2D\u592E", opposite: "\u53CD\u5BFE\u5074\u306E\u7AEF", pulled: "\u5F15\u3063\u5F35\u3063\u305F\u5074" }, "edgeStretch"),
    choice("edgeIcons", "\u30A2\u30A4\u30B3\u30F3\u306E\u4F4D\u7F6E\u3078\u306E\u5F71\u97FF", "partial", { fixed: "\u306A\u3057", partial: "\u90E8\u5206\u7684", follow: "\u5B8C\u5168\u8FFD\u5F93" }, "edgeBar"),
    toggle("edgeIconStretch", "\u30A2\u30A4\u30B3\u30F3\u81EA\u4F53\u3092\u4F38\u7E2E\u3059\u308B", false, "edgeStretch"),
    number("edgeReturnTime", "\u5FA9\u5143\u6642\u9593", 430, 100, 1e3, "ms", 1, "edge"),
    number("edgeElasticity", "\u5FA9\u5143\u6642\u306E\u5F3E\u529B", 62, 0, 100, "%", 1, "edge"),
    number("edgeDamping", "\u5FA9\u5143\u6642\u306E\u63FA\u308C\u306E\u6E1B\u8870", 62, 0, 100, "%", 1, "edge")
  ] });
  var priorFields = sections.flatMap((section) => section.fields);
  sections.push({ id: "vertical", label: "\u7E26\u65B9\u5411\u306E\u4F38\u7E2E\u30FB\u4E0A\u4E0B\u8FFD\u5F93", fields: [
    toggle("verticalThickness", "\u30D0\u30FC\u306E\u7E26\u65B9\u5411\u306E\u4F38\u7E2E", false),
    number("verticalShrink", "\u6700\u5927\u53CE\u7E2E\u7387", 24, 0, 40, "%", 1, "verticalThickness"),
    number("verticalGrow", "\u6700\u5927\u81A8\u5F35\u7387", 119, 100, 140, "%", 1, "verticalThickness"),
    number("verticalSpeed", "\u6A2A\u65B9\u5411\u306E\u901F\u5EA6\u3068\u306E\u9023\u52D5", 52, 0, 100, "%", 1, "verticalHorizontal"),
    number("verticalAcceleration", "\u52A0\u901F\u30FB\u6E1B\u901F\u3078\u306E\u53CD\u5FDC", 46, 0, 100, "%", 1, "verticalHorizontal"),
    number("verticalEdge", "\u6A2A\u65B9\u5411\u306E\u4F38\u9577\u3068\u306E\u9023\u52D5", 52, 0, 100, "%", 1, "verticalHorizontal"),
    number("verticalPull", "\u4E0A\u4E0B\u306E\u5F15\u3063\u5F35\u308A\u3068\u306E\u9023\u52D5", 72, 0, 100, "%", 1, "verticalThickness"),
    choice("verticalAnchor", "\u539A\u307F\u304C\u5909\u308F\u308B\u57FA\u6E96\u4F4D\u7F6E", "center", { top: "\u4E0A\u7AEF", center: "\u4E2D\u592E", bottom: "\u4E0B\u7AEF" }, "verticalThickness"),
    number("verticalShapeTime", "\u30D0\u30FC\u3068\u30EC\u30F3\u30BA\u306E\u5F62\u72B6\u306E\u8FFD\u5F93\u6642\u9593", 120, 0, 500, "ms", 1, "verticalForm"),
    number("verticalShapeReturn", "\u30D0\u30FC\u5F62\u72B6\u306E\u5FA9\u5143\u6642\u9593", 430, 100, 1e3, "ms", 1, "verticalForm"),
    number("verticalShapeElasticity", "\u30D0\u30FC\u5F62\u72B6\u306E\u5FA9\u5143\u6642\u306E\u5F3E\u529B", 52, 0, 100, "%", 1, "verticalForm"),
    number("verticalShapeDamping", "\u30D0\u30FC\u5F62\u72B6\u306E\u5FA9\u5143\u6642\u306E\u6E1B\u8870", 66, 0, 100, "%", 1, "verticalForm"),
    toggle("verticalBar", "\u30D0\u30FC\u5168\u4F53\u306E\u4E0A\u4E0B\u8FFD\u5F93", false),
    toggle("verticalLens", "\u9078\u629E\u30EC\u30F3\u30BA\u306E\u4E0A\u4E0B\u8FFD\u5F93", false),
    number("verticalBarFollow", "\u30D0\u30FC\u5168\u4F53\u306E\u4E0A\u4E0B\u8FFD\u5F93\u7387", 56, 0, 100, "%", 1, "verticalBar"),
    number("verticalLensFollow", "\u9078\u629E\u30EC\u30F3\u30BA\u306E\u4E0A\u4E0B\u8FFD\u5F93\u7387", 92, 0, 100, "%", 1, "verticalLens"),
    number("verticalUp", "\u4E0A\u65B9\u5411\u3078\u306E\u6700\u5927\u79FB\u52D5\u91CF", 38, 0, 50, "px", 1, "verticalTranslation"),
    number("verticalDown", "\u4E0B\u65B9\u5411\u3078\u306E\u6700\u5927\u79FB\u52D5\u91CF", 18, 0, 50, "px", 1, "verticalTranslation"),
    number("verticalUpResistance", "\u4E0A\u65B9\u5411\u3078\u306E\u62B5\u6297", 41, 0, 100, "%", 1, "verticalEnabled"),
    number("verticalDownResistance", "\u4E0B\u65B9\u5411\u3078\u306E\u62B5\u6297", 56, 0, 100, "%", 1, "verticalEnabled"),
    number("verticalStart", "\u4E0A\u4E0B\u306E\u53CD\u5FDC\u958B\u59CB\u8DDD\u96E2", 5, 0, 30, "px", 1, "verticalEnabled"),
    number("verticalLag", "\u4E0A\u4E0B\u8FFD\u5F93\u306E\u9045\u308C", 58, 0, 200, "ms", 1, "verticalTranslation"),
    toggle("verticalDiagonal", "\u659C\u3081\u65B9\u5411\u3078\u306E\u8FFD\u5F93", true, "verticalEnabled"),
    choice("verticalContent", "\u30A2\u30A4\u30B3\u30F3\u30FB\u6587\u5B57\u306E\u4F4D\u7F6E\u3078\u306E\u5F71\u97FF", "partial", { fixed: "\u306A\u3057", partial: "\u90E8\u5206\u7684", follow: "\u5B8C\u5168\u8FFD\u5F93" }, "verticalOuter"),
    toggle("verticalContentStretch", "\u30A2\u30A4\u30B3\u30F3\u30FB\u6587\u5B57\u81EA\u4F53\u306E\u4F38\u7E2E", false, "verticalThickness"),
    number("verticalBarReturn", "\u30D0\u30FC\u306E\u5FA9\u5143\u6642\u9593", 460, 100, 1e3, "ms", 1, "verticalBar"),
    number("verticalBarElasticity", "\u30D0\u30FC\u306E\u5FA9\u5143\u6642\u306E\u5F3E\u529B", 55, 0, 100, "%", 1, "verticalBar"),
    number("verticalBarDamping", "\u30D0\u30FC\u306E\u5FA9\u5143\u6642\u306E\u6E1B\u8870", 60, 0, 100, "%", 1, "verticalBar"),
    number("verticalLensReturn", "\u30EC\u30F3\u30BA\u306E\u5FA9\u5143\u6642\u9593", 370, 100, 1e3, "ms", 1, "verticalLensMotion"),
    number("verticalLensElasticity", "\u30EC\u30F3\u30BA\u306E\u5FA9\u5143\u6642\u306E\u5F3E\u529B", 69, 0, 100, "%", 1, "verticalLensMotion"),
    number("verticalLensDamping", "\u30EC\u30F3\u30BA\u306E\u5FA9\u5143\u6642\u306E\u6E1B\u8870", 58, 0, 100, "%", 1, "verticalLensMotion")
  ] });
  var versionFourFields = sections.flatMap((section) => section.fields);
  var formOptions = (group, fields2) => fields2.map((field) => ({ ...field, group }));
  sections.push({ id: "verticalForm", label: "\u7E26\u6A2A\u306E\u9023\u52D5\u5909\u5F62\uFF08\u53C2\u8003\u52D5\u753B\uFF09", fields: [
    toggle("verticalForm", "\u4E0A\u4E0B\u64CD\u4F5C\u3067\u7E26\u6A2A\u306E\u6BD4\u7387\u3092\u5909\u5F62\u3055\u305B\u308B", false),
    ...formOptions("formBar", [
      number("formUpNarrow", "\u4E0A\u3078\u5F15\u3044\u305F\u3068\u304D\u306E\u6A2A\u5E45\u53CE\u7E2E\u7387", 5.8, 0, 20, "%", 0.1, "verticalFormOnly"),
      number("formUpTall", "\u4E0A\u3078\u5F15\u3044\u305F\u3068\u304D\u306E\u7E26\u65B9\u5411\u4F38\u9577\u7387", 12, 0, 30, "%", 0.1, "verticalFormOnly"),
      number("formDownWide", "\u4E0B\u3078\u5F15\u3044\u305F\u3068\u304D\u306E\u6A2A\u5E45\u4F38\u9577\u7387", 5.6, 0, 20, "%", 0.1, "verticalFormOnly"),
      number("formDownShort", "\u4E0B\u3078\u5F15\u3044\u305F\u3068\u304D\u306E\u7E26\u65B9\u5411\u53CE\u7E2E\u7387", 3, 0, 30, "%", 0.1, "verticalFormOnly"),
      number("formBarShift", "\u30D0\u30FC\u5168\u4F53\u306E\u4E0A\u4E0B\u79FB\u52D5\u91CF", 10, 0, 20, "px", 1, "formBarShift"),
      number("formAreaLink", "\u7E26\u6A2A\u306E\u5909\u5F62\u9023\u52D5\u7387", 22, 0, 100, "%", 1, "verticalFormOnly"),
      number("formMaximum", "\u7E26\u6A2A\u305D\u308C\u305E\u308C\u306E\u6700\u5927\u5909\u5F62\u91CF", 18, 0, 30, "%", 1, "verticalFormOnly"),
      toggle("formReverse", "\u4E0A\u5F15\u304D\u3068\u4E0B\u5F15\u304D\u306E\u5F62\u72B6\u3092\u53CD\u8EE2", false, "verticalFormOnly"),
      number("formRebound", "\u5FA9\u5143\u6642\u306E\u53CD\u52D5", 22, 0, 100, "%", 1, "verticalFormOnly")
    ]),
    ...formOptions("formLens", [
      number("formLensWidth", "\u4E0A\u4E0B\u64CD\u4F5C\u6642\u306E\u6A2A\u65B9\u5411\u306E\u5909\u5F62\u7387", 23, 0, 35, "%", 1, "verticalFormOnly"),
      number("formLensHeight", "\u4E0A\u4E0B\u64CD\u4F5C\u6642\u306E\u7E26\u65B9\u5411\u306E\u5909\u5F62\u7387", 16, 0, 35, "%", 1, "verticalFormOnly"),
      number("formLensLink", "\u5916\u5074\u306E\u30D0\u30FC\u3068\u306E\u5F62\u72B6\u306E\u9023\u52D5\u7387", 24, 0, 100, "%", 1, "verticalFormOnly"),
      number("formLensResistance", "\u30EC\u30F3\u30BA\u306E\u4E0A\u4E0B\u64CD\u4F5C\u3078\u306E\u62B5\u6297", 34, 0, 100, "%", 1, "verticalFormOnly")
    ]),
    ...formOptions("formContent", [
      number("formContentSpacing", "\u30BF\u30D6\u540C\u58EB\u306E\u9593\u9694\u306E\u9023\u52D5\u7387", 88, 0, 100, "%", 1, "verticalFormOnly"),
      number("formIconPosition", "\u30A2\u30A4\u30B3\u30F3\u306E\u4E0A\u4E0B\u4F4D\u7F6E\u306E\u9023\u52D5\u7387", 84, 0, 100, "%", 1, "verticalFormOnly"),
      number("formLabelPosition", "\u30E9\u30D9\u30EB\u306E\u4E0A\u4E0B\u4F4D\u7F6E\u306E\u9023\u52D5\u7387", 76, 0, 100, "%", 1, "verticalFormOnly"),
      number("formIconScale", "\u30A2\u30A4\u30B3\u30F3\u81EA\u4F53\u306E\u4F38\u7E2E\u7387", 58, 0, 100, "%", 1, "verticalFormOnly"),
      number("formLabelScale", "\u30E9\u30D9\u30EB\u81EA\u4F53\u306E\u4F38\u7E2E\u7387", 21, 0, 100, "%", 1, "verticalFormOnly")
    ])
  ] });
  var fields = sections.flatMap((section) => section.fields);
  var defaults = Object.freeze(Object.fromEntries([
    ...fields.map((field) => [field.key, field.value]),
    ["theme", "light"]
  ]));
  var presets = {
    recommended: { label: "\u5C48\u6298\u91CD\u8996\uFF08\u521D\u671F\u5024\uFF09", settings: defaults },
    clear: { label: "\u900F\u660E\u611F\u91CD\u8996", settings: { ...defaults, glassTransparency: 84, glassBlur: 2.5, glassRefraction: 47, lensTransparency: 76, shadow: 15 } },
    readable: { label: "\u8996\u8A8D\u6027\u91CD\u8996", settings: { ...defaults, glassTransparency: 38, glassBlur: 18, glassRefraction: 35, lensTransparency: 44, shadow: 27 } }
  };
  function springParameters(duration, elasticity, damping) {
    const omega = 7 / Math.max(0.05, duration / 1e3);
    return { stiffness: omega ** 2, damping: 2 * omega * (0.88 - elasticity * 55e-4 + damping * 35e-4) };
  }
  function originalDerived(settings2, unitFields) {
    return {
      units: Object.fromEntries(unitFields.filter((field) => field.unit).map((field) => [field.key, field.unit])),
      tabSpring: springParameters(settings2.switchTime, settings2.elasticity, settings2.damping),
      releaseSpring: springParameters(settings2.releaseTime, settings2.elasticity, settings2.damping),
      selectionSpring: springParameters(settings2.selectionTime, settings2.selectionElasticity, 74),
      returnSpring: springParameters(settings2.returnMode === "custom" ? settings2.returnTime : settings2.selectionTime, settings2.selectionElasticity, 74),
      outerDisplacement: settings2.glassRefraction * 0.45 * (0.55 + settings2.glassThickness / 100),
      lensDisplacement: settings2.lensRefraction * 0.34 * (0.55 + settings2.lensThickness / 100),
      followPerSecond: 5 + settings2.follow * 0.48
    };
  }
  function earlierDerived(settings2, unitFields) {
    return {
      ...originalDerived(settings2, unitFields),
      edgeSpring: springParameters(settings2.edgeReturnTime, settings2.edgeElasticity, settings2.edgeDamping),
      edgeResistanceLength: 12 + settings2.edgeResistance * 0.8,
      outsideLensDisplacement: settings2.lensOutsideRefraction * 0.34 * (0.55 + settings2.lensThickness / 100)
    };
  }
  function verticalDerived(settings2, unitFields) {
    return {
      ...earlierDerived(settings2, unitFields),
      verticalShapeSpring: springParameters(settings2.verticalShapeReturn, settings2.verticalShapeElasticity, settings2.verticalShapeDamping),
      verticalBarSpring: springParameters(settings2.verticalBarReturn, settings2.verticalBarElasticity, settings2.verticalBarDamping),
      verticalLensSpring: springParameters(settings2.verticalLensReturn, settings2.verticalLensElasticity, settings2.verticalLensDamping)
    };
  }
  function derivedSettings(settings2) {
    return verticalDerived(settings2, fields);
  }

  // ui-lab/bottom-bar/renderer/motion.mjs
  var clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
  var mix = (from, to, progress) => from + (to - from) * progress;
  var ease = (progress) => progress * progress * (3 - 2 * progress);
  function rubberBand(distance, start, resistance) {
    const excess = Math.max(0, Math.abs(distance) - start);
    return Math.sign(distance) * excess / (excess + 12 + resistance * 0.8);
  }
  function channel(value) {
    return { value, target: value, from: value, start: 0, duration: 0, velocity: 0 };
  }
  function aim(channel2, target, duration, now, retarget = false) {
    if (channel2.target === target && !retarget) return;
    Object.assign(channel2, { from: channel2.value, target, start: now, duration });
    if (!duration) Object.assign(channel2, { value: target, velocity: 0 });
  }
  function update(channel2, now, dt, mode, elasticity, damping) {
    if (!channel2.duration || channel2.value === channel2.target && !channel2.velocity) return;
    const { target, value, duration, velocity } = channel2;
    if (mode === "spring") {
      const spring = springParameters(duration, elasticity, damping);
      const decay = spring.damping / 2;
      const discriminant = spring.stiffness - decay ** 2;
      const frequency = Math.sqrt(Math.abs(discriminant));
      const angle = frequency * dt;
      const cosine = discriminant < 0 ? Math.cosh(angle) : Math.cos(angle);
      const sine = frequency < 1e-6 ? dt : (discriminant < 0 ? Math.sinh(angle) : Math.sin(angle)) / frequency;
      const offset = value - target;
      const attenuation = Math.exp(-decay * dt);
      channel2.value = target + attenuation * (offset * cosine + (velocity + decay * offset) * sine);
      channel2.velocity = attenuation * (velocity * cosine - (decay * velocity + spring.stiffness * offset) * sine);
      if (Math.abs(channel2.value - target) < 4e-4 && Math.abs(channel2.velocity) < 8e-3) Object.assign(channel2, { value: target, velocity: 0 });
    } else {
      const progress = clamp((now - channel2.start) / duration);
      channel2.value = mix(channel2.from, target, mode === "linear" ? progress : ease(progress));
      channel2.velocity = (channel2.value - value) / dt;
    }
  }
  var verticalChannels = [
    ["bar", "verticalBarReturn", "verticalBarElasticity", "verticalBarDamping"],
    ["lens", "verticalLensReturn", "verticalLensElasticity", "verticalLensDamping"],
    ["shape", "verticalShapeReturn", "verticalShapeElasticity", "verticalShapeDamping"],
    ["formWidth", "verticalShapeReturn", "verticalShapeElasticity", "verticalShapeDamping"],
    ["formHeight", "verticalShapeReturn", "verticalShapeElasticity", "verticalShapeDamping"],
    ["formLensWidth", "verticalLensReturn", "verticalLensElasticity", "verticalLensDamping"],
    ["formLensHeight", "verticalLensReturn", "verticalLensElasticity", "verticalLensDamping"]
  ];
  function coupledFormTargets(pull, lensPull, settings2) {
    const direction = settings2.formReverse ? -1 : 1;
    const barPull = pull * direction, localLensPull = lensPull * direction;
    const vertical = barPull * (barPull >= 0 ? settings2.formUpTall : settings2.formDownShort) / 100;
    const directWidth = -barPull * (barPull >= 0 ? settings2.formUpNarrow : settings2.formDownWide) / 100;
    const areaWidth = 1 / (1 + vertical) - 1;
    const limit = settings2.formMaximum / 100;
    const width = clamp(mix(directWidth, areaWidth, settings2.formAreaLink / 100), -Math.min(0.2, limit), Math.min(0.2, limit));
    const height = clamp(vertical, -limit, limit);
    const lensLink = settings2.formLensLink / 100;
    return {
      formWidth: width,
      formHeight: height,
      formLensWidth: mix(-localLensPull * settings2.formLensWidth / 100, width, lensLink),
      formLensHeight: mix(localLensPull * settings2.formLensHeight / 100, height, lensLink)
    };
  }
  function springFollow(state, target, duration, now, seconds, velocityLimit) {
    if (!duration) {
      const velocity = clamp((target - state.value) / seconds, -velocityLimit, velocityLimit);
      Object.assign(state, { target, value: target, velocity, duration: 0 });
      return;
    }
    state.target = target;
    state.duration = duration;
    update(state, now, seconds, "spring", 8, 52);
  }
  var GlassMotion = class {
    constructor(settings2, startTab = 0, reduced = false) {
      this.settings = settings2;
      this.reduced = reduced;
      this.horizontalRoom = Infinity;
      this.reset(startTab);
    }
    get settings() {
      return this.config;
    }
    set settings(config) {
      this.config = config;
      this.bookmarkStyles = config.bookmarkCustom ? { add: bookmarkStyle(config, "add"), remove: bookmarkStyle(config, "remove") } : null;
    }
    reset(tab, scrollY = 0) {
      this.time = 0;
      this.tab = tab;
      this.pointer = null;
      this.x = channel(tab);
      this.pressure = channel(1);
      this.stretch = channel(0);
      this.dragAmount = channel(0);
      this.edge = channel(0);
      this.vertical = Object.fromEntries(verticalChannels.map(([key]) => [key, channel(0)]));
      this.bookmarks = { add: channel(0), remove: channel(0) };
      this.mode = channel(0);
      this.scroll = channel(0);
      this.scrollY = scrollY;
      this.lastScroll = 0;
      this.scrollDirection = 0;
      this.scrollDistance = 0;
      this.count = 0;
      this.previousCount = 0;
      this.countStart = -Infinity;
      this.transitionStyle = this.settings.transition;
    }
    select(index) {
      if (this.tab === index && this.pointer) return;
      this.tab = index;
      if (!this.pointer?.dragging) this.aimTab(index, this.settings.switchTime);
    }
    aimTab(index, duration, retarget = false, easing = null) {
      if (this.x.target === index && !retarget) return;
      this.x.easing = easing;
      aim(this.x, index, this.reduced ? 0 : duration, this.time, retarget);
    }
    press(index, position = index, waitForTap = false) {
      if (this.pointer) this.release(false);
      this.pointer = { index, start: position, position, beyond: 0, up: 0, xTravel: 0, time: this.time, dragging: false, verticalGesture: false, waitForTap };
      if (!waitForTap) {
        this.aimTab(index, this.settings.switchTime);
        aim(this.pressure, this.reduced ? 1 : this.settings.pressScale / 100, this.settings.pressTime, this.time);
      }
      this.restoreScroll();
    }
    get verticalEnabled() {
      const s = this.settings;
      return !this.reduced && (s.verticalBar || s.verticalLens || s.verticalThickness || s.verticalForm);
    }
    move(position, beyond = 0, up = 0, xTravel) {
      const pointer = this.pointer;
      if (!pointer) return;
      const s = this.settings;
      if (this.verticalEnabled) {
        pointer.up = up;
        pointer.xTravel = Math.abs(xTravel ?? (position - pointer.start) * 90);
        const held = s.hold && this.time - pointer.time >= s.holdTime;
        const movable = s.verticalBar || s.verticalLens || s.verticalForm || s.verticalThickness && s.verticalPull > 0;
        if (movable && (s.drag || held) && Math.abs(up) > s.verticalStart + (held ? 0 : 4)) pointer.verticalGesture = true;
        const keepHorizontalTracking = pointer.dragging && s.verticalDiagonal;
        if (!keepHorizontalTracking && Math.abs(up) > s.verticalStart && pointer.xTravel < Math.max(5, Math.abs(up) * (s.verticalDiagonal ? 0.28 : 1))) return;
      }
      if (!s.drag) return;
      const movedHorizontally = pointer.waitForTap && xTravel !== void 0 ? Math.abs(xTravel) > 8 : Math.abs(position - pointer.start) > 0.055;
      if (!pointer.dragging && movedHorizontally) {
        pointer.dragging = true;
        if (pointer.waitForTap) {
          pointer.waitForTap = false;
          aim(this.pressure, s.pressScale / 100, s.pressTime, this.time);
        }
        aim(this.dragAmount, 1, this.reduced ? 0 : this.settings.pressTime, this.time);
      }
      pointer.position = position;
      pointer.beyond = beyond;
    }
    release(commit = true) {
      const pointer = this.pointer;
      if (!pointer) return this.tab;
      this.pointer = null;
      const index = commit && (pointer.dragging || !pointer.verticalGesture) ? pointer.dragging ? Math.round(clamp(pointer.position, 0, 3)) : pointer.index : this.tab;
      this.tab = index;
      if (commit && pointer.waitForTap && !pointer.verticalGesture) {
        const duration = Math.max(this.settings.switchTime, Math.abs(this.x.value - index) * 112 + 48);
        this.aimTab(index, duration, true, "ease");
      } else {
        this.aimTab(index, this.settings.releaseTime, pointer.dragging);
      }
      aim(this.pressure, 1, this.reduced ? 0 : this.settings.releaseTime, this.time);
      aim(this.stretch, 0, this.reduced ? 0 : this.settings.releaseTime, this.time, pointer.dragging);
      aim(this.dragAmount, 0, this.reduced ? 0 : this.settings.releaseTime, this.time);
      aim(this.edge, 0, this.reduced ? 0 : this.settings.edgeElastic ? this.settings.edgeReturnTime : this.settings.releaseTime, this.time, pointer.dragging);
      for (const [key, duration] of verticalChannels) {
        const state = this.vertical[key];
        if (commit && this.settings.verticalForm && key.startsWith("form")) {
          state.velocity -= state.value * this.settings.formRebound / 100 * 12;
        }
        if (state.value || state.velocity || state.target) aim(state, 0, this.reduced ? 0 : this.settings[duration], this.time, true);
      }
      return index;
    }
    advanceVertical(seconds, previousVelocity) {
      const s = this.settings;
      const p = this.pointer;
      if (!this.verticalEnabled) {
        for (const [key] of verticalChannels) if (this.vertical[key].value || this.vertical[key].target || this.vertical[key].velocity) {
          aim(this.vertical[key], 0, 0, this.time, true);
        }
        return;
      }
      const engaged = this.verticalEnabled && p && (p.dragging || p.verticalGesture || s.hold && this.time - p.time >= s.holdTime);
      if (!engaged) {
        for (const [key, , elasticity, damping] of verticalChannels) update(this.vertical[key], this.time, seconds, "spring", s[elasticity], s[damping]);
        return;
      }
      const up = s.verticalDiagonal || Math.abs(p.up) >= p.xTravel ? p.up : 0;
      if (Math.abs(up) > s.verticalStart && (s.verticalBar || s.verticalLens || s.verticalForm || s.verticalThickness && s.verticalPull)) p.verticalGesture = true;
      const pull = rubberBand(up, s.verticalStart, up >= 0 ? s.verticalUpResistance : s.verticalDownResistance);
      const lensPull = s.verticalForm ? rubberBand(up, s.verticalStart, s.formLensResistance) : pull;
      const axisLimit = up >= 0 ? s.verticalUp : s.verticalDown;
      const barOffset = pull * (s.verticalForm ? s.formBarShift : axisLimit);
      springFollow(this.vertical.bar, s.verticalBar ? barOffset * s.verticalBarFollow / 100 : 0, s.verticalLag * 3.1, this.time, seconds, 1e3);
      springFollow(this.vertical.lens, s.verticalLens ? lensPull * axisLimit * s.verticalLensFollow / 100 : 0, s.verticalLag * 2.65, this.time, seconds, 1e3);
      const velocity = p.dragging ? this.x.velocity : 0;
      const speed = Math.abs(velocity);
      const speedChange = previousVelocity * velocity < 0 ? -speed - Math.abs(previousVelocity) : speed - Math.abs(previousVelocity);
      const accelerating = clamp(speedChange / seconds / 110, -1, 1);
      const edgeGrowth = s.edgeElastic && ["stretch", "squash", "both"].includes(s.edgePattern) ? Math.min(this.horizontalRoom, Math.abs(this.edge.value) * s.edgeForce / 100 * s.edgeExtension) : 0;
      const drive = clamp(((s.verticalForm ? 0 : Math.abs(pull) * s.verticalPull) - clamp(speed / 10) * s.verticalSpeed - accelerating * s.verticalAcceleration - edgeGrowth / 40 * s.verticalEdge) / 100, -1, 1);
      const shape = s.verticalThickness ? drive * (drive < 0 ? s.verticalShrink / 100 : s.verticalGrow / 100 - 1) : 0;
      springFollow(this.vertical.shape, shape, s.verticalShapeTime * 2.2, this.time, seconds, 5);
      if (s.verticalForm) {
        for (const [key, target] of Object.entries(coupledFormTargets(pull, lensPull, s))) {
          const time = s.verticalShapeTime * (key.startsWith("formLens") ? 1.85 : 2.2);
          springFollow(this.vertical[key], target, time, this.time, seconds, 5);
        }
      }
    }
    pressBookmark(action, enabled) {
      const style = this.bookmarkStyles?.[action];
      if (!style || !enabled || !this.mode.target) return;
      if (style.press !== "none" || style.background === "glass" && style.pressGloss) {
        aim(this.bookmarks[action], 1, this.reduced ? 0 : style.pressTime, this.time);
      }
    }
    releaseBookmark(action) {
      const style = this.bookmarkStyles?.[action];
      aim(this.bookmarks[action], 0, this.reduced ? 0 : style?.releaseTime ?? 0, this.time);
    }
    setMode(selecting) {
      const target = selecting ? 1 : 0;
      if (this.mode.target === target) return;
      if (this.pointer) this.release(false);
      if (!selecting) for (const action of Object.keys(this.bookmarks)) this.releaseBookmark(action);
      const customReturn = !selecting && this.settings.returnMode === "custom";
      this.transitionStyle = customReturn ? this.settings.returnTransition : this.settings.transition;
      aim(this.mode, target, this.reduced ? 0 : customReturn ? this.settings.returnTime : this.settings.selectionTime, this.time);
      if (selecting && this.settings.selectionScroll === "fixed") this.restoreScroll();
    }
    setCount(value) {
      if (value === this.count) return;
      if (this.countProgress >= 0.4) this.previousCount = this.count;
      this.count = value;
      this.countStart = this.time;
    }
    restoreScroll() {
      aim(this.scroll, 0, this.reduced ? 0 : this.settings.showTime, this.time);
      this.scrollDistance = 0;
    }
    moveScroll(y) {
      const delta = y - this.scrollY;
      this.scrollY = y;
      if (Math.abs(delta) < 0.5) return;
      this.lastScroll = this.time;
      if (this.settings.scrollMode === "fixed" || this.mode.target && this.settings.selectionScroll === "fixed" || y <= 2) {
        this.restoreScroll();
        return;
      }
      const direction = Math.sign(delta);
      this.scrollDistance = direction === this.scrollDirection ? this.scrollDistance + Math.abs(delta) : Math.abs(delta);
      this.scrollDirection = direction;
      if (direction > 0 && this.scrollDistance >= this.settings.hideDistance) aim(this.scroll, 1, this.reduced ? 0 : this.settings.hideTime, this.time);
      if (direction < 0 && this.scrollDistance >= this.settings.showDistance) this.restoreScroll();
    }
    advance(targetTime) {
      const s = this.settings;
      while (this.time + 1e-4 < targetTime) {
        const millis = Math.min(1e3 / 240, targetTime - this.time);
        const seconds = millis / 1e3;
        this.time += millis;
        const previousVelocity = this.pointer?.dragging ? this.x.velocity : 0;
        if (this.pointer) {
          const { dragging, position, beyond, time } = this.pointer;
          if (!this.reduced && s.hold && this.time - time >= s.holdTime) {
            if (this.pointer.waitForTap) {
              this.pointer.waitForTap = false;
              if (!this.pointer.verticalGesture) this.aimTab(this.pointer.index, s.switchTime);
            }
            aim(this.pressure, s.holdScale / 100, s.pressTime, this.time);
          }
          if (dragging) {
            const adjustableEdge = s.edgeElastic || s.lensOverhang;
            const target = adjustableEdge ? clamp(position, 0, 3) : clamp(position, -0.2, 3.2);
            const rate = 5 + s.follow * 0.48;
            this.x.value = mix(this.x.value, target, 1 - Math.exp(-rate * seconds));
            this.x.velocity = (target - this.x.value) * rate;
            this.stretch.value = this.reduced ? 0 : clamp(this.x.velocity / 12, -1, 1) * s.stretch / 100;
            const pull = adjustableEdge && !this.reduced ? rubberBand(beyond, s.edgeElastic ? s.edgeStart : 0, s.edgeResistance) : 0;
            const edgeRate = 15 + s.follow * 0.21;
            this.edge.value = mix(this.edge.value, pull, 1 - Math.exp(-edgeRate * seconds));
            this.edge.velocity = (pull - this.edge.value) * edgeRate;
          }
        }
        if (s.autoRestore && this.scroll.target && this.time - this.lastScroll >= s.restoreDelay) this.restoreScroll();
        if (!this.pointer?.dragging) update(this.x, this.time, seconds, this.x.easing ?? s.motion, s.elasticity, s.damping);
        update(this.pressure, this.time, seconds, this.pointer && s.motion === "spring" ? "ease" : s.motion, s.elasticity, s.damping);
        if (!this.pointer?.dragging) update(this.stretch, this.time, seconds, s.motion, s.elasticity, s.damping);
        update(this.dragAmount, this.time, seconds, "ease", 0, 0);
        if (!this.pointer?.dragging) update(this.edge, this.time, seconds, "spring", s.edgeElasticity, s.edgeDamping);
        if (this.verticalEnabled || verticalChannels.some(([key]) => this.vertical[key].duration)) this.advanceVertical(seconds, previousVelocity);
        for (const action of Object.keys(this.bookmarks)) {
          const press = this.bookmarks[action];
          update(press, this.time, seconds, press.target ? "ease" : "spring", this.bookmarkStyles?.[action].elasticity ?? 50, 70);
        }
        update(this.mode, this.time, seconds, this.transitionStyle === "morph" && s.selectionElasticity ? "spring" : "ease", s.selectionElasticity, 74);
        update(this.scroll, this.time, seconds, "ease", 0, 0);
      }
    }
    get countProgress() {
      if (this.reduced || this.settings.countMotion === "instant") return 1;
      return ease(clamp((this.time - this.countStart) / this.settings.countTime));
    }
    get glidingTab() {
      return this.x.easing === "ease" && this.x.value !== this.x.target;
    }
    get moving() {
      return Boolean(this.pointer) || this.countProgress < 1 || [this.x, this.pressure, this.stretch, this.dragAmount, this.edge, this.mode, this.scroll, this.bookmarks.add, this.bookmarks.remove].some((c) => Math.abs(c.target - c.value) > 4e-4 || Math.abs(c.velocity) > 8e-3) || verticalChannels.some(([key]) => Math.abs(this.vertical[key].value) > 4e-4 || Math.abs(this.vertical[key].velocity) > 8e-3) || this.scroll.target && this.settings.autoRestore;
    }
  };

  // ui-lab/bottom-bar/renderer/backdrop.mjs
  var transparent = (color2) => !color2 || color2 === "transparent" || /^rgba\(/.test(color2) && /,\s*0(?:\.0+)?\s*\)$/.test(color2) || /\/\s*0(?:\.0+)?%?\s*\)$/.test(color2);
  var intersects = (a, b) => a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom;
  function splitLayers(value) {
    const layers = [];
    let depth = 0, start = 0;
    for (let i = 0; i < value.length; i++) {
      if (value[i] === "(") depth++;
      if (value[i] === ")") depth--;
      if (!depth && value[i] === ",") {
        layers.push(value.slice(start, i).trim());
        start = i + 1;
      }
    }
    layers.push(value.slice(start).trim());
    return layers;
  }
  function stops(gradient, colors, length) {
    var _a, _b;
    const stops2 = colors.map((value) => {
      const match = value.match(/\s+(-?[\d.]+)(%|px)$/);
      return { color: match ? value.slice(0, match.index) : value, at: match ? +match[1] / (match[2] === "%" ? 100 : length) : null };
    });
    if (!stops2.length) return;
    (_a = stops2[0]).at ?? (_a.at = 0);
    (_b = stops2.at(-1)).at ?? (_b.at = 1);
    for (let index = 0; index < stops2.length; ) {
      const from = index++;
      while (stops2[index]?.at === null) index++;
      for (let offset = from + 1; offset < index; offset++) stops2[offset].at = stops2[from].at + (stops2[index].at - stops2[from].at) * (offset - from) / (index - from);
    }
    for (const { color: color2, at } of stops2) gradient.addColorStop(Math.max(0, Math.min(1, at)), color2);
  }
  function paintBackground(context, style, rect, stats) {
    const { left, top, width, height } = rect;
    const centerX = left + width / 2, centerY = top + height / 2;
    if (!transparent(style.backgroundColor)) {
      context.fillStyle = style.backgroundColor;
      context.fillRect(left, top, width, height);
      stats.boxes++;
    }
    for (const layer of splitLayers(style.backgroundImage).reverse()) {
      if (layer === "none") continue;
      const parsed = layer.match(/^(linear|radial)-gradient\((.+)\)$/s);
      if (!parsed) {
        stats.skipped++;
        continue;
      }
      const parts = splitLayers(parsed[2]);
      let gradient, length;
      if (parsed[1] === "linear") {
        const directions = { "to top": 0, "to right": 90, "to bottom": 180, "to left": 270 };
        const descriptor = parts[0];
        const angle = descriptor.endsWith("deg") ? Number(descriptor.slice(0, -3)) : directions[descriptor];
        if (Number.isFinite(angle)) parts.shift();
        const radians = (angle ?? 180) * Math.PI / 180;
        const x = Math.sin(radians), y = -Math.cos(radians);
        length = Math.abs(x) * width + Math.abs(y) * height;
        gradient = context.createLinearGradient(centerX - x * length / 2, centerY - y * length / 2, centerX + x * length / 2, centerY + y * length / 2);
      } else {
        const descriptor = parts[0];
        const position = descriptor.match(/at\s+([\d.]+)%\s+([\d.]+)%/);
        const x = position ? left + width * +position[1] / 100 : centerX;
        const y = position ? top + height * +position[2] / 100 : centerY;
        if (/^(at |circle|ellipse|farthest|closest|[\d.]+(?:px|%))/.test(descriptor)) parts.shift();
        length = Math.hypot(Math.max(x - left, left + width - x), Math.max(y - top, top + height - y));
        gradient = context.createRadialGradient(x, y, 0, x, y, length);
      }
      try {
        stops(gradient, parts, Math.max(1, length));
        context.fillStyle = gradient;
        context.fillRect(left, top, width, height);
        stats.boxes++;
      } catch {
        stats.skipped++;
      }
    }
  }
  function clipBox(context, rect, style) {
    const radius = [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomRightRadius, style.borderBottomLeftRadius].map((value) => Math.min(rect.width / 2, rect.height / 2, parseFloat(value) * (value.endsWith("%") ? rect.height / 100 : 1) || 0));
    context.beginPath();
    context.roundRect(rect.left, rect.top, rect.width, rect.height, radius);
    context.clip();
  }
  function paintBorder(context, style, rect) {
    const { left, top, right, bottom, width, height } = rect;
    const sides = [
      ["Top", left, top, width, 0],
      ["Right", right, top, 0, height],
      ["Bottom", left, bottom, width, 0],
      ["Left", left, top, 0, height]
    ];
    for (const [side, x, y, w, h] of sides) {
      const size = parseFloat(style[`border${side}Width`]);
      const color2 = style[`border${side}Color`];
      if (size > 0 && !transparent(color2)) {
        context.fillStyle = color2;
        context.fillRect(side === "Right" ? x - size : x, side === "Bottom" ? y - size : y, w || size, h || size);
      }
    }
  }
  function paintText(context, range, text, style, band, stats) {
    const value = text.data;
    if (!value.trim()) return;
    range.selectNodeContents(text);
    const lines = Array.from(range.getClientRects());
    if (!lines.some((line) => intersects(line, band))) return;
    context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    context.fillStyle = style.color;
    context.textBaseline = "middle";
    context.textAlign = "left";
    if ("letterSpacing" in context) context.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
    const draw = (content, rect) => {
      if (rect.width > 0 && content.trim() && intersects(rect, band)) {
        context.fillText(content.replace(/\s+/g, " "), rect.left, (rect.top + rect.bottom) / 2, rect.width);
        stats.text++;
      }
    };
    if (lines.length === 1) {
      draw(value.trimStart(), lines[0]);
      return;
    }
    let lineStart = 0, previous;
    for (let offset = 0; offset < value.length; offset++) {
      range.setStart(text, offset);
      range.setEnd(text, offset + 1);
      const glyph = range.getBoundingClientRect();
      if (!glyph.width) continue;
      if (previous && Math.abs(glyph.top - previous.top) > 1) {
        range.setStart(text, lineStart);
        range.setEnd(text, offset);
        draw(value.slice(lineStart, offset).trim(), range.getBoundingClientRect());
        lineStart = offset;
      }
      previous = glyph;
    }
    range.setStart(text, lineStart);
    range.setEnd(text, value.length);
    draw(value.slice(lineStart).trim(), range.getBoundingClientRect());
  }
  function paintIcon(context, svg, rect) {
    const view = svg.viewBox.baseVal;
    if (!view.width || !view.height) return;
    context.save();
    context.translate(rect.left, rect.top);
    context.scale(rect.width / view.width, rect.height / view.height);
    context.translate(-view.x, -view.y);
    for (const element of svg.querySelectorAll("path, line, rect, circle, polyline, polygon")) {
      const style = getComputedStyle(element);
      const n = (name) => Number(element.getAttribute(name)) || 0;
      let path;
      if (element.localName === "path") path = new Path2D(element.getAttribute("d") || "");
      else {
        path = new Path2D();
        if (element.localName === "circle") path.arc(n("cx"), n("cy"), n("r"), 0, Math.PI * 2);
        if (element.localName === "rect") path.roundRect(n("x"), n("y"), n("width"), n("height"), n("rx"));
        if (element.localName === "line") {
          path.moveTo(n("x1"), n("y1"));
          path.lineTo(n("x2"), n("y2"));
        }
        if (element.localName === "polyline" || element.localName === "polygon") {
          Array.from(element.points).forEach(({ x, y }, index) => index ? path.lineTo(x, y) : path.moveTo(x, y));
          if (element.localName === "polygon") path.closePath();
        }
      }
      if (style.fill !== "none" && !style.fill.startsWith("url(")) {
        context.fillStyle = style.fill;
        context.fill(path);
      }
      if (style.stroke !== "none" && !style.stroke.startsWith("url(")) {
        context.strokeStyle = style.stroke;
        context.lineWidth = parseFloat(style.strokeWidth);
        context.lineCap = style.strokeLinecap;
        context.lineJoin = style.strokeLinejoin;
        context.stroke(path);
      }
    }
    context.restore();
  }
  function paintElement(context, range, element, band, stats, enteringScreen) {
    if (element.hidden || element.matches("[data-lab-backdrop-exclude], .lab-glass-dock, dialog, template, script, .screen:not(.is-active)")) return;
    const rect = element.getBoundingClientRect();
    if (!intersects(rect, band) && rect.width && rect.height) return;
    const style = getComputedStyle(element);
    const opacity = element === enteringScreen ? 1 : Number(style.opacity);
    if (style.display === "none" || style.visibility === "hidden" || opacity === 0) return;
    context.save();
    context.globalAlpha *= opacity;
    if (rect.width && rect.height) {
      context.save();
      clipBox(context, rect, style);
      paintBackground(context, style, rect, stats);
      paintBorder(context, style, rect);
      context.restore();
    }
    if (element.localName === "svg") paintIcon(context, element, rect);
    else if (element.localName === "img" && element.complete && element.naturalWidth) {
      const url = new URL(element.currentSrc || element.src, location.href);
      if (url.origin === location.origin && /^https?:$/.test(url.protocol)) context.drawImage(element, rect.left, rect.top, rect.width, rect.height);
      else stats.skipped++;
    } else {
      if (/(hidden|clip|auto|scroll)/.test(`${style.overflowX} ${style.overflowY}`) && rect.width && rect.height) clipBox(context, rect, style);
      for (const child of element.childNodes) {
        if (child.nodeType === 1) paintElement(context, range, child, band, stats, enteringScreen);
        else if (child.nodeType === 3) paintText(context, range, child, style, band, stats);
      }
    }
    context.restore();
  }
  function paintBackdrop(canvas, source, grid, band, scale, enteringScreen) {
    const context = canvas.getContext("2d", { alpha: false, willReadFrequently: true });
    if (!context || !source?.isConnected) throw new Error("WordDeck\u306E\u80CC\u666F\u8981\u7D20\u307E\u305F\u306FCanvas 2D\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093\u3002");
    const width = Math.max(1, Math.ceil(band.width * scale)), height = Math.max(1, Math.ceil(band.height * scale));
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    context.setTransform(width / band.width, 0, 0, height / band.height, -band.left * width / band.width, -band.top * height / band.height);
    context.fillStyle = "white";
    context.fillRect(band.left, band.top, band.width, band.height);
    const stats = { boxes: 0, text: 0, skipped: 0 };
    const range = document.createRange();
    paintBackground(context, getComputedStyle(document.body), document.body.getBoundingClientRect(), stats);
    paintElement(context, range, source, band, stats, enteringScreen);
    if (grid && !grid.hidden) paintElement(context, range, grid, band, stats);
    if (!stats.boxes && !stats.text) throw new Error("\u80CC\u666F\u306E\u63CF\u753B\u5185\u5BB9\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093\u3002");
    return stats;
  }
  function createBackdropGrid() {
    const grid = document.createElement("div");
    grid.className = "lab-refraction-grid";
    grid.setAttribute("aria-hidden", "true");
    grid.hidden = true;
    const field = document.createElement("div");
    const label = document.createElement("b");
    label.textContent = "\u691C\u8A3C\u7528 \xB7 \u76EE\u76DB\u308A / WordDeck / 12345";
    grid.append(field, label);
    for (let index = 0; index < 29; index++) {
      const vertical = document.createElement("i");
      vertical.style.left = `${index * 3.57}%`;
      const horizontal = document.createElement("i");
      horizontal.className = "lab-grid-horizontal";
      horizontal.style.top = `${index * 13}px`;
      field.append(vertical, horizontal);
    }
    document.body.append(grid);
    function sync() {
      if (!grid.hidden) field.style.translate = `0 ${-window.scrollY % 26}px`;
    }
    window.addEventListener("scroll", sync, { passive: true });
    return { element: grid, set(enabled) {
      grid.hidden = !enabled;
      sync();
    } };
  }

  // ui-lab/bottom-bar/renderer/background-blur.mjs
  function blurAxis(source, scratch, target, lines, length, lineStep, pixelStep, sigma) {
    const variance = sigma * sigma;
    const weight = variance / (variance + 1 + Math.sqrt(2 * variance + 1));
    for (let line = 0; line < lines; line++) {
      const start = line * lineStep;
      const end = start + (length - 1) * pixelStep;
      const edgeRed = source[end], edgeGreen = source[end + 1], edgeBlue = source[end + 2];
      let red = source[start], green = source[start + 1], blue = source[start + 2];
      for (let at = start; at <= end; at += pixelStep) {
        const inputRed = source[at], inputGreen = source[at + 1], inputBlue = source[at + 2];
        scratch[at] = red = inputRed + (red - inputRed) * weight;
        scratch[at + 1] = green = inputGreen + (green - inputGreen) * weight;
        scratch[at + 2] = blue = inputBlue + (blue - inputBlue) * weight;
      }
      target[end] = red = edgeRed + (red - edgeRed) / (1 + weight);
      target[end + 1] = green = edgeGreen + (green - edgeGreen) / (1 + weight);
      target[end + 2] = blue = edgeBlue + (blue - edgeBlue) / (1 + weight);
      for (let at = end - pixelStep; at >= start; at -= pixelStep) {
        const inputRed = scratch[at], inputGreen = scratch[at + 1], inputBlue = scratch[at + 2];
        target[at] = red = inputRed + (red - inputRed) * weight;
        target[at + 1] = green = inputGreen + (green - inputGreen) * weight;
        target[at + 2] = blue = inputBlue + (blue - inputBlue) * weight;
      }
    }
  }
  function softenBackground(source, target, scratch, sigmaX, sigmaY) {
    const { width, height, data } = source;
    const stride = width * 4;
    blurAxis(data, scratch, scratch, height, width, stride, 4, sigmaX);
    target.data.fill(255);
    blurAxis(scratch, scratch, target.data, width, height, 4, stride, sigmaY);
  }

  // ui-lab/bottom-bar/renderer/gpu-blur.mjs
  var blurFragmentCode = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif
  VARYING vec2 uv;
  uniform sampler2D background;
  uniform vec2 pixelStep;
  uniform vec4 weights;
  uniform vec3 positions;
  uniform bool reduce;
  vec3 pairAt(vec2 point, float position) {
    vec2 span = pixelStep * position;
    return SAMPLE(background, point - span).rgb + SAMPLE(background, point + span).rgb;
  }
  void main() {
    // Keep the first row of every intermediate texture at the top of the background.
    vec2 point = vec2(uv.x, 1.0 - uv.y);
    vec3 color;
    if (reduce) {
      color = (SAMPLE(background, point - pixelStep).rgb + SAMPLE(background, point + pixelStep).rgb
        + SAMPLE(background, point + vec2(-pixelStep.x, pixelStep.y)).rgb
        + SAMPLE(background, point + vec2(pixelStep.x, -pixelStep.y)).rgb) * .25;
    } else {
      color = SAMPLE(background, point).rgb * weights.x + pairAt(point, positions.x) * weights.y
        + pairAt(point, positions.y) * weights.z + pairAt(point, positions.z) * weights.w;
    }
    OUTPUT = vec4(color, 1.0);
  }
`;
  function gaussianPairs(sigma) {
    const weights = [1], positions = [];
    let total = 1;
    for (let distance = 1; distance <= 6; distance += 2) {
      const near = Math.exp(-0.5 * (distance / sigma) ** 2);
      const far = Math.exp(-0.5 * ((distance + 1) / sigma) ** 2);
      const weight = near + far;
      positions.push(distance + (weight ? far / weight : 0));
      weights.push(weight);
      total += 2 * weight;
    }
    return { weights: weights.map((weight) => weight / total), positions };
  }
  function createGpuBlur(gl, program, bindQuad, bindTexture) {
    const uniforms = Object.fromEntries(["background", "pixelStep", "weights", "positions", "reduce"].map((name) => [name, gl.getUniformLocation(program, name)]));
    const corner = gl.getAttribLocation(program, "corner");
    const levels = [];
    const results = /* @__PURE__ */ new Map();
    let scratch;
    function target() {
      return { texture: gl.createTexture(), framebuffer: gl.createFramebuffer(), revision: -1 };
    }
    function paint(source, surface, width, height, stepX, stepY, kernel) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, surface.framebuffer);
      if (surface.width !== width || surface.height !== height) {
        bindTexture(0, surface.texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, surface.texture, 0);
        if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error("\u307C\u304B\u3057\u7528\u30C6\u30AF\u30B9\u30C1\u30E3\u3092\u63CF\u753B\u3067\u304D\u307E\u305B\u3093\u3002");
        Object.assign(surface, { width, height });
      }
      gl.viewport(0, 0, width, height);
      bindQuad(program, corner);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, source.texture);
      gl.uniform1i(uniforms.background, 0);
      gl.uniform1i(uniforms.reduce, Number(!kernel));
      gl.uniform2f(uniforms.pixelStep, stepX, stepY);
      if (kernel) {
        gl.uniform4fv(uniforms.weights, kernel.weights);
        gl.uniform3fv(uniforms.positions, kernel.positions);
      }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    return function blurTexture(raw, blur, band) {
      var _a;
      let result = results.get(blur);
      results.delete(blur);
      if (!result && results.size >= 4) {
        const oldest = results.keys().next().value;
        result = results.get(oldest);
        results.delete(oldest);
        result.revision = -1;
      }
      result ?? (result = target());
      results.set(blur, result);
      if (result.revision === raw.revision) return result.texture;
      let source = raw, level = 0;
      const sigmaX = blur * 0.8 / band.width, sigmaY = blur * 0.8 / band.height;
      while (Math.max(source.width * sigmaX, source.height * sigmaY) > 2.6 && (source.width > 1 || source.height > 1)) {
        const next = levels[_a = level++] ?? (levels[_a] = target());
        if (next.revision !== raw.revision) {
          paint(source, next, Math.ceil(source.width / 2), Math.ceil(source.height / 2), 0.5 / source.width, 0.5 / source.height);
          next.revision = raw.revision;
        }
        source = next;
      }
      const { width, height } = source;
      scratch ?? (scratch = target());
      paint(source, scratch, width, height, 1 / width, 0, gaussianPairs(width * sigmaX));
      paint(scratch, result, width, height, 0, 1 / height, gaussianPairs(height * sigmaY));
      result.revision = raw.revision;
      return result.texture;
    };
  }

  // ui-lab/bottom-bar/renderer/sampled.mjs
  var neutral = 128 / 255;
  var noBend = { width: 1, height: 1, data: new Uint8Array([128, 128, 128, 255]) };
  var colorWeights = [0.213, 0.715, 0.072];
  var backgroundLimit = 4;
  var contextOptions = { alpha: false, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: true };
  var vertexCode = `
  ATTRIBUTE vec2 corner;
  VARYING vec2 uv;
  void main() { gl_Position = vec4(corner, 0.0, 1.0); uv = vec2(.5 + .5 * corner.x, .5 - .5 * corner.y); }
`;
  var fragmentCode = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif
  VARYING vec2 uv;
  uniform sampler2D background;
  uniform sampler2D displacement;
  uniform vec4 area;
  uniform vec2 bandSize;
  uniform vec2 bend;
  uniform vec2 appearance;
  uniform float dispersion;
  vec3 sampleColor(vec2 point) {
    return SAMPLE(background, point / bandSize).rgb;
  }
  void main() {
    vec2 base = area.xy + area.zw * uv;
    vec2 offset = (SAMPLE(displacement, uv).rg - vec2(128.0 / 255.0)) * bend;
    vec3 color = sampleColor(base + offset);
    if (dispersion > .001) {
      color.r = sampleColor(base + offset * (1.0 + dispersion)).r;
      color.b = sampleColor(base + offset * (1.0 - dispersion)).b;
    }
    float luminance = dot(color, vec3(.213, .715, .072));
    OUTPUT = vec4(clamp(mix(vec3(luminance), color, appearance.x) * appearance.y, 0.0, 1.0), 1.0);
  }
`;
  function createProgram(gl, version, status, fragmentSource = fragmentCode) {
    const modern = version === "webgl2";
    const preamble = modern ? "#version 300 es\n" : "";
    const vertex = vertexCode.replace("ATTRIBUTE", modern ? "in" : "attribute").replace("VARYING", modern ? "out" : "varying");
    const fragment = fragmentSource.replace("VARYING", modern ? "in" : "varying").replaceAll("SAMPLE", modern ? "texture" : "texture2D").replace("OUTPUT", modern ? "fragmentColor" : "gl_FragColor").replace("uniform sampler2D background;", `${modern ? "out vec4 fragmentColor;\n" : ""}uniform sampler2D background;`);
    const program = gl.createProgram();
    for (const [type, source, label] of [[gl.VERTEX_SHADER, vertex, "\u9802\u70B9"], [gl.FRAGMENT_SHADER, fragment, "\u30D5\u30E9\u30B0\u30E1\u30F3\u30C8"]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, preamble + source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(`${label}\u30B7\u30A7\u30FC\u30C0\u30FC: ${gl.getShaderInfoLog(shader)}`);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    status.compile = "\u9802\u70B9\u30FB\u30D5\u30E9\u30B0\u30E1\u30F3\u30C8\u6210\u529F";
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(`\u30B7\u30A7\u30FC\u30C0\u30FC\u30EA\u30F3\u30AF: ${gl.getProgramInfoLog(program)}`);
    status.link = "\u6210\u529F";
    return program;
  }
  function createGpu(canvas, gl, version, status) {
    const program = createProgram(gl, version, status);
    const position = gl.getAttribLocation(program, "corner");
    const uniform = Object.fromEntries(["background", "displacement", "area", "bandSize", "bend", "appearance", "dispersion"].map((name) => [name, gl.getUniformLocation(program, name)]));
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const background = { texture: gl.createTexture(), revision: -1 };
    const maps = /* @__PURE__ */ new Map();
    function texture(unit, resource) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, resource);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }
    function bindQuad(shader, corner) {
      gl.useProgram(shader);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(corner);
      gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    }
    texture(0, background.texture);
    let blurTexture;
    const maxSize = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));
    if (!maxSize) throw new Error("WebGL\u306E\u30C6\u30AF\u30B9\u30C1\u30E3\u4E0A\u9650\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093\u3002");
    const check = (label) => {
      if (gl.isContextLost()) throw new Error("WebGL\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u304C\u5931\u308F\u308C\u307E\u3057\u305F\u3002");
      const error = gl.getError();
      if (error !== gl.NO_ERROR) throw new Error(`${label} (WebGL ${error})`);
    };
    function upload(source, revision = 0) {
      if (background.revision === revision) return;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, background.texture);
      if (background.width === source.width && background.height === source.height) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, source);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      check("\u80CC\u666F\u30C6\u30AF\u30B9\u30C1\u30E3\u306E\u8EE2\u9001\u306B\u5931\u6557\u3057\u307E\u3057\u305F");
      Object.assign(background, { revision, width: source.width, height: source.height });
    }
    function draw(w, h, area, band, lens, material, verify = false, direct = false) {
      if (canvas.width < w) canvas.width = Math.min(maxSize, Math.ceil(w / 32) * 32);
      if (canvas.height < h) canvas.height = Math.min(maxSize, Math.ceil(h / 16) * 16);
      let image = background.texture;
      if (material.blur > 0) {
        blurTexture ?? (blurTexture = createGpuBlur(gl, createProgram(gl, version, status, blurFragmentCode), bindQuad, texture));
        image = blurTexture(background, material.blur, band);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
      const drawWidth = direct ? canvas.width : w, drawHeight = direct ? canvas.height : h;
      const viewportY = canvas.height - drawHeight;
      gl.viewport(0, viewportY, drawWidth, drawHeight);
      bindQuad(program, position);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, image);
      gl.uniform1i(uniform.background, 0);
      gl.uniform1i(uniform.displacement, 1);
      const { map = noBend, scale = 0 } = lens;
      if (!maps.has(map)) {
        if (maps.size >= 24) {
          const oldest = maps.keys().next().value;
          gl.deleteTexture(maps.get(oldest));
          maps.delete(oldest);
        }
        const resource = gl.createTexture();
        texture(1, resource);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, map.width, map.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, map.data);
        maps.set(map, resource);
      } else {
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, maps.get(map));
      }
      gl.uniform4f(uniform.area, area.x, area.y, area.width, area.height);
      gl.uniform2f(uniform.bandSize, band.width, band.height);
      gl.uniform2f(uniform.bend, scale * area.width, scale * area.height);
      gl.uniform2f(uniform.appearance, material.saturation / 100, material.brightness / 100);
      gl.uniform1f(uniform.dispersion, material.dispersion * 32e-4);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!verify) {
        if (gl.isContextLost()) throw new Error("WebGL\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u304C\u5931\u308F\u308C\u307E\u3057\u305F\u3002");
        return null;
      }
      check("WebGL\u30D5\u30EC\u30FC\u30E0\u3092\u63CF\u753B\u3067\u304D\u307E\u305B\u3093");
      const pixel = new Uint8Array(4);
      gl.readPixels(Math.floor(drawWidth / 2), viewportY + drawHeight - 1 - Math.floor(drawHeight / 2), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      check("WebGL\u30D5\u30EC\u30FC\u30E0\u3092\u8AAD\u307F\u51FA\u305B\u307E\u305B\u3093");
      if (pixel[3] !== 255) throw new Error("\u63CF\u753B\u7D50\u679C\u306B\u6709\u52B9\u306A\u753B\u7D20\u304C\u3042\u308A\u307E\u305B\u3093\u3002");
      return pixel;
    }
    return { canvas, draw, upload, maxSize };
  }
  function checkGpuOutput(gpu) {
    const probe = document.createElement("canvas");
    probe.width = 16;
    probe.height = 4;
    const brush = probe.getContext("2d");
    brush.fillStyle = "#1428dd";
    brush.fillRect(0, 0, 16, 4);
    brush.fillStyle = "#e8a014";
    brush.fillRect(7, 0, 2, 4);
    gpu.upload(probe);
    const area = { x: 0, y: 0, width: 16, height: 4 };
    const material = { blur: 0, brightness: 100, saturation: 100, dispersion: 0 };
    const base = gpu.draw(16, 4, area, area, { map: noBend, scale: 0 }, material, true);
    const warped = gpu.draw(16, 4, area, area, { map: { width: 1, height: 1, data: new Uint8Array([245, 128, 128, 255]) }, scale: 0.8 }, material, true);
    const blurred = gpu.draw(16, 4, area, area, { map: noBend, scale: 0 }, { ...material, blur: 1.5 }, true);
    if (base[0] < 170 || warped[0] > 100 || warped[2] < 150) throw new Error("\u30B7\u30A7\u30FC\u30C0\u30FC\u306E\u5C48\u6298\u30C6\u30B9\u30C8\u3067\u671F\u5F85\u3059\u308B\u753B\u7D20\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093\u3002");
    if (blurred[0] >= base[0] - 10 || blurred[0] <= warped[0] + 30) throw new Error("\u30B7\u30A7\u30FC\u30C0\u30FC\u306E\u307C\u304B\u3057\u30C6\u30B9\u30C8\u3067\u671F\u5F85\u3059\u308B\u753B\u7D20\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093\u3002");
  }
  function boundedScale(width, height, dpr, limit, cpu = false) {
    return Math.min(dpr || 1, cpu ? 1 : 1.5, limit / Math.max(width, height), Math.sqrt(48e4 / (width * height)));
  }
  function paddedCaptureBand(view, documentHeight, direction, available, padding = 128) {
    const overscan = Math.max(0, Math.min(padding, available - (view.bottom - view.top)));
    const before = direction > 0 ? 0.2 : direction < 0 ? 0.8 : 0.5;
    const start = Math.min(Math.max(0, view.top), Math.floor(overscan * before));
    const end = Math.min(Math.max(0, documentHeight - view.bottom), overscan - start);
    return { top: view.top - start, bottom: view.bottom + end };
  }
  function coversSample(cached, view, reuse) {
    return cached?.reuse === reuse && cached.width === view.width && cached.scrollX === view.scrollX && cached.dpr === view.dpr && cached.useGpu === view.useGpu && (reuse || cached.scrollY === view.scrollY) && cached.entry === view.entry && cached.entryPhase === view.entryPhase && cached.top <= view.top && cached.bottom >= view.bottom;
  }
  function sampleChannel(image, x, y, color2) {
    const { data, width, height } = image;
    x = Math.max(0, Math.min(width - 1, x));
    y = Math.max(0, Math.min(height - 1, y));
    const left = Math.floor(x), top = Math.floor(y);
    const right = Math.min(left + 1, width - 1), bottom = Math.min(top + 1, height - 1);
    const topLeft = data[(top * width + left) * 4 + color2], topRight = data[(top * width + right) * 4 + color2];
    const bottomLeft = data[(bottom * width + left) * 4 + color2], bottomRight = data[(bottom * width + right) * 4 + color2];
    const upper = topLeft + (topRight - topLeft) * (x - left);
    const lower = bottomLeft + (bottomRight - bottomLeft) * (x - left);
    return upper + (lower - upper) * (y - top);
  }
  function paintCpu(context, pixels2, source, area, band, lens, material) {
    const { width: w, height: h } = pixels2;
    const { map = noBend, scale = 0 } = lens;
    const scaleX = source.width / band.width, scaleY = source.height / band.height;
    const shiftX = scale * area.width * scaleX, shiftY = scale * area.height * scaleY;
    const dispersion = material.dispersion * 32e-4;
    const saturation = material.saturation / 100, brightness = material.brightness / 100;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = (x + 0.5) / w, v = (y + 0.5) / h;
      const sampleX = (area.x + area.width * u) * scaleX - 0.5, sampleY = (area.y + area.height * v) * scaleY - 0.5;
      const mapX = u * map.width - 0.5, mapY = v * map.height - 0.5;
      const dx = scale ? (sampleChannel(map, mapX, mapY, 0) / 255 - neutral) * shiftX : 0;
      const dy = scale ? (sampleChannel(map, mapX, mapY, 1) / 255 - neutral) * shiftY : 0;
      const red = sampleChannel(source, sampleX + dx * (1 + dispersion), sampleY + dy * (1 + dispersion), 0);
      const green = sampleChannel(source, sampleX + dx, sampleY + dy, 1);
      const blue = sampleChannel(source, sampleX + dx * (1 - dispersion), sampleY + dy * (1 - dispersion), 2);
      const light = red * colorWeights[0] + green * colorWeights[1] + blue * colorWeights[2];
      const at = (y * w + x) * 4;
      pixels2.data[at] = (light + (red - light) * saturation) * brightness;
      pixels2.data[at + 1] = (light + (green - light) * saturation) * brightness;
      pixels2.data[at + 2] = (light + (blue - light) * saturation) * brightness;
      pixels2.data[at + 3] = 255;
    }
    context.putImageData(pixels2, 0, 0);
  }
  function createSampledOptics(source, grid, invalidate) {
    const capture = document.createElement("canvas");
    const panes = /* @__PURE__ */ new Map();
    const softened = /* @__PURE__ */ new Map();
    const status = { webgl: "\u672A\u8ABF\u67FB", webgl2: "\u672A\u8ABF\u67FB", init: "\u672A\u4F7F\u7528", compile: "\u672A\u4F7F\u7528", link: "\u672A\u4F7F\u7528", probe: "\u672A\u5B9F\u65BD", errors: [] };
    let gpu, attempted = false, lostCanvas, wanted, rendered = "pending", reason = "", gpuFailure = "", updated = 0, frames = 0;
    let background = "\u672A\u53D6\u5F97", size = null, captureScale = null, dirty = true, lastCapture, lastScan, rawPixels, scratch;
    let lastScrollY, scrollDirection = 0, scrollReuses = 0;
    let mayAnimate = false;
    let output = "\u672A\u51FA\u529B", bentSurfaces = 0;
    const error = (message) => {
      if (status.errors.at(-1) !== message) status.errors.push(message);
      if (status.errors.length > 12) status.errors.shift();
    };
    function markDirty() {
      dirty = true;
      invalidate();
    }
    const excluded = (node2) => (node2.nodeType === 1 ? node2 : node2.parentElement)?.closest("[data-lab-backdrop-exclude]");
    function intersectsRows(element, top, bottom) {
      const rect = element?.getBoundingClientRect?.();
      return rect && rect.bottom > top && rect.top < bottom;
    }
    function animatingSample(top, bottom) {
      if (!mayAnimate) return false;
      const running = source.getAnimations?.({ subtree: true }).filter((animation) => animation.playState === "running") || [];
      mayAnimate = running.length > 0;
      return running.some((animation) => intersectsRows(animation.effect?.target, top, bottom));
    }
    new MutationObserver((records) => {
      if (records.some((record) => record.attributeName === "data-lab-backdrop-exclude" || !excluded(record.target))) markDirty();
    }).observe(source, { childList: true, subtree: true, characterData: true, attributes: true });
    new MutationObserver(markDirty).observe(document.body, { attributes: true, attributeFilter: ["class", "data-lab-theme"] });
    new ResizeObserver(markDirty).observe(source);
    source.addEventListener("load", markDirty, true);
    source.addEventListener("scroll", (event) => {
      if (!excluded(event.target)) markDirty();
    }, { capture: true, passive: true });
    for (const name of ["transitionstart", "transitionend", "transitioncancel", "animationstart", "animationend", "animationcancel"]) {
      source.addEventListener(name, (event) => {
        if (excluded(event.target)) return;
        mayAnimate = true;
        const scrollY = window.scrollY;
        if (!lastCapture || intersectsRows(event.target, lastCapture.top - scrollY, lastCapture.bottom - scrollY)) markDirty();
      });
    }
    document.body.addEventListener("transitionend", (event) => {
      if (event.target === document.body) markDirty();
    });
    window.addEventListener("resize", markDirty);
    window.visualViewport?.addEventListener("resize", markDirty);
    window.visualViewport?.addEventListener("scroll", invalidate, { passive: true });
    document.fonts?.ready.then(markDirty);
    function initialize() {
      if (attempted || lostCanvas) return;
      attempted = true;
      for (const version of ["webgl2", "webgl"]) {
        const canvas = document.createElement("canvas");
        canvas.className = "lab-refraction-pixels";
        canvas.setAttribute("aria-hidden", "true");
        canvas.width = canvas.height = 1;
        try {
          const gl = canvas.getContext(version, contextOptions);
          status[version] = gl ? "\u5229\u7528\u53EF" : "\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093";
          if (!gl) continue;
          status.init = `${version}\u3092\u521D\u671F\u5316\u4E2D`;
          status.compile = "\u672A\u5B8C\u4E86";
          status.link = "\u672A\u5B8C\u4E86";
          const engine = createGpu(canvas, gl, version, status);
          checkGpuOutput(engine);
          status.probe = "\u30C6\u30AF\u30B9\u30C1\u30E3\u8EE2\u9001\u30FBGPU\u307C\u304B\u3057\u30FB\u30B7\u30A7\u30FC\u30C0\u30FC\u5909\u4F4D\u30FB\u753B\u7D20\u8AAD\u307F\u51FA\u3057\u6210\u529F";
          status.init = `${version}\u521D\u671F\u5316\u6210\u529F`;
          gpuFailure = "";
          gpu = engine;
          canvas.addEventListener("webglcontextlost", (event) => {
            event.preventDefault();
            lostCanvas = canvas;
            gpu = null;
            status.init = "WebGL\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u6D88\u5931";
            gpuFailure = status.init;
            error(status.init);
            markDirty();
          });
          canvas.addEventListener("webglcontextrestored", () => {
            lostCanvas = null;
            attempted = false;
            markDirty();
          }, { once: true });
          return;
        } catch (failure) {
          status.init = `${version}\u521D\u671F\u5316\u307E\u305F\u306F\u753B\u7D20\u30C6\u30B9\u30C8\u306B\u5931\u6557`;
          gpuFailure = failure.message;
          error(gpuFailure);
        }
      }
      if (status.init === "\u672A\u4F7F\u7528") status.init = "WebGL\u306E\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093";
    }
    function mode(preference) {
      if (wanted !== preference) {
        rendered = "pending";
        output = "\u672A\u51FA\u529B";
        bentSurfaces = 0;
      }
      wanted = preference;
      if (wanted === "webgl") initialize();
      return wanted === "webgl" && gpu ? "webgl" : "canvas";
    }
    function register(element, material, lens) {
      let pane = panes.get(element);
      if (!pane) {
        const canvas = document.createElement("canvas");
        canvas.className = "lab-refraction-pixels";
        canvas.setAttribute("aria-hidden", "true");
        pane = { element, canvas, context: canvas.getContext("2d", { alpha: false }) };
        panes.set(element, pane);
      }
      Object.assign(pane, { material, lens });
    }
    function unregister(element) {
      const pane = panes.get(element);
      if (!pane) return;
      if (pane.output?.parentElement === element) pane.output.remove();
      element.removeAttribute("data-lab-sampled");
      panes.delete(element);
    }
    function hide(element, pane, fallback = false) {
      element.removeAttribute("data-lab-sampled");
      if (pane.output?.parentElement === element) pane.output.remove();
      pane.output = null;
      if (fallback) {
        const m = pane.material;
        const css = `blur(${m.blur}px) saturate(${m.saturation}%) brightness(${m.brightness}%)`;
        element.style.webkitBackdropFilter = css;
        element.style.backdropFilter = css;
      }
    }
    function showOutput(pane, canvas) {
      const { element } = pane;
      if (canvas.parentElement !== element) {
        if (pane.output?.parentElement === element) pane.output.remove();
        element.prepend(canvas);
      }
      if (pane.output !== canvas || !element.hasAttribute("data-lab-sampled")) {
        pane.output = canvas;
        element.style.removeProperty("-webkit-backdrop-filter");
        element.style.removeProperty("backdrop-filter");
        element.setAttribute("data-lab-sampled", "");
      }
    }
    function paintPane({ pane, rect }, band, useGpu, direct = false) {
      const area = { x: rect.left - band.left, y: rect.top - band.top, width: rect.width, height: rect.height };
      const resolution = useGpu ? captureScale : Math.min(captureScale, 1);
      const w = Math.max(1, Math.round(rect.width * resolution)), h = Math.max(1, Math.round(rect.height * resolution));
      if (direct) {
        gpu.draw(w, h, area, band, pane.lens, pane.material, rendered !== "webgl", true);
        showOutput(pane, gpu.canvas);
        return;
      }
      if (pane.canvas.width !== w) pane.canvas.width = w;
      if (pane.canvas.height !== h) pane.canvas.height = h;
      if (useGpu) {
        const readback = gpu.draw(w, h, area, band, pane.lens, pane.material, rendered !== "webgl");
        pane.context.drawImage(gpu.canvas, 0, 0, w, h, 0, 0, w, h);
        if (readback) {
          const outputPixel = pane.context.getImageData(Math.floor(w / 2), Math.floor(h / 2), 1, 1).data;
          if (readback.some((value, channel2) => Math.abs(outputPixel[channel2] - value) > 8)) throw new Error("WebGL\u304B\u3089\u8868\u793ACanvas\u3078\u306E\u753B\u7D20\u8EE2\u9001\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002");
        }
      } else {
        if (!pane.cpuPixels || pane.cpuPixels.width !== w || pane.cpuPixels.height !== h) pane.cpuPixels = pane.context.createImageData(w, h);
        paintCpu(pane.context, pane.cpuPixels, backgroundPixels(band, pane.material.blur), area, band, pane.lens, pane.material);
      }
      showOutput(pane, pane.canvas);
    }
    function backgroundPixels(band, blur) {
      const context = capture.getContext("2d");
      rawPixels || (rawPixels = context.getImageData(0, 0, capture.width, capture.height));
      if (!blur) return rawPixels;
      let cached = softened.get(blur);
      if (!cached && softened.size >= backgroundLimit) {
        const oldest = softened.keys().next().value;
        cached = softened.get(oldest);
        softened.delete(oldest);
        cached.revision = -1;
      }
      if (!cached || cached.pixels.width !== capture.width || cached.pixels.height !== capture.height) {
        cached = { pixels: context.createImageData(capture.width, capture.height) };
      }
      softened.delete(blur);
      softened.set(blur, cached);
      if (cached.revision !== updated) {
        if (scratch?.length !== rawPixels.data.length) scratch = new Float32Array(rawPixels.data.length);
        const softness = blur * 0.8;
        softenBackground(rawPixels, cached.pixels, scratch, softness * capture.width / band.width, softness * capture.height / band.height);
        cached.revision = updated;
      }
      return cached.pixels;
    }
    function render(entry, keepUnderOverlay = false) {
      if (!panes.size || document.hidden) return;
      const scrollX = window.scrollX, scrollY = window.scrollY;
      const visible = [];
      let top = innerHeight, bottom = 0;
      const visibility = { opacityProperty: !keepUnderOverlay, visibilityProperty: true };
      for (const [element, pane] of panes) {
        if (!element.isConnected) {
          unregister(element);
          continue;
        }
        if (element.checkVisibility?.(visibility) === false) continue;
        const rect = element.getBoundingClientRect();
        if (rect.width < 2 || rect.height < 2 || +getComputedStyle(element).opacity === 0 || rect.bottom <= 0 || rect.top >= innerHeight) continue;
        const bleed = Math.ceil(pane.material.blur * 3 + Math.max(rect.width, rect.height) * pane.lens.scale * 0.64 + 4);
        top = Math.min(top, rect.top - bleed);
        bottom = Math.max(bottom, rect.bottom + bleed);
        visible.push({ pane, rect });
      }
      if (!visible.length) return;
      const width = document.documentElement.clientWidth;
      top = Math.max(0, Math.floor(top / 32) * 32);
      bottom = Math.min(innerHeight, Math.ceil(bottom / 32) * 32);
      if (bottom <= top || width <= 0) return;
      const candidate = mode(wanted);
      let useGpu = candidate === "webgl";
      reason = wanted === "webgl" && !useGpu ? gpuFailure || status.init : "";
      try {
        const delta = lastScrollY === void 0 ? 0 : scrollY - lastScrollY;
        if (delta) scrollDirection = Math.sign(delta);
        lastScrollY = scrollY;
        const reuse = !entry && grid?.hidden !== false && !animatingSample(top, bottom) && (window.visualViewport?.scale ?? 1) === 1;
        const view = {
          width,
          top: top + scrollY,
          bottom: bottom + scrollY,
          scrollX,
          scrollY,
          dpr: devicePixelRatio,
          useGpu,
          entry,
          entryPhase: entry?.phase
        };
        if (dirty && !entry || !coversSample(lastCapture, view, reuse)) {
          const limit = useGpu ? gpu.maxSize : 2048;
          const scale = boundedScale(width, bottom - top, view.dpr, limit, !useGpu);
          const available = Math.floor(Math.min(limit / scale, 48e4 / (width * scale * scale)));
          const padding = entry?.capturePadding;
          const direction = reuse ? scrollDirection : entry?.captureDirection ?? 0;
          const extent = reuse || padding ? paddedCaptureBand(view, document.scrollingElement.scrollHeight, direction, available, padding) : view;
          const band2 = {
            left: 0,
            right: width,
            width,
            top: extent.top - scrollY,
            bottom: extent.bottom - scrollY,
            height: extent.bottom - extent.top
          };
          lastScan = paintBackdrop(capture, source, grid, band2, scale, entry?.screen);
          lastCapture = { ...view, ...extent, reuse };
          captureScale = scale;
          size = [capture.width, capture.height];
          updated++;
          dirty = false;
          rawPixels = null;
        } else if (delta) {
          scrollReuses++;
        }
        const band = { left: 0, top: lastCapture.top - scrollY, width, height: lastCapture.bottom - lastCapture.top };
        background = "\u53D6\u5F97\u6210\u529F";
        if (useGpu) {
          try {
            gpu.upload(capture, updated);
            const primary = visible.reduce((largest, current) => {
              const currentArea = current.rect.width * current.rect.height;
              return currentArea > largest.rect.width * largest.rect.height ? current : largest;
            });
            for (const entry2 of visible) if (entry2 !== primary) paintPane(entry2, band, true);
            paintPane(primary, band, true, true);
          } catch (failure) {
            reason = gpuFailure = failure.message;
            error(reason);
            gpu = null;
            useGpu = false;
          }
        }
        if (!useGpu) for (const entry2 of visible) paintPane(entry2, band, false);
        bentSurfaces = visible.filter(({ pane }) => pane.lens.scale > 0).length;
        frames++;
        rendered = useGpu ? "webgl" : "canvas";
        output = useGpu ? "\u5B9F\u80CC\u666F\u3092GPU\u3067\u5C48\u6298 \xB7 \u6700\u5927\u306E\u9762\u306FWebGL Canvas\u306B\u76F4\u63A5\u8868\u793A" : "\u5B9F\u80CC\u666F\u306E\u753B\u7D20\u3092\u5909\u4F4D\u3057\u3066Canvas\u306B\u51FA\u529B";
      } catch (failure) {
        reason = failure.message;
        error(reason);
        if (dirty || !lastScan) background = "\u53D6\u5F97\u5931\u6557";
        output = "\u51FA\u529B\u5931\u6557";
        bentSurfaces = 0;
        rendered = "css";
        for (const [element, pane] of panes) hide(element, pane, true);
      }
    }
    function inspect() {
      for (const version of ["webgl", "webgl2"]) if (status[version] === "\u672A\u8ABF\u67FB") {
        const probe = document.createElement("canvas").getContext(version);
        status[version] = probe ? "\u5229\u7528\u53EF\uFF08API\u7167\u4F1A\uFF09" : "\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093";
        probe?.getExtension("WEBGL_lose_context")?.loseContext();
      }
    }
    return {
      mode,
      register,
      unregister,
      render,
      inspect,
      markDirty,
      actual: () => rendered,
      diagnostics: () => ({
        ...status,
        errors: [...status.errors],
        rendered,
        reason,
        background,
        size,
        captureScale,
        output,
        updated,
        frames,
        scrollReuses,
        bentSurfaces,
        stats: lastScan,
        maxTexture: gpu?.maxSize ?? null
      })
    };
  }

  // ui-lab/bottom-bar/renderer/optics.mjs
  var svgNS = "http://www.w3.org/2000/svg";
  var node = (tag, attrs = {}) => {
    const el = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    return el;
  };
  function environment() {
    const agent = navigator.userAgent;
    const ios = /iPad|iPhone|iPod/.test(agent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    const chromium = !ios && /Chrom(?:e|ium)\//.test(agent);
    const engine = chromium ? "Blink (Chromium)" : /Firefox\//.test(agent) && !ios ? "Gecko" : /AppleWebKit/.test(agent) ? "WebKit" : "\u4E0D\u660E";
    const version = agent.match(/(?:Edg|Chrome|CriOS|FxiOS|Firefox|Version)\/[\d.]+/g)?.join(" / ") || "\u4E0D\u660E";
    const os = ios ? `iOS / iPadOS ${agent.match(/(?:CPU (?:iPhone )?OS|iPhone OS) ([\d_]+)/)?.[1]?.replaceAll("_", ".") || "\uFF08OS\u7248\u306FUA\u306B\u8868\u793A\u3055\u308C\u3066\u3044\u307E\u305B\u3093\uFF09"}` : navigator.userAgentData?.platform || navigator.platform || "\u4E0D\u660E";
    const display = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true ? "\u30DB\u30FC\u30E0\u753B\u9762\u304B\u3089\u8D77\u52D5\uFF08PWA\uFF09" : "\u30D6\u30E9\u30A6\u30B6\u901A\u5E38\u8868\u793A";
    return { version, os, engine, chromium, display, dpr: devicePixelRatio, agent };
  }
  function availableBackends(info) {
    const blur = CSS.supports("backdrop-filter", "blur(1px)") || CSS.supports("-webkit-backdrop-filter", "blur(1px)");
    const url = CSS.supports("backdrop-filter", 'url("#lab-glass")');
    return { svg: info.chromium && url, css: blur };
  }
  function backendPlan(preference, capabilities, livePageBackdrop = false) {
    if (preference === "css") return { backend: capabilities.css ? "css" : "solid", reason: capabilities.css ? "" : "CSS\u80CC\u666F\u30D5\u30A3\u30EB\u30BF\u30FC\u304C\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002" };
    if ((preference === "auto" || preference === "svg") && capabilities.svg) return { backend: "svg", reason: "" };
    if (preference === "auto" && livePageBackdrop && capabilities.css) return { backend: "css", reason: "" };
    return { backend: preference === "canvas" ? "canvas" : "webgl", reason: preference === "svg" ? "\u3053\u306E\u30A8\u30F3\u30B8\u30F3\u3067\u306FSVG\u3092\u6307\u5B9A\u3057\u305Fbackdrop-filter\u306E\u5C48\u6298\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002" : "" };
  }
  var productionGlassBrightnessOffset = -5;
  var edgeAmplitude = 118;
  var outerPeak = 0.3;
  function outerEdgeWarp(shortSide, bevel, refraction, dispersion) {
    const band = Math.min(bevel, shortSide * 0.45);
    const requested = refraction * edgeAmplitude / 255;
    const limit = band * (1 - outerPeak) * 0.68 / (1.5 * (1 + dispersion * 32e-4));
    const travel = limit > 0 ? limit * requested / (requested + limit) : 0;
    return { bevel: band, scale: travel * 255 / (edgeAmplitude * shortSide) };
  }
  function drawEdgeMap(image, width, height, radius, bevel, zones = null, smoothEdge = false) {
    const rounded = Math.max(0.1, Math.min(radius, width / 2, height / 2));
    const shortSide = Math.min(width, height);
    for (let y = 0; y < image.height; y += 1) {
      for (let x = 0; x < image.width; x += 1) {
        const px = (x + 0.5) / image.width * width - width / 2;
        const py = (y + 0.5) / image.height * height - height / 2;
        const dx = Math.abs(px) - (width / 2 - rounded);
        const dy = Math.abs(py) - (height / 2 - rounded);
        const qx = Math.max(dx, 0), qy = Math.max(dy, 0);
        const corner = Math.hypot(qx, qy);
        const distance = rounded - corner - Math.min(Math.max(dx, dy), 0);
        let wave = 0;
        if (distance >= 0 && distance < bevel) {
          const progress = distance / bevel;
          if (smoothEdge) {
            const ramp = Math.min(progress / outerPeak, (1 - progress) / (1 - outerPeak));
            wave = ramp * ramp * (3 - 2 * ramp) * edgeAmplitude;
          } else {
            wave = Math.sin(Math.PI * progress) * edgeAmplitude;
          }
        }
        if (wave && zones) {
          let nearest = -Infinity;
          for (const area of zones.rects) {
            const zx = Math.abs(px + width / 2 - area.x - area.width / 2) - (area.width / 2 - area.radius);
            const zy = Math.abs(py + height / 2 - area.y - area.height / 2) - (area.height / 2 - area.radius);
            const distanceInside = area.radius - Math.hypot(Math.max(zx, 0), Math.max(zy, 0)) - Math.min(Math.max(zx, zy), 0);
            nearest = Math.max(nearest, distanceInside);
          }
          const inside = Math.max(0, Math.min(1, 0.5 + nearest / 1.6));
          wave *= zones.outside + (zones.inside - zones.outside) * inside;
        }
        const nx = Math.sign(px) * (corner ? qx / corner : Number(dx >= dy));
        const ny = Math.sign(py) * (corner ? qy / corner : Number(dy > dx));
        const offset = (y * image.width + x) * 4;
        image.data[offset] = 128 - wave * nx * shortSide / width;
        image.data[offset + 1] = 128 - wave * ny * shortSide / height;
        image.data[offset + 2] = 128;
        image.data[offset + 3] = 255;
      }
    }
  }
  function colorChannel(channel2, result, index) {
    const values = Array(20).fill(0);
    values[index * 6] = 1;
    values[18] = 1;
    return node("feColorMatrix", { in: channel2, type: "matrix", values: values.join(" "), result });
  }
  function createGlassOptics(host, source, invalidate, { testGrid = true, livePageBackdrop = false, brightnessOffset = 0 } = {}) {
    const svg = node("svg", { width: 0, height: 0, "aria-hidden": "true", class: "lab-optics-definitions" });
    const defs = node("defs");
    svg.append(defs);
    host.append(svg);
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    const layers = /* @__PURE__ */ new Map();
    const edgeMaps = /* @__PURE__ */ new Map();
    const browser = environment();
    const capabilities = availableBackends(browser);
    const grid = testGrid ? createBackdropGrid() : null;
    let sampled, requested = "auto", plan = backendPlan(requested, capabilities), rendering = "pending";
    const sampler = () => sampled ?? (sampled = createSampledOptics(source, grid?.element, () => {
      if (["webgl", "canvas"].includes(plan.backend)) invalidate();
    }));
    const sampledMode = () => ["webgl", "canvas"].includes(plan.backend);
    const check = (style) => style.startsWith("url(");
    function configure(preference) {
      requested = preference;
      plan = backendPlan(preference, capabilities, livePageBackdrop);
      if (!context && plan.backend === "svg") plan = { backend: "webgl", reason: "SVG\u306B\u5FC5\u8981\u306A\u5909\u4F4D\u30DE\u30C3\u30D7\u3092\u4F5C\u6210\u3067\u304D\u307E\u305B\u3093\u3002" };
      rendering = sampledMode() ? sampler().mode(plan.backend) : plan.backend;
      return rendering;
    }
    function apply(element, name, material, backend, shape, moving = false) {
      if (brightnessOffset) material = { ...material, brightness: Math.max(0, material.brightness + brightnessOffset) };
      const colorFilters = `blur(${material.blur}px) saturate(${material.saturation}%) brightness(${material.brightness}%)`;
      const maxRefraction = Math.max(material.refraction, shape.outsideRefraction ?? 0);
      const capture = backend === "webgl" || backend === "canvas";
      if (!capture) sampled?.unregister(element);
      const bend = context && (backend === "svg" || capture) && maxRefraction > 0 && material.bevel > 0 && shape.width > 0 && shape.height > 0;
      if (!bend) {
        if (capture) {
          sampler().register(element, material, { scale: 0 });
          return;
        }
        const fallback = backend === "solid" ? "none" : colorFilters;
        if (element.style.backdropFilter !== fallback) {
          element.style.webkitBackdropFilter = fallback;
          element.style.backdropFilter = fallback;
        }
        return;
      }
      const quantize = (size, step) => moving ? Math.max(step, Math.round(size / step) * step) : size;
      const width = quantize(shape.width, 4), height = quantize(shape.height, 2);
      const radius = shape.radius === 0 ? 0 : quantize(shape.radius, 2);
      const zones = shape.zones && shape.outsideRefraction !== material.refraction ? {
        inside: material.refraction / maxRefraction,
        outside: shape.outsideRefraction / maxRefraction,
        rects: shape.zones.map((zone) => {
          const x = Math.round(zone.x / shape.width * width / 2) * 2;
          const y = Math.round(zone.y / shape.height * height / 2) * 2;
          const w = quantize(zone.width / shape.width * width, 2), h = quantize(zone.height / shape.height * height, 2);
          return { x, y, width: w, height: h, radius: Math.min(quantize(zone.radius, 2), w / 2, h / 2) };
        })
      } : null;
      const shortSide = Math.min(width, height);
      const warp = shape.smoothEdge ? outerEdgeWarp(shortSide, material.bevel, maxRefraction, material.dispersion) : { bevel: material.bevel, scale: maxRefraction / shortSide };
      const key = [width, height, radius, warp.bevel, shape.smoothEdge ? "smooth" : "", zones ? JSON.stringify(zones) : ""].join("/");
      let entry = edgeMaps.get(key);
      if (!entry) {
        const pixels2 = context.createImageData(Math.max(2, Math.min(256, Math.ceil(width))), Math.max(2, Math.min(96, Math.ceil(height))));
        drawEdgeMap(pixels2, width, height, radius, warp.bevel, zones, shape.smoothEdge);
        entry = { pixels: pixels2 };
        if (edgeMaps.size >= 96) edgeMaps.delete(edgeMaps.keys().next().value);
        edgeMaps.set(key, entry);
      }
      const { scale } = warp;
      if (capture) {
        sampler().register(element, material, { map: entry.pixels, scale });
        return;
      }
      let layer = layers.get(name);
      if (!layer) {
        const filter = node("filter", {
          id: `lab-glass-${name}`,
          x: 0,
          y: 0,
          width: 1,
          height: 1,
          filterUnits: "objectBoundingBox",
          primitiveUnits: "objectBoundingBox",
          "color-interpolation-filters": "sRGB"
        });
        const map = node("feImage", { x: 0, y: 0, width: 1, height: 1, preserveAspectRatio: "none", result: "map" });
        filter.append(map);
        defs.append(filter);
        layer = { filter, map };
        layers.set(name, layer);
      }
      if (layer.key !== key) {
        layer.key = key;
        if (!entry.url) {
          canvas.width = entry.pixels.width;
          canvas.height = entry.pixels.height;
          context.putImageData(entry.pixels, 0, 0);
          entry.url = canvas.toDataURL();
        }
        layer.map.setAttribute("href", entry.url);
        layer.map.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", entry.url);
      }
      const strength = material.dispersion / 100 * 0.32;
      const warpKey = `${scale}/${strength}`;
      const filterValue = `url("#${layer.filter.id}") ${colorFilters}`;
      if (layer.filterValue !== filterValue || !element.style.backdropFilter.includes("url(")) {
        element.style.backdropFilter = filterValue;
        layer.filterValue = filterValue;
      }
      if (layer.warpKey === warpKey) return;
      layer.warpKey = warpKey;
      layer.filter.replaceChildren(layer.map);
      const displace = (adjust, result) => node("feDisplacementMap", {
        in: "SourceGraphic",
        in2: "map",
        xChannelSelector: "R",
        yChannelSelector: "G",
        scale: scale * adjust,
        ...result ? { result } : {}
      });
      if (!strength) layer.filter.append(displace(1));
      else {
        layer.filter.append(
          displace(1 + strength, "redWarp"),
          colorChannel("redWarp", "red", 0),
          displace(1, "greenWarp"),
          colorChannel("greenWarp", "green", 1),
          node("feBlend", { in: "red", in2: "green", mode: "screen", result: "rg" }),
          displace(1 - strength, "blueWarp"),
          colorChannel("blueWarp", "blue", 2),
          node("feBlend", { in: "rg", in2: "blue", mode: "screen" })
        );
      }
    }
    function diagnostics() {
      const sampledState = sampled?.diagnostics();
      const isSampled = sampledMode();
      const backend = isSampled ? sampledState?.rendered || "pending" : rendering;
      const svgApplied = backend === "svg" && [...host.querySelectorAll(".lab-glass-surface")].some((element) => check(element.style.backdropFilter) && element.getBoundingClientRect().width > 1 && +getComputedStyle(element).opacity > 0);
      let reason = [plan.reason, isSampled ? sampledState?.reason : ""].filter(Boolean).join(" ");
      if (backend === "css" && requested === "css") reason = "\u6BD4\u8F03\u7528\u306ECSS\u3092\u9078\u629E\u4E2D\u3067\u3059\u3002";
      return {
        ...sampledState,
        ...browser,
        dpr: devicePixelRatio,
        requested,
        backend,
        reason,
        mode: plan.backend,
        worker: navigator.serviceWorker?.controller ? "\u5236\u5FA1\u4E2D" : isSecureContext ? "\u5236\u5FA1\u524D\uFF0F\u4F7F\u7528\u306A\u3057" : "\u5B89\u5168\u306A\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u5916\uFF08LAN\u306EHTTP\u306A\u3069\uFF09",
        grid: grid?.element.hidden === false,
        svgAvailable: capabilities.svg,
        cssAvailable: capabilities.css,
        refraction: backend === "svg" ? svgApplied ? "SVG\u5909\u4F4D\u30DE\u30C3\u30D7\u9069\u7528\u4E2D\uFF08\u5B9F\u969B\u306E\u6B6A\u307F\u306F\u683C\u5B50\u3067\u78BA\u8A8D\uFF09" : "\u7121\u52B9\uFF0F\u5BFE\u8C61\u306A\u3057" : isSampled && sampledState?.bentSurfaces > 0 ? `\u6709\u52B9\uFF08${sampledState.bentSurfaces}\u9762\u306B\u753B\u7D20\u5909\u4F4D\u3092\u51FA\u529B\uFF09` : "\u7121\u52B9\uFF0F\u5BFE\u8C61\u306A\u3057",
        fallback: Boolean(plan.reason || isSampled && sampledState?.reason),
        output: backend === "svg" ? "\u30D6\u30E9\u30A6\u30B6\u306E\u80CC\u666F\u30B3\u30F3\u30DD\u30B8\u30BF\u30FC\u3067\u63CF\u753B" : isSampled ? sampledState?.output : "\u5C48\u6298\u30D5\u30EC\u30FC\u30E0\u306A\u3057"
      };
    }
    return {
      configure,
      apply,
      diagnostics,
      inspect: () => sampler().inspect(),
      render: (entry, keepUnderOverlay) => {
        if (sampledMode()) sampled?.render(entry, keepUnderOverlay);
      },
      invalidateBackdrop: () => sampled?.markDirty(),
      usesSampledBackdrop: sampledMode,
      actual: () => {
        const value = sampledMode() ? sampled?.actual() : "pending";
        return value === "pending" ? rendering : value;
      },
      testGrid(enabled) {
        grid?.set(enabled);
        sampled?.markDirty();
        invalidate();
      }
    };
  }

  // ui-lab/bottom-bar/renderer/geometry.mjs
  function stretchBar(box, pull, settings2, viewport) {
    const strength = Math.min(1, Math.abs(pull)) * settings2.edgeForce / 100;
    const direction = Math.sign(pull);
    const pattern = settings2.edgePattern;
    const stretch = ["stretch", "squash", "both"].includes(pattern);
    const squash = pattern === "squash" || pattern === "both";
    const shift = pattern === "shift" || pattern === "both";
    const growth = stretch ? settings2.edgeExtension * strength : 0;
    const displacement = shift ? settings2.edgeShift * strength * direction : 0;
    const anchor = settings2.edgeAnchor === "center" ? 0.5 : Number(settings2.edgeAnchor === "pulled" === direction > 0);
    const start = box.left - growth * anchor;
    const end = start + box.width + growth;
    const fittedShift = clamp(displacement, Math.min(0, viewport.left - start), Math.max(0, viewport.right - end));
    const left = Math.max(viewport.left, start + fittedShift);
    const right = Math.min(viewport.right, end + fittedShift);
    const height = box.height * (squash ? 1 - settings2.edgeSquash / 100 * strength : 1);
    return {
      left,
      width: right - left,
      height,
      bottom: box.bottom + (box.height - height) / 2,
      radius: Math.min(box.radius, height / 2)
    };
  }
  function fitLens(center, size, bar, viewport, allowedX, allowedY) {
    const left = Math.max(viewport.left, bar.left - allowedX);
    const right = Math.min(viewport.right, bar.left + bar.width + allowedX);
    const bottom = Math.max(viewport.bottom, bar.bottom - allowedY);
    const top = Math.min(viewport.top, bar.bottom + bar.height + allowedY);
    const width = Math.min(size.width, right - left);
    const height = Math.min(size.height, top - bottom);
    return {
      left: clamp(center.x - width / 2, left, right - width),
      bottom: clamp(center.y - height / 2, bottom, top - height),
      width,
      height,
      radius: size.radius
    };
  }
  function fitVerticalBar(box, resting, shift, deformation, settings2, viewport) {
    const minimum = settings2.verticalThickness ? 1 - settings2.verticalShrink / 100 : 0.6;
    const maximum = settings2.verticalThickness ? settings2.verticalGrow / 100 : 1.4;
    const size = settings2.verticalThickness || settings2.verticalForm ? clamp(
      box.height + resting.height * deformation,
      resting.height * minimum,
      resting.height * maximum
    ) : box.height;
    const height = Math.min(size, viewport.top - viewport.bottom);
    const anchor = settings2.verticalAnchor === "top" ? 1 : settings2.verticalAnchor === "bottom" ? 0 : 0.5;
    const bottom = clamp(box.bottom + (box.height - height) * anchor + shift, viewport.bottom, viewport.top - height);
    return { ...box, bottom, height, radius: settings2.pill ? height / 2 : Math.min(box.radius, height / 2) };
  }
  function resizeBarWidth(box, change, viewport) {
    if (!change) return box;
    const width = Math.min(box.width * (1 + change), viewport.right - viewport.left);
    const left = clamp(box.left + (box.width - width) / 2, viewport.left, viewport.right - width);
    return { ...box, left, width, radius: Math.min(box.radius, width / 2) };
  }
  function offsetLens(box, shift, viewport) {
    const width = Math.min(box.width, viewport.right - viewport.left);
    const height = Math.min(box.height, viewport.top - viewport.bottom);
    return {
      ...box,
      width,
      height,
      left: clamp(box.left, viewport.left, viewport.right - width),
      bottom: clamp(box.bottom + shift, viewport.bottom, viewport.top - height)
    };
  }
  function roundedPath(x, y, w, h, radius) {
    const r = Math.min(radius, w / 2, h / 2);
    if (r === 0) return `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
    const arc = `A${r} ${r} 0 0 1`;
    return `M${x + r} ${y}H${x + w - r}${arc} ${x + w} ${y + r}V${y + h - r}${arc} ${x + w - r} ${y + h}H${x + r}${arc} ${x} ${y + h - r}V${y + r}${arc} ${x + r} ${y}Z`;
  }
  function lensClips(lens, surfaces) {
    const pixels2 = (value) => Math.round(value * 10) / 10;
    const zones = surfaces.filter((surface) => surface.width > 0 && surface.height > 0).map((surface) => ({
      x: pixels2(surface.left - lens.left),
      y: pixels2(lens.bottom + lens.height - surface.bottom - surface.height),
      width: pixels2(surface.width),
      height: pixels2(surface.height),
      radius: pixels2(surface.radius)
    }));
    const inside = zones.map((zone) => roundedPath(zone.x, zone.y, zone.width, zone.height, zone.radius)).join("");
    const boundary = roundedPath(-64, -64, lens.width + 128, lens.height + 128, 0);
    return { zones, inside: inside ? `path("${inside}")` : "inset(100%)", outside: `path(evenodd, "${boundary}${inside}")` };
  }

  // ui-lab/bottom-bar/renderer/selection.mjs
  var iconPaths = {
    bookmark: '<path d="M9 20l-4 2V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v6"/>',
    simple: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    star: '<path d="M15.7 8.1l-4-.5L9.5 3 7.3 7.6l-5 .7 3.6 3.5-.9 4.9 4.5-2.4 2.2 1.2"/>',
    symbol: ""
  };
  function actionIcon(kind, action) {
    const withSign = kind !== "simple";
    const [center, y] = kind === "symbol" ? [12, 12] : [17, 16];
    const sign = withSign ? `<path d="M${center - 4} ${y}h8${action === "add" ? ` M${center} ${y - 4}v8` : ""}"/>` : "";
    return `<svg class="lab-bookmark-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[kind]}${sign}</svg>`;
  }
  function createSelectionControls(selection, count, motion, optics, paintMaterial, requestFrame, manualInput) {
    const actions = Object.fromEntries(Array.from(selection.querySelectorAll("button"), (button, index) => [index === 0 ? "add" : "remove", {
      button,
      label: button.textContent,
      ariaLabel: button.getAttribute("aria-label")
    }]));
    const held = /* @__PURE__ */ new Map();
    let settings2, material, backend;
    function press(action) {
      motion.pressBookmark(action, Boolean(settings2?.bookmarkCustom && !actions[action].button.disabled));
      requestFrame();
    }
    function release(action) {
      motion.releaseBookmark(action);
      requestFrame();
    }
    for (const [action, { button }] of Object.entries(actions)) {
      button.addEventListener("pointerdown", (event) => {
        if (!settings2?.bookmarkCustom || button.disabled || event.button !== 0) return;
        manualInput?.();
        held.set(event.pointerId, action);
        press(action);
      });
      button.addEventListener("keydown", (event) => {
        if (!settings2?.bookmarkCustom || button.disabled || event.repeat || ![" ", "Enter"].includes(event.key)) return;
        manualInput?.();
        press(action);
      });
      button.addEventListener("keyup", (event) => {
        if ([" ", "Enter"].includes(event.key)) release(action);
      });
      button.addEventListener("blur", () => release(action));
    }
    for (const type of ["pointerup", "pointercancel"]) document.addEventListener(type, (event) => {
      const action = held.get(event.pointerId);
      if (action) {
        held.delete(event.pointerId);
        release(action);
      }
    }, true);
    window.addEventListener("blur", () => {
      for (const action of Object.keys(actions)) release(action);
      held.clear();
    });
    function refreshGlass(action) {
      const state = actions[action];
      const style = motion.bookmarkStyles?.[action];
      if (!settings2?.bookmarkCustom || !state.face || style.background !== "glass") return;
      const { offsetWidth: width, offsetHeight: height } = state.button;
      if (!width || !height) return;
      optics.apply(state.face, `bookmark-${action}`, state.material, backend, { width, height, radius: style.radius });
    }
    const resize = new ResizeObserver((entries) => {
      for (const entry of entries) refreshGlass(entry.target === actions.add.button ? "add" : "remove");
    });
    function configure(next, outerMaterial, mode) {
      settings2 = next;
      material = outerMaterial;
      backend = mode;
      selection.toggleAttribute("data-lab-bookmarks", Boolean(next?.bookmarkCustom));
      selection.toggleAttribute("data-lab-count", Boolean(next?.countCustom));
      if (next?.countCustom) {
        count.dataset.direction = next.countDirection;
        count.style.setProperty("--lab-count-size", `${next.countSize}px`);
        count.style.setProperty("--lab-count-weight", next.countWeight);
        count.style.setProperty("--lab-count-color", next.countColor);
        count.style.setProperty("--lab-count-gap", `${next.countGap}px`);
      }
      if (next?.bookmarkCustom) selection.style.setProperty("--lab-bookmark-gap", `${next.bookmarkGap}px`);
      for (const [action, state] of Object.entries(actions)) {
        const { button, label } = state;
        if (!next?.bookmarkCustom) {
          if (state.signature) {
            button.classList.remove("lab-bookmark-action");
            delete button.dataset.labBookmarkContent;
            if (state.ariaLabel === null) button.removeAttribute("aria-label");
            else button.setAttribute("aria-label", state.ariaLabel);
            button.textContent = label;
            state.signature = null;
            state.face = null;
            resize.unobserve(button);
          }
          release(action);
          continue;
        }
        const style = motion.bookmarkStyles[action];
        const signature = `${style.content}/${style.icon}/${style.background}`;
        if (signature !== state.signature) {
          button.classList.add("lab-bookmark-action");
          button.setAttribute("aria-label", state.ariaLabel || label);
          button.replaceChildren();
          state.face = null;
          if (style.background === "glass") {
            state.face = document.createElement("span");
            state.face.className = "lab-glass-surface lab-bookmark-face";
            state.face.setAttribute("aria-hidden", "true");
            button.append(state.face);
            resize.observe(button);
          } else resize.unobserve(button);
          if (style.content !== "text") button.insertAdjacentHTML("beforeend", actionIcon(style.icon, action));
          if (style.content !== "icon") {
            const text = document.createElement("span");
            text.className = "lab-bookmark-text";
            text.textContent = label;
            button.append(text);
          }
          state.signature = signature;
        }
        button.dataset.labBookmarkContent = style.content;
        const tint = `color-mix(in srgb, ${style.backgroundColor} ${100 - style.transparency}%, transparent)`;
        const values = {
          width: `${style.width}px`,
          height: `${style.height}px`,
          radius: `${style.radius}px`,
          padding: `${style.padding}px`,
          align: style.align,
          "icon-size": `${style.iconSize}px`,
          "text-size": `${style.textSize}px`,
          weight: style.weight,
          gap: `${style.gap}px`,
          "icon-color": style.iconColor,
          "text-color": style.textColor,
          tint: style.background === "solid" ? tint : "transparent",
          "disabled-opacity": style.disabledOpacity / 100,
          "disabled-color": style.disabledColor
        };
        for (const [key, value] of Object.entries(values)) button.style.setProperty(`--lab-action-${key}`, value);
        if (state.face) {
          state.material = {
            ...material,
            tint: style.backgroundColor,
            transparency: style.transparency,
            bevel: 6,
            dispersion: 0,
            shadow: 11,
            shadowSpread: 8,
            refraction: material.refraction * 0.48
          };
          paintMaterial(state.face, state.material);
          refreshGlass(action);
        }
      }
    }
    function draw() {
      if (!settings2?.bookmarkCustom) return;
      for (const [action, { button, face }] of Object.entries(actions)) {
        const style = motion.bookmarkStyles[action];
        const progress = button.disabled ? 0 : motion.bookmarks[action].value;
        const scale = style.press === "none" ? 1 : 1 + progress * (style.pressScale / 100 - 1);
        button.style.setProperty("--lab-action-scale", scale);
        if (face) face.style.setProperty("--lab-reflection", `rgb(255 255 255 / ${clamp((material.reflection + progress * style.pressGloss) / 100)})`);
      }
    }
    function showCount(parent, value) {
      if (!settings2?.countCustom) {
        if (parent.textContent !== `${value}\u4EF6\u9078\u629E\u4E2D` || parent.querySelector(".lab-count-number")) parent.textContent = `${value}\u4EF6\u9078\u629E\u4E2D`;
        return;
      }
      let number2 = parent.querySelector(".lab-count-number");
      if (!number2) {
        number2 = document.createElement("span");
        number2.className = "lab-count-number";
        const suffix = document.createElement("span");
        suffix.textContent = "\u4EF6\u9078\u629E\u4E2D";
        parent.replaceChildren(number2, suffix);
      }
      if (number2.textContent !== String(value)) number2.textContent = value;
    }
    return { configure, draw, showCount, press, release };
  }

  // ui-lab/bottom-bar/renderer/bar.mjs
  var pixels = (number2) => `${number2}px`;
  function place(element, left, bottom, width, height, radius, opacity = 1, scaleX = 1, scaleY = 1) {
    Object.assign(element.style, {
      width: pixels(Math.max(0, width)),
      height: pixels(Math.max(0, height)),
      borderRadius: pixels(Math.max(0, radius)),
      opacity,
      transform: `translate3d(${left}px,${-bottom}px,0) scale(${scaleX},${scaleY})`
    });
  }
  function createSurface(className, host) {
    const element = document.createElement("div");
    element.className = `lab-glass-surface ${className}`;
    element.setAttribute("aria-hidden", "true");
    host.append(element);
    return element;
  }
  function applySurface(element, values) {
    const set = (key, value) => element.style.setProperty(`--lab-${key}`, value);
    set("tint", `color-mix(in srgb, var(--lab-base-tint, ${values.tint}) ${100 - values.transparency}%, transparent)`);
    set("edge", `rgb(var(--lab-edge-rgb, 96 155 202) / ${0.08 + values.thickness * 32e-4})`);
    set("reflection", `rgb(255 255 255 / ${values.reflection / 100})`);
    set("highlight", `rgb(255 255 255 / ${values.gloss / 100})`);
    set("shine", `rgb(255 255 255 / ${values.gloss / 400})`);
    set("angle", `${values.angle}deg`);
    set("gloss-width", pixels(values.glossWidth * values.gloss / 100));
    set("shadow", `rgb(var(--lab-shadow-rgb, 17 44 71) / ${values.shadow / 100})`);
    set("shadow-radius", pixels(values.shadowSpread));
  }
  function createBottomBar(adapter) {
    const { nav, selection, count } = adapter;
    const buttons = Array.from(nav.querySelectorAll("[data-nav-screen]"));
    const originals = [nav, selection].map((element) => {
      const marker = document.createComment("WordDeck dock placement");
      element.before(marker);
      return { element, marker };
    });
    const dock = document.createElement("div");
    dock.className = "lab-glass-dock";
    document.body.append(dock);
    const outer = createSurface("lab-glass-outer", dock);
    const flank = createSurface("lab-glass-flank", dock);
    const separated = createSurface("lab-glass-separated", dock);
    const lens = createSurface("lab-glass-lens", dock);
    const insideLens = createSurface("lab-glass-lens-inside", dock);
    const outsideLens = createSurface("lab-glass-lens-outside", dock);
    insideLens.hidden = true;
    outsideLens.hidden = true;
    const restore = document.createElement("button");
    restore.className = "lab-glass-restore";
    restore.type = "button";
    restore.setAttribute("aria-label", "\u4E0B\u90E8\u30D0\u30FC\u3092\u518D\u8868\u793A");
    restore.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 14 6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    restore.hidden = true;
    dock.append(restore);
    const optics = createGlassOptics(dock, adapter.backdrop, () => {
      if (playback) requestAnimationFrame(() => {
        if (playback && !document.hidden) draw();
      });
      else requestFrame(true);
    }, { testGrid: adapter.testGrid !== false, livePageBackdrop: adapter.livePageBackdrop, brightnessOffset: adapter.brightnessOffset });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const activeTab = () => Math.max(0, buttons.findIndex((button) => button.dataset.navScreen === adapter.screen()));
    const motion = new GlassMotion(defaults, activeTab(), reduce.matches);
    const selectionControls = createSelectionControls(selection, count, motion, optics, applySurface, requestFrame, adapter.manualInput);
    let config = defaults;
    let backend = "css";
    let original = false;
    let frame = 0;
    let frameTime = 0;
    let redrawBar = false;
    let refreshBackdrop = false;
    let followScrollUntil = 0;
    let tabBackdrop = null;
    let pendingTab = null;
    let measurePending = false;
    let lastReport = 0;
    let frameIntervals = [];
    let playback = false;
    let pointer = null;
    let pointerOrigin;
    let metrics = [];
    let width = 1;
    let lastCountHTML = "";
    let sampleAt = -Infinity;
    let adaptiveTint = "";
    let lastScreen = adapter.screen();
    let lastContentWidth = 0;
    let material, lensMaterial, outsideMaterial, viewport, safeVerticalViewport;
    let shapedBar = false, shapedLens = false;
    const css = (key, value) => dock.style.setProperty(`--lab-${key}`, value);
    const currentBackend = () => original ? "original" : optics.actual();
    const emit = (rate = null) => adapter.report?.({ backend: currentBackend(), ...rate });
    let lastBackend = "pending";
    function enable(enabled) {
      original = !enabled;
      dock.hidden = original;
      document.body.classList.toggle("lab-renderer-active", enabled);
      if (!enabled && adapter.livePageBackdrop) document.body.classList.remove("lab-live-page-backdrop");
      for (const { element, marker } of originals) {
        if (enabled && element.parentElement !== dock) dock.append(element);
        else if (!enabled) marker.after(element);
      }
      if (!enabled) {
        endPointer(false);
        selection.removeAttribute("data-order");
        selectionControls.configure(null);
        clearTabDeformation();
        count.textContent = `${motion.count}\u4EF6\u9078\u629E\u4E2D`;
        lastCountHTML = "";
        adapter.refreshDock();
      }
      emit();
    }
    function safeSides(safe = getComputedStyle(dock)) {
      return ["left", "right"].map((side) => parseFloat(safe.getPropertyValue(`--lab-safe-${side}`)) || 0);
    }
    function measureViewport() {
      const safe = getComputedStyle(dock);
      const [insetLeft, insetRight] = safeSides(safe);
      const rect = dock.getBoundingClientRect();
      const root = document.documentElement;
      viewport = {
        left: insetLeft - rect.left,
        right: root.clientWidth - insetRight - rect.left,
        bottom: rect.bottom - root.clientHeight,
        top: rect.bottom
      };
      safeVerticalViewport = {
        ...viewport,
        bottom: viewport.bottom + (parseFloat(safe.getPropertyValue("--lab-safe-bottom")) || 0),
        top: viewport.top - (parseFloat(safe.getPropertyValue("--lab-safe-top")) || 0)
      };
      return root.clientWidth - insetLeft - insetRight;
    }
    function measure(viewportWidth) {
      const safe = safeSides();
      viewportWidth ?? (viewportWidth = document.documentElement.clientWidth - safe[0] - safe[1]);
      const availableWidth = Math.max(176, viewportWidth - config.margin * 2);
      width = config.layout === "full" ? viewportWidth : Math.max(176, Math.min(availableWidth, config.layout === "compact" ? Math.round(availableWidth * 0.83) : 720));
      const selectedWidth = width * config.selectionWidth / 100;
      const padding = Math.min(config.padding, (width - 176) / 2);
      const gap = Math.min(config.tabGap, (width - 176 - padding * 2) / 3);
      css("padding", pixels(padding));
      css("gap", pixels(gap));
      css("nav-width", pixels(width));
      css("nav-height", pixels(config.height));
      css("selection-width", pixels(selectedWidth));
      css("selection-height", pixels(config.selectionHeight));
      document.body.style.setProperty("--lab-dock-room", pixels(Math.max(config.height, config.selectionHeight) + config.bottom + 16));
      const navBox = nav.getBoundingClientRect();
      if (pointerOrigin) pointerOrigin.bounds = navBox;
      metrics = buttons.map((button, index) => {
        const rect = button.getBoundingClientRect();
        const left = rect.width ? rect.left - navBox.left - (parseFloat(button.style.translate) || 0) : index * width / 4;
        const w = rect.width || width / 4;
        return { left, width: w, center: left + w / 2 };
      });
      lastContentWidth = viewportWidth;
      measureViewport();
      motion.horizontalRoom = Math.max(0, viewportWidth - width);
    }
    const outerLayers = [[outer, "outer", 1], [separated, "segment", 0.25], [flank, "flank", 0.5]];
    function staticOuterMaps() {
      const s = config;
      const radius = s.pill ? Math.max(s.height, s.selectionHeight) / 2 : s.radius;
      for (const [element, name, ratio] of outerLayers) {
        optics.apply(element, name, material, backend, { width: width * ratio, height: s.height, radius, smoothEdge: true });
      }
    }
    function updateOptics() {
      const s = config;
      const d = derivedSettings(s);
      material = {
        tint: s.theme === "dark" ? `color-mix(in srgb, ${s.glassTint} 18%, #182635)` : s.glassTint,
        transparency: backend === "solid" ? s.glassTransparency * 0.64 : s.glassTransparency,
        refraction: d.outerDisplacement,
        bevel: s.glassBevel,
        thickness: s.glassThickness,
        blur: s.glassBlur,
        saturation: s.glassSaturation,
        brightness: s.glassBrightness,
        gloss: s.glassGloss,
        glossWidth: s.glossWidth,
        reflection: s.reflection,
        angle: s.lightAngle,
        dispersion: s.dispersion,
        shadow: s.shadow,
        shadowSpread: s.shadowSpread
      };
      for (const [element] of outerLayers) applySurface(element, material);
      staticOuterMaps();
      lensMaterial = {
        ...material,
        tint: s.theme === "dark" ? `color-mix(in srgb, ${s.lensTint} 24%, #294463)` : s.lensTint,
        transparency: s.lensTransparency,
        refraction: d.lensDisplacement,
        bevel: 4 + s.lensThickness * 0.12,
        thickness: s.lensThickness,
        blur: s.lensBlur,
        gloss: s.lensGloss,
        brightness: 108,
        shadow: 12,
        shadowSpread: 12,
        reflection: s.lensGloss * 0.7,
        dispersion: 0
      };
      applySurface(lens, lensMaterial);
      applySurface(insideLens, lensMaterial);
      optics.apply(lens, "lens", lensMaterial, backend, { width: width / 4, height: s.height * s.lensHeight / 100, radius: s.lensRadius });
      outsideMaterial = {
        ...lensMaterial,
        transparency: s.lensOutsideTransparency,
        gloss: s.lensOutsideGloss,
        reflection: s.lensOutsideGloss * 0.7,
        refraction: d.outsideLensDisplacement
      };
      applySurface(outsideLens, outsideMaterial);
      selectionControls.configure(s, material, backend);
      adaptiveTint = "";
      sampleAt = -Infinity;
    }
    function apply(settings2, compareOriginal = false) {
      config = settings2;
      motion.settings = settings2;
      if (original !== compareOriginal || !compareOriginal && nav.parentElement !== dock) enable(!compareOriginal);
      document.body.dataset.labTheme = settings2.theme;
      if (original) {
        emit();
        return;
      }
      backend = optics.configure(settings2.backend);
      if (adapter.livePageBackdrop) document.body.classList.toggle("lab-live-page-backdrop", backend === "css");
      const { labels, distribution, emphasis } = settings2;
      Object.assign(dock.dataset, { labels, distribution, emphasis, scrollMode: settings2.scrollMode, shrinkShape: settings2.shrinkShape });
      selection.dataset.order = settings2.selectionLayout;
      document.body.style.setProperty("--lab-dock-distance", pixels(settings2.bottom));
      for (const [key, value] of Object.entries({
        bottom: pixels(settings2.bottom),
        "mini-background": settings2.theme === "dark" ? "#24364d" : "#edf6ff",
        "icon-size": pixels(settings2.icon),
        "label-size": pixels(settings2.label),
        "label-gap": pixels(settings2.labelGap),
        "active-ink": settings2.theme === "dark" ? `color-mix(in srgb, ${settings2.activeColor}, white 45%)` : settings2.activeColor,
        "idle-ink": settings2.theme === "dark" ? `color-mix(in srgb, ${settings2.idleColor}, white 63%)` : settings2.idleColor
      })) css(key, value);
      if (settings2.scrollMode === "fixed") motion.restoreScroll();
      measure();
      updateOptics();
      adapter.refreshDock();
      sync();
      draw();
      emit();
    }
    function adaptToContent(stamp) {
      if (!config.adapt || stamp - sampleAt < 140) return;
      sampleAt = stamp;
      const r = dock.getBoundingClientRect();
      const pointY = clamp(r.bottom - 16, 0, Math.max(0, innerHeight - 1));
      const values = [0.22, 0.52, 0.78].map((fraction) => {
        const stack = document.elementsFromPoint(clamp(r.left + r.width * fraction, 0, innerWidth - 1), pointY);
        for (const element of stack) {
          if (dock.contains(element)) continue;
          const rgb = getComputedStyle(element).backgroundColor.match(/[\d.]+/g)?.map(Number);
          if (rgb && (rgb[3] ?? 1) > 0.45) return (rgb[0] * 0.213 + rgb[1] * 0.715 + rgb[2] * 0.072) / 255;
        }
        return config.theme === "dark" ? 0.16 : 0.94;
      });
      const luminance = values.reduce((sum, n) => sum + n, 0) / values.length;
      const strength = Math.round(clamp((0.76 - luminance) * 10, 0, 5)) / 10;
      const amount = clamp(100 - material.transparency + strength * 23, 0, 100);
      const tint = `color-mix(in srgb, ${material.tint} ${amount}%, transparent)`;
      if (adaptiveTint === tint) return;
      adaptiveTint = tint;
      [outer, flank, separated].forEach((layer) => layer.style.setProperty("--lab-tint", tint));
    }
    function drawCount() {
      const progress = motion.countProgress;
      const value = `${motion.count}\u4EF6\u9078\u629E\u4E2D`;
      const transition = config.countMotion;
      if (progress >= 1 || transition === "instant") {
        if (count.firstElementChild?.classList.contains("lab-count-motion")) count.replaceChildren();
        selectionControls.showCount(count, motion.count);
        lastCountHTML = value;
        count.style.opacity = "1";
        return;
      }
      if (lastCountHTML !== value || !count.firstElementChild) {
        const label2 = document.createElement("span");
        label2.className = "lab-count-motion";
        label2.textContent = value;
        count.replaceChildren(label2);
        lastCountHTML = value;
      }
      const label = count.firstElementChild;
      const outgoing = progress < 0.4;
      const phase = outgoing ? progress / 0.4 : (progress - 0.4) / 0.6;
      selectionControls.showCount(label, outgoing ? motion.previousCount : motion.count);
      label.style.opacity = outgoing ? 1 - phase : phase;
      label.style.transform = transition === "roll" ? `translateY(${outgoing ? phase * -12 : (1 - phase) * 12}px)` : "none";
    }
    function clearTabDeformation() {
      for (const button of buttons) {
        button.style.removeProperty("translate");
        button.style.removeProperty("--lab-edge-icon-scale");
        button.style.removeProperty("--lab-vertical-label-scale");
        button.style.removeProperty("--lab-form-icon-y");
        button.style.removeProperty("--lab-form-label-y");
      }
      for (const [layer] of outerLayers) {
        layer.style.removeProperty("--lab-sheen-x");
        layer.style.removeProperty("--lab-sheen-y");
        if (material) layer.style.setProperty("--lab-reflection", `rgb(255 255 255 / ${material.reflection / 100})`);
      }
    }
    function drawLens(center, lensWidth, lensHeight, spread, scale, mode, shrunk, bar, surfaces, pull, vertical, lensShift, form) {
      const s = config;
      const both = s.edgePattern === "both" || s.edgePattern === "lens";
      const edgeOnly = s.edgeElastic && both && Math.abs(pull) > 4e-4;
      const gesture = Math.abs(scale - 1) > 4e-4 || spread > 4e-4 || motion.dragAmount.value > 4e-4 || Math.abs(pull) > 4e-4;
      const overhang = s.lensOverhang && gesture || edgeOnly;
      const adjusted = (overhang || vertical || Math.abs(lensShift) > 1e-3 || form.width || form.height) && mode < 0.99 && shrunk < 0.99;
      const opacity = (1 - mode) * (1 - shrunk);
      if (adjusted) {
        const drag = s.lensOverhang ? motion.dragAmount.value : 0;
        const allowedX = !s.lensSides ? 0 : s.lensOverhangX;
        const offset = !s.edgeElastic || both ? pull * allowedX : 0;
        const size = {
          width: lensWidth * scale * (1 + spread) * mix(1, s.lensDragWidth / 100, drag) * (1 + form.width),
          height: lensHeight * scale * (1 - spread * 0.42) * mix(1, s.lensDragHeight / 100, drag) * (1 + form.height),
          radius: s.lensRadius
        };
        const lensCenterY = s.verticalForm && !s.verticalLens ? bar.bottom + bar.height / 2 : s.height / 2;
        const horizontalShape = overhang ? fitLens({ x: center + offset, y: lensCenterY }, size, bar, viewport, allowedX, s.lensOverhangY) : { ...size, left: center - size.width / 2, bottom: lensCenterY - size.height / 2 };
        const shape = vertical || Math.abs(lensShift) > 1e-3 || form.width || form.height ? offsetLens(horizontalShape, lensShift, safeVerticalViewport) : horizontalShape;
        const clips = lensClips(shape, surfaces);
        lens.toggleAttribute("data-layered", true);
        insideLens.style.clipPath = clips.inside;
        outsideLens.style.clipPath = clips.outside;
        insideLens.hidden = false;
        outsideLens.hidden = false;
        for (const layer of [lens, insideLens, outsideLens]) {
          place(layer, shape.left, shape.bottom, shape.width, shape.height, shape.radius, opacity);
        }
        optics.apply(lens, "lens", lensMaterial, backend, { ...shape, zones: clips.zones, outsideRefraction: outsideMaterial.refraction }, true);
        shapedLens = true;
      } else {
        if (shapedLens) {
          insideLens.hidden = true;
          outsideLens.hidden = true;
          lens.removeAttribute("data-layered");
          optics.apply(lens, "lens", lensMaterial, backend, { width: width / 4, height: s.height * s.lensHeight / 100, radius: s.lensRadius });
          shapedLens = false;
        }
        place(
          lens,
          center - lensWidth / 2,
          (s.height - lensHeight) / 2,
          lensWidth,
          lensHeight,
          s.lensRadius,
          opacity,
          scale * (1 + spread),
          scale * (1 - spread * 0.42)
        );
      }
      const sheen = `${clamp(20 + motion.stretch.value * 150 + pull * 28, 3, 95)}%`;
      const finish = adjusted ? insideLens : lens;
      const formGlint = Math.abs(form.height) * 0.22;
      finish.style.setProperty("--lab-sheen-x", sheen);
      finish.style.setProperty("--lab-sheen-y", `${clamp(2 - lensShift * 0.62, 0, 42)}%`);
      finish.style.setProperty("--lab-reflection", `rgb(255 255 255 / ${clamp(s.lensGloss * 7e-3 + (scale - 1) * s.pressGloss / 35 + formGlint)})`);
      if (adjusted) {
        outsideLens.style.setProperty("--lab-sheen-x", sheen);
        outsideLens.style.setProperty("--lab-sheen-y", `${clamp(2 - lensShift * 0.62, 0, 42)}%`);
        outsideLens.style.setProperty("--lab-reflection", `rgb(255 255 255 / ${clamp(s.lensOutsideGloss * 7e-3 + (scale - 1) * s.pressGloss / 35 + formGlint)})`);
      }
    }
    function draw(stamp = performance.now()) {
      if (original || !adapter.visible()) return;
      const s = config;
      const raw = motion.mode.value;
      const mode = clamp(raw);
      const shrunk = clamp(motion.scroll.value);
      const mini = s.scrollMode === "hide" ? 44 : s.shrinkShape === "pill" ? Math.max(66, width * s.shrinkSize / 100) : Math.max(44, s.height * s.shrinkSize / 100);
      const style = motion.transitionStyle;
      const geometry = style === "fade" ? Number(mode >= 0.5) : raw;
      const fade = style === "fade" ? 0.32 + 0.68 * Math.abs(mode * 2 - 1) : 1;
      const w = mix(mix(width, width * s.selectionWidth / 100, geometry), mini, shrunk);
      const miniHeight = Math.max(44, s.height * s.shrinkSize / 100);
      const h = mix(mix(s.height, s.selectionHeight, geometry), s.scrollMode === "hide" ? 44 : miniHeight, shrunk);
      const radius = mix(mix(s.pill ? s.height / 2 : s.radius, s.selectionRadius, clamp(geometry)), h / 2, shrunk);
      const gone = s.scrollMode === "hide" ? shrunk : 0;
      const pull = s.edgeElastic || s.lensOverhang ? clamp(motion.edge.value, -1, 1) * (1 - mode) * (1 - shrunk) : 0;
      const fixedShape = s.edgeElastic && (s.edgePattern === "shift" || s.edgePattern === "lens");
      const thickness = 1 + Math.max(0, motion.pressure.value - 1) * 0.13 * (1 - mode) * (fixedShape ? 1 - clamp(Math.abs(pull) * 8) : 1);
      const elastic = s.edgeElastic && s.edgePattern !== "lens" && s.edgeForce > 0 && Math.abs(pull) > 4e-4;
      const restingBar = { left: (width - w) / 2, bottom: -gone * h * 0.85, width: w, height: h, radius };
      const touchShape = { ...restingBar, height: h * thickness, bottom: restingBar.bottom - h * (thickness - 1) / 2 };
      const horizontalBar = elastic ? stretchBar(touchShape, pull, s, viewport) : restingBar;
      const normalFraction = (1 - mode) * (1 - shrunk);
      const boundShift = (value) => clamp(value, -s.verticalDown, s.verticalUp) * normalFraction;
      const barShift = s.verticalBar ? s.verticalForm ? clamp(motion.vertical.bar.value, -s.formBarShift, s.formBarShift) * normalFraction : boundShift(motion.vertical.bar.value) : 0;
      const lensShift = s.verticalLens ? boundShift(motion.vertical.lens.value) : 0;
      const deformation = s.verticalThickness ? motion.vertical.shape.value * normalFraction : 0;
      const ratio = (key, limit) => s.verticalForm && Math.abs(motion.vertical[key].value) > 12e-5 ? clamp(motion.vertical[key].value, -limit, limit) * normalFraction : 0;
      const formWidth = ratio("formWidth", Math.min(0.2, s.formMaximum / 100));
      const formHeight = ratio("formHeight", s.formMaximum / 100);
      const lensForm = { width: ratio("formLensWidth", 0.35), height: ratio("formLensHeight", 0.35) };
      const vertical = Math.abs(barShift) > 1e-3 || Math.abs(deformation) > 1e-4 || s.verticalThickness && elastic || Boolean(formWidth || formHeight);
      const bar = vertical ? resizeBarWidth(
        fitVerticalBar(elastic ? horizontalBar : touchShape, restingBar, barShift, deformation + formHeight, s, safeVerticalViewport),
        formWidth,
        viewport
      ) : horizontalBar;
      const reshaped = elastic || vertical;
      const splitIndex = buttons.findIndex((button) => button.dataset.navScreen === s.splitTab);
      const showSplit = s.layout === "split" && mode < 0.99 && shrunk < 0.99 && metrics[splitIndex];
      const surfaces = [];
      function drawSurface(layer, left, span, alpha, bottom = bar.bottom) {
        const scale = reshaped ? 1 : thickness;
        place(outerLayers[layer][0], left, bottom, span, bar.height, bar.radius, alpha, 1, scale);
        const shape = { left, width: span, bottom: bottom - bar.height * (scale - 1) / 2, height: bar.height * scale, radius: bar.radius, smoothEdge: true };
        if (alpha > 0 && span > 0) {
          surfaces.push(shape);
          if (reshaped) {
            const [surface, name] = outerLayers[layer];
            surface.style.setProperty("--lab-sheen-x", `${clamp(24 + pull * 52, 3, 94)}%`);
            surface.style.setProperty("--lab-sheen-y", `${clamp(2 - barShift * 0.62 + Math.abs(formHeight) * 70, 0, 42)}%`);
            surface.style.setProperty("--lab-reflection", `rgb(255 255 255 / ${clamp(material.reflection / 100 + Math.abs(formHeight) * 0.18)})`);
            optics.apply(surface, name, material, backend, shape, true);
          }
        }
      }
      if (showSplit) {
        const middle = metrics[splitIndex];
        const gap = 5 * (1 - mode) * (1 - shrunk);
        const splitIn = (splitIndex === 0 ? 0 : middle.left - 1) * bar.width / width;
        const splitOut = (splitIndex === 3 ? width : middle.left + middle.width + 1) * bar.width / width;
        const bottom = reshaped ? bar.bottom : 0;
        drawSurface(0, bar.left, splitIn - gap, splitIn ? fade : 0, bottom);
        drawSurface(
          1,
          bar.left + splitIn + (splitIndex ? gap : 0),
          splitOut - splitIn - gap * Number(splitIndex !== 0) - gap * Number(splitIndex !== 3),
          fade,
          bottom
        );
        drawSurface(2, bar.left + splitOut + gap, bar.width - splitOut - gap, splitIndex === 3 ? 0 : fade, bottom);
      } else {
        const iconOnly = s.scrollMode === "shrink" && s.shrinkShape === "icon";
        drawSurface(0, bar.left, bar.width, fade * (1 - gone) * (iconOnly ? 1 - shrunk : 1));
        separated.style.opacity = "0";
        flank.style.opacity = "0";
      }
      if (reshaped) {
        const follow = s.edgeIcons === "follow" ? 1 : s.edgeIcons === "partial" ? 0.5 : 0;
        const verticalFollow = s.verticalContent === "follow" ? 1 : s.verticalContent === "partial" ? 0.5 : 0;
        const centerY = vertical ? restingBar.bottom + restingBar.height / 2 - bar.bottom - bar.height / 2 : 0;
        const contentY = s.verticalForm ? 0 : centerY * verticalFollow;
        const labelScale = vertical && s.verticalContentStretch ? clamp(bar.height / h, 0.78, 1.18) : 1;
        const spacingChange = s.verticalForm ? (bar.width - horizontalBar.width) * s.formContentSpacing / 100 : 0;
        const widthRatio = bar.width / horizontalBar.width - 1;
        const heightRatio = bar.height / (elastic ? horizontalBar.height : touchShape.height) - 1;
        buttons.forEach((button, index2) => {
          const center = metrics[index2]?.center ?? 0;
          const displacement = horizontalBar.left - restingBar.left + (horizontalBar.width - restingBar.width) * center / width;
          const x = displacement * follow + spacingChange * (center / width - 0.5);
          button.style.translate = x || contentY ? `${x}px ${contentY}px` : "";
          const baseIconX = elastic && s.edgeIconStretch ? 1 + (horizontalBar.width / w - 1) * 1.6 : 1;
          const baseIconY = elastic && s.edgeIconStretch ? horizontalBar.height / (h * thickness) : 1;
          const iconX = s.verticalForm ? baseIconX * (1 + widthRatio * s.formIconScale / 100) : baseIconX;
          const iconY = s.verticalForm ? baseIconY * (1 + heightRatio * s.formIconScale / 100) : vertical ? labelScale : baseIconY;
          if (iconX !== 1 || iconY !== 1) button.style.setProperty("--lab-edge-icon-scale", `${iconX} ${iconY}`);
          else button.style.removeProperty("--lab-edge-icon-scale");
          if (s.verticalForm) {
            button.style.setProperty("--lab-form-icon-y", `0 ${centerY * s.formIconPosition / 100}px`);
            button.style.setProperty("--lab-form-label-y", `0 ${centerY * s.formLabelPosition / 100}px`);
            button.style.setProperty("--lab-vertical-label-scale", `${1 + widthRatio * s.formLabelScale / 100} ${1 + heightRatio * s.formLabelScale / 100}`);
          } else {
            button.style.removeProperty("--lab-form-icon-y");
            button.style.removeProperty("--lab-form-label-y");
            if (labelScale !== 1) button.style.setProperty("--lab-vertical-label-scale", `1 ${labelScale}`);
            else button.style.removeProperty("--lab-vertical-label-scale");
          }
        });
      } else if (shapedBar) {
        staticOuterMaps();
        clearTabDeformation();
      }
      shapedBar = reshaped;
      const location2 = clamp(motion.x.value, 0, 3);
      const index = Math.floor(location2);
      const a = metrics[index], b = metrics[Math.min(3, index + 1)];
      if (a && b) {
        const tabWidth = mix(a.width, b.width, location2 - index);
        const center = mix(a.center, b.center, location2 - index) + (motion.x.value - location2) * tabWidth;
        const lensWidth = tabWidth * s.lensWidth / 100;
        const lensHeight = Math.max(12, s.height - Math.min(16, s.padding * 1.6)) * s.lensHeight / 100;
        const spread = Math.abs(motion.stretch.value);
        const lensScale = Math.max(0.9, motion.pressure.value);
        const lensBounds = s.verticalForm && !s.verticalLens ? { ...horizontalBar, bottom: bar.bottom, height: bar.height } : horizontalBar;
        drawLens(center, lensWidth, lensHeight, spread, lensScale, mode, shrunk, lensBounds, surfaces, pull, vertical, lensShift, lensForm);
      }
      const navAlpha = s.oldFade === 0 ? Number(mode === 0) : clamp(1 - mode / (s.oldFade / 100));
      const selectAlpha = s.newFade === 100 ? Number(mode === 1) : clamp((mode - s.newFade / 100) / (1 - s.newFade / 100));
      css("nav-opacity", navAlpha * (1 - shrunk));
      css("selection-opacity", selectAlpha * (1 - shrunk));
      const useSlide = motion.transitionStyle === "slide";
      css("content-y", pixels(useSlide ? mode * 18 : 0));
      css("selection-y", pixels(useSlide ? (1 - mode) * 18 : 0));
      if (s.emphasis === "scale" || s.emphasis === "both") {
        const pressAmount = clamp((motion.pressure.value - 1) / 0.14);
        buttons.forEach((button, index2) => {
          const strength = motion.tab === index2 ? 1 : pressAmount * Math.max(0, 1 - Math.abs(index2 - location2));
          button.style.setProperty("--lab-icon-emphasis", 1 + (s.iconScale / 100 - 1) * strength);
        });
      }
      const isMini = shrunk > 0.72;
      dock.dataset.active = isMini ? "mini" : motion.mode.target ? "selection" : "normal";
      restore.hidden = !isMini;
      restore.style.height = pixels(h);
      drawCount();
      selectionControls.draw();
      renderBackdrop(stamp);
    }
    function renderBackdrop(stamp) {
      if (tabBackdrop) {
        if (stamp >= tabBackdrop.endsAt) tabBackdrop = null;
        else if (stamp >= tabBackdrop.refreshAt) tabBackdrop.phase = 1;
      }
      const behindOverlay = adapter.behindStudyOverlay?.();
      optics.render(tabBackdrop?.screen ? tabBackdrop : void 0, behindOverlay);
      if (!behindOverlay && !tabBackdrop && (!(adapter.livePageBackdrop && backend === "css") || !motion.moving)) {
        adaptToContent(stamp);
      }
      const current = currentBackend();
      if (lastBackend !== current) {
        lastBackend = current;
        emit();
      }
    }
    for (const button of buttons) button.setAttribute("aria-label", button.querySelector("strong").textContent);
    function tick(now) {
      frame = 0;
      if (original || document.hidden || !adapter.visible() || playback) return;
      if (pendingTab?.ready) {
        const { index, from } = pendingTab;
        pendingTab = null;
        if (adapter.screen() === from && !adapter.blocked()) openTab(buttons[index].dataset.navScreen);
        else sync();
      }
      const scrollY = window.scrollY;
      const scrollChanged = scrollY !== motion.scrollY;
      if (scrollChanged) {
        motion.moveScroll(scrollY);
        if (optics.usesSampledBackdrop()) followScrollUntil = now + 180;
      }
      const updateBar = redrawBar || motion.moving;
      const updateBackdrop = refreshBackdrop || scrollChanged || tabBackdrop && (now >= tabBackdrop.endsAt || tabBackdrop.phase === 0 && now >= tabBackdrop.refreshAt);
      redrawBar = false;
      refreshBackdrop = false;
      if (frameTime) {
        const dt = now - frameTime;
        frameIntervals.push(dt);
        if (frameIntervals.length > 24) frameIntervals.shift();
        if (updateBar) {
          const stepLimit = motion.glidingTab ? 64 : adapter.livePageBackdrop ? 100 : 50;
          motion.advance(motion.time + Math.min(dt, stepLimit));
        }
      }
      frameTime = now;
      if (measurePending) {
        measurePending = false;
        measure();
      }
      if (updateBar) draw(now);
      else if (updateBackdrop) renderBackdrop(now);
      if (now - lastReport > 480 && frameIntervals.length) {
        const ms = frameIntervals.reduce((sum, value) => sum + value, 0) / frameIntervals.length;
        emit({ fps: Math.round(1e3 / ms), ms: +ms.toFixed(1) });
        lastReport = now;
      }
      if (pendingTab) {
        pendingTab.ready = true;
        queueFrame();
      }
      if (motion.moving) queueFrame();
      else if (tabBackdrop && now < tabBackdrop.endsAt || now < followScrollUntil) queueFrame();
      else frameTime = 0;
    }
    function queueFrame() {
      if (!frame && !playback && !original && !document.hidden && adapter.visible()) frame = requestAnimationFrame(tick);
    }
    function requestFrame(backgroundOnly = false) {
      if (backgroundOnly) refreshBackdrop = true;
      else redrawBar = true;
      queueFrame();
    }
    function followTouchScroll(event) {
      if (original || playback || !optics.usesSampledBackdrop() || dock.contains(event.target) || event.target.closest?.(".study-overlay")) return;
      followScrollUntil = performance.now() + 180;
      queueFrame();
    }
    function sync() {
      if (original || playback) return;
      const screen = adapter.screen();
      if (pendingTab && (screen !== pendingTab.from || !adapter.visible() || adapter.blocked())) pendingTab = null;
      if (pointer !== null && (!adapter.visible() || adapter.blocked() || screen !== lastScreen)) endPointer(false);
      if (screen !== lastScreen) {
        lastScreen = screen;
        if (adapter.livePageBackdrop && optics.usesSampledBackdrop()) {
          const now = performance.now();
          const enteringScreen = adapter.backdrop.querySelector(".screen.is-active");
          const hasEntryAnimation = enteringScreen?.getAnimations?.().some((animation) => animation.animationName === "screen-enter");
          tabBackdrop = adapter.visible() ? {
            screen: hasEntryAnimation ? enteringScreen : null,
            phase: 0,
            refreshAt: hasEntryAnimation ? now + 100 : Infinity,
            endsAt: now + (hasEntryAnimation ? 310 : 80)
          } : null;
          optics.invalidateBackdrop();
        }
        if (adapter.livePageBackdrop) measurePending = true;
        else measure();
        motion.scrollY = window.scrollY;
        motion.restoreScroll();
        sampleAt = -Infinity;
      }
      motion.select(pendingTab?.index ?? activeTab());
      motion.setMode(adapter.selecting());
      motion.setCount(adapter.selectedCount());
      requestFrame();
    }
    function track(clientX, bounds) {
      const x = (clientX - bounds.left) * width / Math.max(1, bounds.width);
      const next = metrics.findIndex((metric) => x <= metric.center);
      if (next === -1 || next === 0) {
        const index = next === 0 ? 0 : 3;
        const beyond = x - metrics[index].center;
        const units = beyond / Math.max(1, metrics[index].width);
        return { position: index + (config.edgeElastic || config.lensOverhang ? units : clamp(units, -0.24, 0.24)), beyond };
      }
      const previous = metrics[next - 1].center;
      return { position: next - 1 + clamp((x - previous) / Math.max(1, metrics[next].center - previous)), beyond: 0 };
    }
    function endPointer(commit) {
      if (pointer === null) return;
      const id = pointer;
      pointer = null;
      pointerOrigin = null;
      const deferredTap = motion.pointer?.waitForTap && !motion.pointer.verticalGesture;
      const next = motion.release(commit);
      if (nav.hasPointerCapture(id)) nav.releasePointerCapture(id);
      if (commit && deferredTap) {
        pendingTab = { index: next, from: adapter.screen(), ready: false };
        if (!frameTime) frameTime = performance.now();
      } else if (commit) {
        openTab(buttons[next].dataset.navScreen);
      }
      requestFrame();
    }
    function openTab(screen) {
      adapter.openTab(screen);
      sync();
    }
    nav.addEventListener("pointerdown", (event) => {
      const index = buttons.indexOf(event.target.closest("[data-nav-screen]"));
      if (original || index < 0 || event.button !== 0 || !event.isPrimary || adapter.blocked()) return;
      event.stopImmediatePropagation();
      event.preventDefault();
      adapter.manualInput?.();
      if (pointer !== null) endPointer(false);
      if (pendingTab) {
        pendingTab = null;
        motion.select(activeTab());
      }
      pointer = event.pointerId;
      const bounds = nav.getBoundingClientRect();
      pointerOrigin = { x: event.clientX, y: event.clientY, bounds };
      nav.setPointerCapture(pointer);
      const distantTap = adapter.livePageBackdrop && !reduce.matches && Math.abs(index - activeTab()) > 1;
      motion.press(index, track(event.clientX, bounds).position, distantTap);
      requestFrame();
    }, true);
    document.addEventListener("pointermove", (event) => {
      if (event.pointerId !== pointer) return;
      if (event.pointerType === "mouse" && !(event.buttons & 1)) {
        endPointer(false);
        return;
      }
      const { position, beyond } = track(event.clientX, pointerOrigin.bounds);
      motion.move(position, beyond, pointerOrigin.y - event.clientY, event.clientX - pointerOrigin.x);
      requestFrame();
    }, true);
    document.addEventListener("pointerup", (event) => {
      if (event.pointerId !== pointer) return;
      const bounds = nav.getBoundingClientRect();
      const followedVertically = motion.pointer?.verticalGesture;
      endPointer(!adapter.blocked() && (followedVertically || event.clientY >= bounds.top - 44 && event.clientY <= bounds.bottom + 44));
    }, true);
    document.addEventListener("pointercancel", (event) => {
      if (event.pointerId === pointer) endPointer(false);
    }, true);
    nav.addEventListener("lostpointercapture", (event) => {
      if (event.pointerId === pointer && !event.buttons) endPointer(false);
    });
    document.addEventListener("pointerout", (event) => {
      if (event.pointerId === pointer && !event.relatedTarget && !nav.hasPointerCapture(pointer)) endPointer(false);
    }, true);
    function cancelNavigation() {
      endPointer(false);
      if (!pendingTab) return;
      pendingTab = null;
      sync();
    }
    window.addEventListener("blur", cancelNavigation);
    window.addEventListener("pagehide", cancelNavigation);
    nav.addEventListener("click", (event) => {
      if (original) return;
      event.stopImmediatePropagation();
      const button = event.target.closest("[data-nav-screen]");
      if (button && !event.detail && !adapter.blocked()) {
        adapter.manualInput?.();
        pendingTab = null;
        openTab(button.dataset.navScreen);
      }
    }, true);
    restore.addEventListener("click", () => {
      motion.restoreScroll();
      requestFrame();
    });
    const bodyObserver = new MutationObserver(sync);
    bodyObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("scroll", () => {
      if (!original && !playback) queueFrame();
    }, { passive: true });
    window.addEventListener("touchstart", followTouchScroll, { passive: true });
    window.addEventListener("touchmove", followTouchScroll, { passive: true });
    window.addEventListener("resize", () => {
      if (original) return;
      const viewportWidth = measureViewport();
      if (viewportWidth !== lastContentWidth) {
        measure(viewportWidth);
        updateOptics();
        draw();
      }
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = frameTime = 0;
        tabBackdrop = null;
        cancelNavigation();
      } else requestFrame();
    });
    reduce.addEventListener("change", () => {
      motion.reduced = reduce.matches;
    });
    function setPlayback(enabled) {
      playback = enabled;
      cancelAnimationFrame(frame);
      frame = 0;
      frameTime = 0;
      if (!enabled) sync();
    }
    return {
      apply,
      sync,
      draw,
      motion,
      setPlayback,
      activeTab,
      tabs: buttons.map((button) => button.dataset.navScreen),
      moveReplay: (position, up = 0) => motion.move(position, position < 0 ? position * metrics[0].width : Math.max(0, position - 3) * metrics[3].width, up),
      pressBookmark: selectionControls.press,
      releaseBookmark: selectionControls.release,
      diagnostics(inspect = false) {
        if (inspect) optics.inspect();
        const details = optics.diagnostics();
        return { ...details, backend: original ? "original" : details.backend, framed: Boolean(adapter.framed) };
      },
      testGrid: optics.testGrid,
      backend: currentBackend
    };
  }

  // worddeck-bottom-bar.mjs
  var settings = {
    "layout": "capsule",
    "splitTab": "detailSettings",
    "height": 68,
    "margin": 11,
    "bottom": 12,
    "radius": 34,
    "pill": true,
    "padding": 7,
    "icon": 22,
    "label": 11,
    "labelGap": 4,
    "tabGap": 3,
    "distribution": "equal",
    "labels": "always",
    "activeColor": "#1760bd",
    "idleColor": "#344c67",
    "glassTransparency": 100,
    "glassRefraction": 62,
    "glassBevel": 18,
    "glassThickness": 0,
    "glassBlur": 2.5,
    "glassSaturation": 200,
    "glassGloss": 100,
    "glossWidth": 0,
    "reflection": 10,
    "lightAngle": 145,
    "dispersion": 0,
    "glassBrightness": 110,
    "glassTint": "#e6f2ff",
    "shadow": 0,
    "shadowSpread": 40,
    "adapt": true,
    "backend": "auto",
    "lensWidth": 100,
    "lensHeight": 100,
    "lensRadius": 30,
    "lensTransparency": 70,
    "lensRefraction": 80,
    "lensThickness": 70,
    "lensBlur": 40,
    "lensGloss": 82,
    "lensTint": "#c3e0fc",
    "emphasis": "both",
    "lensOverhang": false,
    "lensSides": true,
    "lensOverhangX": 22,
    "lensOverhangY": 14,
    "lensDragWidth": 125,
    "lensDragHeight": 112,
    "lensOutsideTransparency": 74,
    "lensOutsideGloss": 84,
    "lensOutsideRefraction": 58,
    "switchTime": 242,
    "pressTime": 105,
    "pressScale": 125,
    "holdScale": 125,
    "holdTime": 340,
    "follow": 70,
    "stretch": 0,
    "pressGloss": 58,
    "iconScale": 115,
    "elasticity": 80,
    "damping": 70,
    "releaseTime": 370,
    "motion": "spring",
    "drag": true,
    "hold": true,
    "selectionWidth": 100,
    "selectionHeight": 68,
    "selectionRadius": 50,
    "selectionLayout": "countCenter",
    "transition": "morph",
    "selectionTime": 310,
    "selectionElasticity": 33,
    "oldFade": 46,
    "newFade": 34,
    "countMotion": "roll",
    "countTime": 220,
    "returnMode": "reverse",
    "returnTime": 240,
    "returnTransition": "fade",
    "scrollMode": "fixed",
    "shrinkShape": "pill",
    "shrinkSize": 52,
    "hideDistance": 55,
    "showDistance": 18,
    "hideTime": 260,
    "showTime": 300,
    "autoRestore": false,
    "restoreDelay": 900,
    "selectionScroll": "fixed",
    "bookmarkCustom": true,
    "bookmarkSeparateAdd": true,
    "bookmarkSeparateRemove": true,
    "bookmarkGap": 0,
    "bookmark-shared-content": "text",
    "bookmark-shared-icon": "bookmark",
    "bookmark-shared-iconSize": 22,
    "bookmark-shared-textSize": 13,
    "bookmark-shared-weight": 700,
    "bookmark-shared-gap": 5,
    "bookmark-shared-width": 108,
    "bookmark-shared-height": 44,
    "bookmark-shared-radius": 16,
    "bookmark-shared-padding": 5,
    "bookmark-shared-align": "center",
    "bookmark-shared-iconColor": "#175f9f",
    "bookmark-shared-textColor": "#183957",
    "bookmark-shared-background": "solid",
    "bookmark-shared-backgroundColor": "#e6f2ff",
    "bookmark-shared-transparency": 24,
    "bookmark-shared-press": "shrink",
    "bookmark-shared-pressScale": 92,
    "bookmark-shared-pressTime": 90,
    "bookmark-shared-releaseTime": 300,
    "bookmark-shared-elasticity": 50,
    "bookmark-shared-pressGloss": 45,
    "bookmark-shared-disabledOpacity": 48,
    "bookmark-shared-disabledColor": "#526777",
    "bookmark-add-content": "text",
    "bookmark-add-icon": "simple",
    "bookmark-add-iconSize": 22,
    "bookmark-add-textSize": 13,
    "bookmark-add-weight": 700,
    "bookmark-add-gap": 5,
    "bookmark-add-width": 108,
    "bookmark-add-height": 44,
    "bookmark-add-radius": 50,
    "bookmark-add-padding": 5,
    "bookmark-add-align": "center",
    "bookmark-add-iconColor": "#175f9f",
    "bookmark-add-textColor": "#183957",
    "bookmark-add-background": "solid",
    "bookmark-add-backgroundColor": "#e6f2ff",
    "bookmark-add-transparency": 0,
    "bookmark-add-press": "shrink",
    "bookmark-add-pressScale": 92,
    "bookmark-add-pressTime": 90,
    "bookmark-add-releaseTime": 300,
    "bookmark-add-elasticity": 50,
    "bookmark-add-pressGloss": 45,
    "bookmark-add-disabledOpacity": 48,
    "bookmark-add-disabledColor": "#526777",
    "bookmark-remove-content": "text",
    "bookmark-remove-icon": "simple",
    "bookmark-remove-iconSize": 22,
    "bookmark-remove-textSize": 13,
    "bookmark-remove-weight": 700,
    "bookmark-remove-gap": 5,
    "bookmark-remove-width": 108,
    "bookmark-remove-height": 44,
    "bookmark-remove-radius": 50,
    "bookmark-remove-padding": 5,
    "bookmark-remove-align": "center",
    "bookmark-remove-iconColor": "#175f9f",
    "bookmark-remove-textColor": "#183957",
    "bookmark-remove-background": "solid",
    "bookmark-remove-backgroundColor": "#e6f2ff",
    "bookmark-remove-transparency": 0,
    "bookmark-remove-press": "shrink",
    "bookmark-remove-pressScale": 92,
    "bookmark-remove-pressTime": 90,
    "bookmark-remove-releaseTime": 300,
    "bookmark-remove-elasticity": 50,
    "bookmark-remove-pressGloss": 45,
    "bookmark-remove-disabledOpacity": 48,
    "bookmark-remove-disabledColor": "#526777",
    "countCustom": false,
    "countSize": 13,
    "countWeight": 700,
    "countColor": "#183957",
    "countGap": 3,
    "countDirection": "row",
    "edgeElastic": true,
    "edgePattern": "both",
    "edgeExtension": 20,
    "edgeSquash": 16,
    "edgeResistance": 70,
    "edgeForce": 78,
    "edgeStart": 0,
    "edgeShift": 12,
    "edgeAnchor": "opposite",
    "edgeIcons": "partial",
    "edgeIconStretch": false,
    "edgeReturnTime": 430,
    "edgeElasticity": 62,
    "edgeDamping": 62,
    "verticalThickness": false,
    "verticalShrink": 24,
    "verticalGrow": 119,
    "verticalSpeed": 52,
    "verticalAcceleration": 46,
    "verticalEdge": 52,
    "verticalPull": 72,
    "verticalAnchor": "center",
    "verticalShapeTime": 95,
    "verticalShapeReturn": 360,
    "verticalShapeElasticity": 58,
    "verticalShapeDamping": 60,
    "verticalBar": true,
    "verticalLens": false,
    "verticalBarFollow": 72,
    "verticalLensFollow": 88,
    "verticalUp": 29,
    "verticalDown": 24,
    "verticalUpResistance": 41,
    "verticalDownResistance": 56,
    "verticalStart": 5,
    "verticalLag": 58,
    "verticalDiagonal": true,
    "verticalContent": "partial",
    "verticalContentStretch": false,
    "verticalBarReturn": 460,
    "verticalBarElasticity": 55,
    "verticalBarDamping": 60,
    "verticalLensReturn": 340,
    "verticalLensElasticity": 69,
    "verticalLensDamping": 58,
    "verticalForm": true,
    "formUpNarrow": 5.8,
    "formUpTall": 12,
    "formDownWide": 5.6,
    "formDownShort": 2,
    "formBarShift": 11,
    "formAreaLink": 22,
    "formMaximum": 14,
    "formReverse": false,
    "formRebound": 22,
    "formLensWidth": 15,
    "formLensHeight": 16,
    "formLensLink": 24,
    "formLensResistance": 34,
    "formContentSpacing": 88,
    "formIconPosition": 84,
    "formLabelPosition": 76,
    "formIconScale": 58,
    "formLabelScale": 21,
    "theme": "light"
  };
  function mount(adapter) {
    if (!window.PointerEvent || !window.ResizeObserver || !window.matchMedia?.("(prefers-reduced-motion: reduce)").addEventListener) return null;
    const renderer = createBottomBar({ ...adapter, testGrid: false, livePageBackdrop: true, brightnessOffset: productionGlassBrightnessOffset });
    renderer.apply(settings);
    return renderer.sync;
  }
  return __toCommonJS(worddeck_bottom_bar_exports);
})();
