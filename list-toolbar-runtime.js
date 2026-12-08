// WordDeck list toolbar · worddeck-list-toolbar-1.0.0 · ui-lab/list-toolbar.final.json · SHA-256 631b187311eb70c653e56203177469fb46081c25efbf8ab883ad935f21aef728 · fnv1a32-6fe86e90
var WordDeckListToolbar = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: !0 });
  }, __copyProps = (to, from, except, desc) => {
    if (from && typeof from == "object" || typeof from == "function")
      for (let key of __getOwnPropNames(from))
        !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: !0 }), mod);

  // worddeck-list-toolbar.mjs
  var worddeck_list_toolbar_exports = {};
  __export(worddeck_list_toolbar_exports, {
    mount: () => mount
  });

  // ui-lab/bottom-bar/renderer/backdrop.mjs
  var transparent = (color2) => !color2 || color2 === "transparent" || /^rgba\(/.test(color2) && /,\s*0(?:\.0+)?\s*\)$/.test(color2) || /\/\s*0(?:\.0+)?%?\s*\)$/.test(color2), intersects = (a, b) => a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom;
  function splitLayers(value) {
    let layers = [], depth = 0, start = 0;
    for (let i = 0; i < value.length; i++)
      value[i] === "(" && depth++, value[i] === ")" && depth--, !depth && value[i] === "," && (layers.push(value.slice(start, i).trim()), start = i + 1);
    return layers.push(value.slice(start).trim()), layers;
  }
  function stops(gradient, colors, length) {
    var _a, _b;
    let stops2 = colors.map((value) => {
      let match = value.match(/\s+(-?[\d.]+)(%|px)$/);
      return { color: match ? value.slice(0, match.index) : value, at: match ? +match[1] / (match[2] === "%" ? 100 : length) : null };
    });
    if (stops2.length) {
      (_a = stops2[0]).at ?? (_a.at = 0), (_b = stops2.at(-1)).at ?? (_b.at = 1);
      for (let index = 0; index < stops2.length; ) {
        let from = index++;
        for (; stops2[index]?.at === null; ) index++;
        for (let offset = from + 1; offset < index; offset++) stops2[offset].at = stops2[from].at + (stops2[index].at - stops2[from].at) * (offset - from) / (index - from);
      }
      for (let { color: color2, at } of stops2) gradient.addColorStop(Math.max(0, Math.min(1, at)), color2);
    }
  }
  function paintBackground(context, style, rect, stats) {
    let { left, top, width, height } = rect, centerX = left + width / 2, centerY = top + height / 2;
    transparent(style.backgroundColor) || (context.fillStyle = style.backgroundColor, context.fillRect(left, top, width, height), stats.boxes++);
    for (let layer of splitLayers(style.backgroundImage).reverse()) {
      if (layer === "none") continue;
      let parsed = layer.match(/^(linear|radial)-gradient\((.+)\)$/s);
      if (!parsed) {
        stats.skipped++;
        continue;
      }
      let parts = splitLayers(parsed[2]), gradient, length;
      if (parsed[1] === "linear") {
        let directions = { "to top": 0, "to right": 90, "to bottom": 180, "to left": 270 }, descriptor = parts[0], angle = descriptor.endsWith("deg") ? Number(descriptor.slice(0, -3)) : directions[descriptor];
        Number.isFinite(angle) && parts.shift();
        let radians = (angle ?? 180) * Math.PI / 180, x = Math.sin(radians), y = -Math.cos(radians);
        length = Math.abs(x) * width + Math.abs(y) * height, gradient = context.createLinearGradient(centerX - x * length / 2, centerY - y * length / 2, centerX + x * length / 2, centerY + y * length / 2);
      } else {
        let descriptor = parts[0], position = descriptor.match(/at\s+([\d.]+)%\s+([\d.]+)%/), x = position ? left + width * +position[1] / 100 : centerX, y = position ? top + height * +position[2] / 100 : centerY;
        /^(at |circle|ellipse|farthest|closest|[\d.]+(?:px|%))/.test(descriptor) && parts.shift(), length = Math.hypot(Math.max(x - left, left + width - x), Math.max(y - top, top + height - y)), gradient = context.createRadialGradient(x, y, 0, x, y, length);
      }
      try {
        stops(gradient, parts, Math.max(1, length)), context.fillStyle = gradient, context.fillRect(left, top, width, height), stats.boxes++;
      } catch {
        stats.skipped++;
      }
    }
  }
  function clipBox(context, rect, style) {
    let radius2 = [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomRightRadius, style.borderBottomLeftRadius].map((value) => Math.min(rect.width / 2, rect.height / 2, parseFloat(value) * (value.endsWith("%") ? rect.height / 100 : 1) || 0));
    context.beginPath(), context.roundRect(rect.left, rect.top, rect.width, rect.height, radius2), context.clip();
  }
  function paintBorder(context, style, rect) {
    let { left, top, right, bottom, width, height } = rect, sides = [
      ["Top", left, top, width, 0],
      ["Right", right, top, 0, height],
      ["Bottom", left, bottom, width, 0],
      ["Left", left, top, 0, height]
    ];
    for (let [side, x, y, w, h] of sides) {
      let size = parseFloat(style[`border${side}Width`]), color2 = style[`border${side}Color`];
      size > 0 && !transparent(color2) && (context.fillStyle = color2, context.fillRect(side === "Right" ? x - size : x, side === "Bottom" ? y - size : y, w || size, h || size));
    }
  }
  function paintText(context, range, text, style, band, stats) {
    let value = text.data;
    if (!value.trim()) return;
    range.selectNodeContents(text);
    let lines = Array.from(range.getClientRects());
    if (!lines.some((line) => intersects(line, band))) return;
    context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`, context.fillStyle = style.color, context.textBaseline = "middle", context.textAlign = "left", "letterSpacing" in context && (context.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing);
    let draw = (content, rect) => {
      rect.width > 0 && content.trim() && intersects(rect, band) && (context.fillText(content.replace(/\s+/g, " "), rect.left, (rect.top + rect.bottom) / 2, rect.width), stats.text++);
    };
    if (lines.length === 1) {
      draw(value.trimStart(), lines[0]);
      return;
    }
    let lineStart = 0, previous;
    for (let offset = 0; offset < value.length; offset++) {
      range.setStart(text, offset), range.setEnd(text, offset + 1);
      let glyph = range.getBoundingClientRect();
      glyph.width && (previous && Math.abs(glyph.top - previous.top) > 1 && (range.setStart(text, lineStart), range.setEnd(text, offset), draw(value.slice(lineStart, offset).trim(), range.getBoundingClientRect()), lineStart = offset), previous = glyph);
    }
    range.setStart(text, lineStart), range.setEnd(text, value.length), draw(value.slice(lineStart).trim(), range.getBoundingClientRect());
  }
  function paintIcon(context, svg, rect) {
    let view = svg.viewBox.baseVal;
    if (!(!view.width || !view.height)) {
      context.save(), context.translate(rect.left, rect.top), context.scale(rect.width / view.width, rect.height / view.height), context.translate(-view.x, -view.y);
      for (let element of svg.querySelectorAll("path, line, rect, circle, polyline, polygon")) {
        let style = getComputedStyle(element), n = (name) => Number(element.getAttribute(name)) || 0, path;
        element.localName === "path" ? path = new Path2D(element.getAttribute("d") || "") : (path = new Path2D(), element.localName === "circle" && path.arc(n("cx"), n("cy"), n("r"), 0, Math.PI * 2), element.localName === "rect" && path.roundRect(n("x"), n("y"), n("width"), n("height"), n("rx")), element.localName === "line" && (path.moveTo(n("x1"), n("y1")), path.lineTo(n("x2"), n("y2"))), (element.localName === "polyline" || element.localName === "polygon") && (Array.from(element.points).forEach(({ x, y }, index) => index ? path.lineTo(x, y) : path.moveTo(x, y)), element.localName === "polygon" && path.closePath())), style.fill !== "none" && !style.fill.startsWith("url(") && (context.fillStyle = style.fill, context.fill(path)), style.stroke !== "none" && !style.stroke.startsWith("url(") && (context.strokeStyle = style.stroke, context.lineWidth = parseFloat(style.strokeWidth), context.lineCap = style.strokeLinecap, context.lineJoin = style.strokeLinejoin, context.stroke(path));
      }
      context.restore();
    }
  }
  function paintElement(context, range, element, band, stats, enteringScreen) {
    if (element.hidden || element.matches("[data-lab-backdrop-exclude], .lab-glass-dock, dialog, template, script, .screen:not(.is-active)")) return;
    let rect = element.getBoundingClientRect();
    if (!intersects(rect, band) && rect.width && rect.height) return;
    let style = getComputedStyle(element), opacity = element === enteringScreen ? 1 : Number(style.opacity);
    if (!(style.display === "none" || style.visibility === "hidden" || opacity === 0)) {
      if (context.save(), context.globalAlpha *= opacity, rect.width && rect.height && (context.save(), clipBox(context, rect, style), paintBackground(context, style, rect, stats), paintBorder(context, style, rect), context.restore()), element.localName === "svg") paintIcon(context, element, rect);
      else if (element.localName === "img" && element.complete && element.naturalWidth) {
        let url = new URL(element.currentSrc || element.src, location.href);
        url.origin === location.origin && /^https?:$/.test(url.protocol) ? context.drawImage(element, rect.left, rect.top, rect.width, rect.height) : stats.skipped++;
      } else {
        /(hidden|clip|auto|scroll)/.test(`${style.overflowX} ${style.overflowY}`) && rect.width && rect.height && clipBox(context, rect, style);
        for (let child of element.childNodes)
          child.nodeType === 1 ? paintElement(context, range, child, band, stats, enteringScreen) : child.nodeType === 3 && paintText(context, range, child, style, band, stats);
      }
      context.restore();
    }
  }
  function paintBackdrop(canvas, source, grid, band, scale, enteringScreen) {
    let context = canvas.getContext("2d", { alpha: !1, willReadFrequently: !0 });
    if (!context || !source?.isConnected) throw new Error("WordDeck\u306E\u80CC\u666F\u8981\u7D20\u307E\u305F\u306FCanvas 2D\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093\u3002");
    let width = Math.max(1, Math.ceil(band.width * scale)), height = Math.max(1, Math.ceil(band.height * scale));
    canvas.width !== width && (canvas.width = width), canvas.height !== height && (canvas.height = height), context.setTransform(width / band.width, 0, 0, height / band.height, -band.left * width / band.width, -band.top * height / band.height), context.fillStyle = "white", context.fillRect(band.left, band.top, band.width, band.height);
    let stats = { boxes: 0, text: 0, skipped: 0 }, range = document.createRange();
    if (paintBackground(context, getComputedStyle(document.body), document.body.getBoundingClientRect(), stats), paintElement(context, range, source, band, stats, enteringScreen), grid && !grid.hidden && paintElement(context, range, grid, band, stats), !stats.boxes && !stats.text) throw new Error("\u80CC\u666F\u306E\u63CF\u753B\u5185\u5BB9\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093\u3002");
    return stats;
  }
  function createBackdropGrid() {
    let grid = document.createElement("div");
    grid.className = "lab-refraction-grid", grid.setAttribute("aria-hidden", "true"), grid.hidden = !0;
    let field = document.createElement("div"), label2 = document.createElement("b");
    label2.textContent = "\u691C\u8A3C\u7528 \xB7 \u76EE\u76DB\u308A / WordDeck / 12345", grid.append(field, label2);
    for (let index = 0; index < 29; index++) {
      let vertical = document.createElement("i");
      vertical.style.left = `${index * 3.57}%`;
      let horizontal = document.createElement("i");
      horizontal.className = "lab-grid-horizontal", horizontal.style.top = `${index * 13}px`, field.append(vertical, horizontal);
    }
    document.body.append(grid);
    function sync() {
      grid.hidden || (field.style.translate = `0 ${-window.scrollY % 26}px`);
    }
    return window.addEventListener("scroll", sync, { passive: !0 }), { element: grid, set(enabled) {
      grid.hidden = !enabled, sync();
    } };
  }

  // ui-lab/bottom-bar/renderer/background-blur.mjs
  function blurAxis(source, scratch, target, lines, length, lineStep, pixelStep, sigma) {
    let variance = sigma * sigma, weight = variance / (variance + 1 + Math.sqrt(2 * variance + 1));
    for (let line = 0; line < lines; line++) {
      let start = line * lineStep, end = start + (length - 1) * pixelStep, edgeRed = source[end], edgeGreen = source[end + 1], edgeBlue = source[end + 2], red = source[start], green = source[start + 1], blue = source[start + 2];
      for (let at = start; at <= end; at += pixelStep) {
        let inputRed = source[at], inputGreen = source[at + 1], inputBlue = source[at + 2];
        scratch[at] = red = inputRed + (red - inputRed) * weight, scratch[at + 1] = green = inputGreen + (green - inputGreen) * weight, scratch[at + 2] = blue = inputBlue + (blue - inputBlue) * weight;
      }
      target[end] = red = edgeRed + (red - edgeRed) / (1 + weight), target[end + 1] = green = edgeGreen + (green - edgeGreen) / (1 + weight), target[end + 2] = blue = edgeBlue + (blue - edgeBlue) / (1 + weight);
      for (let at = end - pixelStep; at >= start; at -= pixelStep) {
        let inputRed = scratch[at], inputGreen = scratch[at + 1], inputBlue = scratch[at + 2];
        target[at] = red = inputRed + (red - inputRed) * weight, target[at + 1] = green = inputGreen + (green - inputGreen) * weight, target[at + 2] = blue = inputBlue + (blue - inputBlue) * weight;
      }
    }
  }
  function softenBackground(source, target, scratch, sigmaX, sigmaY) {
    let { width, height, data } = source, stride = width * 4;
    blurAxis(data, scratch, scratch, height, width, stride, 4, sigmaX), target.data.fill(255), blurAxis(scratch, scratch, target.data, width, height, 4, stride, sigmaY);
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
    let weights = [1], positions = [], total = 1;
    for (let distance = 1; distance <= 6; distance += 2) {
      let near = Math.exp(-0.5 * (distance / sigma) ** 2), far = Math.exp(-0.5 * ((distance + 1) / sigma) ** 2), weight = near + far;
      positions.push(distance + (weight ? far / weight : 0)), weights.push(weight), total += 2 * weight;
    }
    return { weights: weights.map((weight) => weight / total), positions };
  }
  function createGpuBlur(gl, program, bindQuad, bindTexture) {
    let uniforms = Object.fromEntries(["background", "pixelStep", "weights", "positions", "reduce"].map((name) => [name, gl.getUniformLocation(program, name)])), corner = gl.getAttribLocation(program, "corner"), levels = [], results = /* @__PURE__ */ new Map(), scratch;
    function target() {
      return { texture: gl.createTexture(), framebuffer: gl.createFramebuffer(), revision: -1 };
    }
    function paint(source, surface, width, height, stepX, stepY, kernel) {
      if (gl.bindFramebuffer(gl.FRAMEBUFFER, surface.framebuffer), surface.width !== width || surface.height !== height) {
        if (bindTexture(0, surface.texture), gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null), gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, surface.texture, 0), gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error("\u307C\u304B\u3057\u7528\u30C6\u30AF\u30B9\u30C1\u30E3\u3092\u63CF\u753B\u3067\u304D\u307E\u305B\u3093\u3002");
        Object.assign(surface, { width, height });
      }
      gl.viewport(0, 0, width, height), bindQuad(program, corner), gl.activeTexture(gl.TEXTURE0), gl.bindTexture(gl.TEXTURE_2D, source.texture), gl.uniform1i(uniforms.background, 0), gl.uniform1i(uniforms.reduce, +!kernel), gl.uniform2f(uniforms.pixelStep, stepX, stepY), kernel && (gl.uniform4fv(uniforms.weights, kernel.weights), gl.uniform3fv(uniforms.positions, kernel.positions)), gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    return function(raw, blur, band) {
      var _a;
      let result = results.get(blur);
      if (results.delete(blur), !result && results.size >= 4) {
        let oldest = results.keys().next().value;
        result = results.get(oldest), results.delete(oldest), result.revision = -1;
      }
      if (result ?? (result = target()), results.set(blur, result), result.revision === raw.revision) return result.texture;
      let source = raw, level = 0, sigmaX = blur * 0.8 / band.width, sigmaY = blur * 0.8 / band.height;
      for (; Math.max(source.width * sigmaX, source.height * sigmaY) > 2.6 && (source.width > 1 || source.height > 1); ) {
        let next = levels[_a = level++] ?? (levels[_a] = target());
        next.revision !== raw.revision && (paint(source, next, Math.ceil(source.width / 2), Math.ceil(source.height / 2), 0.5 / source.width, 0.5 / source.height), next.revision = raw.revision), source = next;
      }
      let { width, height } = source;
      return scratch ?? (scratch = target()), paint(source, scratch, width, height, 1 / width, 0, gaussianPairs(width * sigmaX)), paint(scratch, result, width, height, 0, 1 / height, gaussianPairs(height * sigmaY)), result.revision = raw.revision, result.texture;
    };
  }

  // ui-lab/bottom-bar/renderer/sampled.mjs
  var neutral = 128 / 255, noBend = { width: 1, height: 1, data: new Uint8Array([128, 128, 128, 255]) }, colorWeights = [0.213, 0.715, 0.072], backgroundLimit = 4, contextOptions = { alpha: !1, antialias: !1, depth: !1, stencil: !1, preserveDrawingBuffer: !0 }, vertexCode = `
  ATTRIBUTE vec2 corner;
  VARYING vec2 uv;
  void main() { gl_Position = vec4(corner, 0.0, 1.0); uv = vec2(.5 + .5 * corner.x, .5 - .5 * corner.y); }
`, fragmentCode = `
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
    let modern = version === "webgl2", preamble = modern ? `#version 300 es
` : "", vertex = vertexCode.replace("ATTRIBUTE", modern ? "in" : "attribute").replace("VARYING", modern ? "out" : "varying"), fragment = fragmentSource.replace("VARYING", modern ? "in" : "varying").replaceAll("SAMPLE", modern ? "texture" : "texture2D").replace("OUTPUT", modern ? "fragmentColor" : "gl_FragColor").replace("uniform sampler2D background;", `${modern ? `out vec4 fragmentColor;
` : ""}uniform sampler2D background;`), program = gl.createProgram();
    for (let [type, source, label2] of [[gl.VERTEX_SHADER, vertex, "\u9802\u70B9"], [gl.FRAGMENT_SHADER, fragment, "\u30D5\u30E9\u30B0\u30E1\u30F3\u30C8"]]) {
      let shader = gl.createShader(type);
      if (gl.shaderSource(shader, preamble + source), gl.compileShader(shader), !gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(`${label2}\u30B7\u30A7\u30FC\u30C0\u30FC: ${gl.getShaderInfoLog(shader)}`);
      gl.attachShader(program, shader), gl.deleteShader(shader);
    }
    if (status.compile = "\u9802\u70B9\u30FB\u30D5\u30E9\u30B0\u30E1\u30F3\u30C8\u6210\u529F", gl.linkProgram(program), !gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(`\u30B7\u30A7\u30FC\u30C0\u30FC\u30EA\u30F3\u30AF: ${gl.getProgramInfoLog(program)}`);
    return status.link = "\u6210\u529F", program;
  }
  function createGpu(canvas, gl, version, status) {
    let program = createProgram(gl, version, status), position = gl.getAttribLocation(program, "corner"), uniform = Object.fromEntries(["background", "displacement", "area", "bandSize", "bend", "appearance", "dispersion"].map((name) => [name, gl.getUniformLocation(program, name)])), buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer), gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    let background = { texture: gl.createTexture(), revision: -1 }, maps = /* @__PURE__ */ new Map();
    function texture(unit, resource) {
      gl.activeTexture(gl.TEXTURE0 + unit), gl.bindTexture(gl.TEXTURE_2D, resource), gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR), gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR), gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE), gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }
    function bindQuad(shader, corner) {
      gl.useProgram(shader), gl.bindBuffer(gl.ARRAY_BUFFER, buffer), gl.enableVertexAttribArray(corner), gl.vertexAttribPointer(corner, 2, gl.FLOAT, !1, 0, 0);
    }
    texture(0, background.texture);
    let blurTexture, maxSize = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));
    if (!maxSize) throw new Error("WebGL\u306E\u30C6\u30AF\u30B9\u30C1\u30E3\u4E0A\u9650\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093\u3002");
    let check = (label2) => {
      if (gl.isContextLost()) throw new Error("WebGL\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u304C\u5931\u308F\u308C\u307E\u3057\u305F\u3002");
      let error = gl.getError();
      if (error !== gl.NO_ERROR) throw new Error(`${label2} (WebGL ${error})`);
    };
    function upload(source, revision = 0) {
      background.revision !== revision && (gl.activeTexture(gl.TEXTURE0), gl.bindTexture(gl.TEXTURE_2D, background.texture), background.width === source.width && background.height === source.height ? gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, source) : gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source), check("\u80CC\u666F\u30C6\u30AF\u30B9\u30C1\u30E3\u306E\u8EE2\u9001\u306B\u5931\u6557\u3057\u307E\u3057\u305F"), Object.assign(background, { revision, width: source.width, height: source.height }));
    }
    function draw(w, h, area, band, lens, material2, verify = !1, direct = !1) {
      canvas.width < w && (canvas.width = Math.min(maxSize, Math.ceil(w / 32) * 32)), canvas.height < h && (canvas.height = Math.min(maxSize, Math.ceil(h / 16) * 16));
      let image = background.texture;
      material2.blur > 0 && (blurTexture ?? (blurTexture = createGpuBlur(gl, createProgram(gl, version, status, blurFragmentCode), bindQuad, texture)), image = blurTexture(background, material2.blur, band), gl.bindFramebuffer(gl.FRAMEBUFFER, null));
      let drawWidth = direct ? canvas.width : w, drawHeight = direct ? canvas.height : h, viewportY = canvas.height - drawHeight;
      gl.viewport(0, viewportY, drawWidth, drawHeight), bindQuad(program, position), gl.activeTexture(gl.TEXTURE0), gl.bindTexture(gl.TEXTURE_2D, image), gl.uniform1i(uniform.background, 0), gl.uniform1i(uniform.displacement, 1);
      let { map = noBend, scale = 0 } = lens;
      if (maps.has(map))
        gl.activeTexture(gl.TEXTURE1), gl.bindTexture(gl.TEXTURE_2D, maps.get(map));
      else {
        if (maps.size >= 24) {
          let oldest = maps.keys().next().value;
          gl.deleteTexture(maps.get(oldest)), maps.delete(oldest);
        }
        let resource = gl.createTexture();
        texture(1, resource), gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, map.width, map.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, map.data), maps.set(map, resource);
      }
      if (gl.uniform4f(uniform.area, area.x, area.y, area.width, area.height), gl.uniform2f(uniform.bandSize, band.width, band.height), gl.uniform2f(uniform.bend, scale * area.width, scale * area.height), gl.uniform2f(uniform.appearance, material2.saturation / 100, material2.brightness / 100), gl.uniform1f(uniform.dispersion, material2.dispersion * 32e-4), gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4), !verify) {
        if (gl.isContextLost()) throw new Error("WebGL\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u304C\u5931\u308F\u308C\u307E\u3057\u305F\u3002");
        return null;
      }
      check("WebGL\u30D5\u30EC\u30FC\u30E0\u3092\u63CF\u753B\u3067\u304D\u307E\u305B\u3093");
      let pixel = new Uint8Array(4);
      if (gl.readPixels(Math.floor(drawWidth / 2), viewportY + drawHeight - 1 - Math.floor(drawHeight / 2), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel), check("WebGL\u30D5\u30EC\u30FC\u30E0\u3092\u8AAD\u307F\u51FA\u305B\u307E\u305B\u3093"), pixel[3] !== 255) throw new Error("\u63CF\u753B\u7D50\u679C\u306B\u6709\u52B9\u306A\u753B\u7D20\u304C\u3042\u308A\u307E\u305B\u3093\u3002");
      return pixel;
    }
    return { canvas, draw, upload, maxSize };
  }
  function checkGpuOutput(gpu) {
    let probe = document.createElement("canvas");
    probe.width = 16, probe.height = 4;
    let brush = probe.getContext("2d");
    brush.fillStyle = "#1428dd", brush.fillRect(0, 0, 16, 4), brush.fillStyle = "#e8a014", brush.fillRect(7, 0, 2, 4), gpu.upload(probe);
    let area = { x: 0, y: 0, width: 16, height: 4 }, material2 = { blur: 0, brightness: 100, saturation: 100, dispersion: 0 }, base = gpu.draw(16, 4, area, area, { map: noBend, scale: 0 }, material2, !0), warped = gpu.draw(16, 4, area, area, { map: { width: 1, height: 1, data: new Uint8Array([245, 128, 128, 255]) }, scale: 0.8 }, material2, !0), blurred = gpu.draw(16, 4, area, area, { map: noBend, scale: 0 }, { ...material2, blur: 1.5 }, !0);
    if (base[0] < 170 || warped[0] > 100 || warped[2] < 150) throw new Error("\u30B7\u30A7\u30FC\u30C0\u30FC\u306E\u5C48\u6298\u30C6\u30B9\u30C8\u3067\u671F\u5F85\u3059\u308B\u753B\u7D20\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093\u3002");
    if (blurred[0] >= base[0] - 10 || blurred[0] <= warped[0] + 30) throw new Error("\u30B7\u30A7\u30FC\u30C0\u30FC\u306E\u307C\u304B\u3057\u30C6\u30B9\u30C8\u3067\u671F\u5F85\u3059\u308B\u753B\u7D20\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093\u3002");
  }
  function boundedScale(width, height, dpr, limit, cpu = !1) {
    return Math.min(dpr || 1, cpu ? 1 : 1.5, limit / Math.max(width, height), Math.sqrt(48e4 / (width * height)));
  }
  function paddedCaptureBand(view, documentHeight, direction, available, padding = 128) {
    let overscan = Math.max(0, Math.min(padding, available - (view.bottom - view.top))), before = direction > 0 ? 0.2 : direction < 0 ? 0.8 : 0.5, start = Math.min(Math.max(0, view.top), Math.floor(overscan * before)), end = Math.min(Math.max(0, documentHeight - view.bottom), overscan - start);
    return { top: view.top - start, bottom: view.bottom + end };
  }
  function coversSample(cached, view, reuse) {
    return cached?.reuse === reuse && cached.width === view.width && cached.scrollX === view.scrollX && cached.dpr === view.dpr && cached.useGpu === view.useGpu && (reuse || cached.scrollY === view.scrollY) && cached.entry === view.entry && cached.entryPhase === view.entryPhase && cached.top <= view.top && cached.bottom >= view.bottom;
  }
  function sampleChannel(image, x, y, color2) {
    let { data, width, height } = image;
    x = Math.max(0, Math.min(width - 1, x)), y = Math.max(0, Math.min(height - 1, y));
    let left = Math.floor(x), top = Math.floor(y), right = Math.min(left + 1, width - 1), bottom = Math.min(top + 1, height - 1), topLeft = data[(top * width + left) * 4 + color2], topRight = data[(top * width + right) * 4 + color2], bottomLeft = data[(bottom * width + left) * 4 + color2], bottomRight = data[(bottom * width + right) * 4 + color2], upper = topLeft + (topRight - topLeft) * (x - left), lower = bottomLeft + (bottomRight - bottomLeft) * (x - left);
    return upper + (lower - upper) * (y - top);
  }
  function paintCpu(context, pixels, source, area, band, lens, material2) {
    let { width: w, height: h } = pixels, { map = noBend, scale = 0 } = lens, scaleX = source.width / band.width, scaleY = source.height / band.height, shiftX = scale * area.width * scaleX, shiftY = scale * area.height * scaleY, dispersion = material2.dispersion * 32e-4, saturation = material2.saturation / 100, brightness = material2.brightness / 100;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let u = (x + 0.5) / w, v = (y + 0.5) / h, sampleX = (area.x + area.width * u) * scaleX - 0.5, sampleY = (area.y + area.height * v) * scaleY - 0.5, mapX = u * map.width - 0.5, mapY = v * map.height - 0.5, dx = scale ? (sampleChannel(map, mapX, mapY, 0) / 255 - neutral) * shiftX : 0, dy = scale ? (sampleChannel(map, mapX, mapY, 1) / 255 - neutral) * shiftY : 0, red = sampleChannel(source, sampleX + dx * (1 + dispersion), sampleY + dy * (1 + dispersion), 0), green = sampleChannel(source, sampleX + dx, sampleY + dy, 1), blue = sampleChannel(source, sampleX + dx * (1 - dispersion), sampleY + dy * (1 - dispersion), 2), light = red * colorWeights[0] + green * colorWeights[1] + blue * colorWeights[2], at = (y * w + x) * 4;
      pixels.data[at] = (light + (red - light) * saturation) * brightness, pixels.data[at + 1] = (light + (green - light) * saturation) * brightness, pixels.data[at + 2] = (light + (blue - light) * saturation) * brightness, pixels.data[at + 3] = 255;
    }
    context.putImageData(pixels, 0, 0);
  }
  function createSampledOptics(source, grid, invalidate) {
    let capture = document.createElement("canvas"), panes = /* @__PURE__ */ new Map(), softened = /* @__PURE__ */ new Map(), status = { webgl: "\u672A\u8ABF\u67FB", webgl2: "\u672A\u8ABF\u67FB", init: "\u672A\u4F7F\u7528", compile: "\u672A\u4F7F\u7528", link: "\u672A\u4F7F\u7528", probe: "\u672A\u5B9F\u65BD", errors: [] }, gpu, attempted = !1, lostCanvas, wanted, rendered = "pending", reason = "", gpuFailure = "", updated = 0, frames = 0, background = "\u672A\u53D6\u5F97", size = null, captureScale = null, dirty = !0, lastCapture, lastScan, rawPixels, scratch, lastScrollY, scrollDirection = 0, scrollReuses = 0, mayAnimate = !1, output = "\u672A\u51FA\u529B", bentSurfaces = 0, error = (message) => {
      status.errors.at(-1) !== message && status.errors.push(message), status.errors.length > 12 && status.errors.shift();
    };
    function markDirty() {
      dirty = !0, invalidate();
    }
    let excluded = (node2) => (node2.nodeType === 1 ? node2 : node2.parentElement)?.closest("[data-lab-backdrop-exclude]");
    function intersectsRows(element, top, bottom) {
      let rect = element?.getBoundingClientRect?.();
      return rect && rect.bottom > top && rect.top < bottom;
    }
    function animatingSample(top, bottom) {
      if (!mayAnimate) return !1;
      let running = source.getAnimations?.({ subtree: !0 }).filter((animation2) => animation2.playState === "running") || [];
      return mayAnimate = running.length > 0, running.some((animation2) => intersectsRows(animation2.effect?.target, top, bottom));
    }
    new MutationObserver((records) => {
      records.some((record) => record.attributeName === "data-lab-backdrop-exclude" || !excluded(record.target)) && markDirty();
    }).observe(source, { childList: !0, subtree: !0, characterData: !0, attributes: !0 }), new MutationObserver(markDirty).observe(document.body, { attributes: !0, attributeFilter: ["class", "data-lab-theme"] }), new ResizeObserver(markDirty).observe(source), source.addEventListener("load", markDirty, !0), source.addEventListener("scroll", (event) => {
      excluded(event.target) || markDirty();
    }, { capture: !0, passive: !0 });
    for (let name of ["transitionstart", "transitionend", "transitioncancel", "animationstart", "animationend", "animationcancel"])
      source.addEventListener(name, (event) => {
        if (excluded(event.target)) return;
        mayAnimate = !0;
        let scrollY2 = window.scrollY;
        (!lastCapture || intersectsRows(event.target, lastCapture.top - scrollY2, lastCapture.bottom - scrollY2)) && markDirty();
      });
    document.body.addEventListener("transitionend", (event) => {
      event.target === document.body && markDirty();
    }), window.addEventListener("resize", markDirty), window.visualViewport?.addEventListener("resize", markDirty), window.visualViewport?.addEventListener("scroll", invalidate, { passive: !0 }), document.fonts?.ready.then(markDirty);
    function initialize() {
      if (!(attempted || lostCanvas)) {
        attempted = !0;
        for (let version of ["webgl2", "webgl"]) {
          let canvas = document.createElement("canvas");
          canvas.className = "lab-refraction-pixels", canvas.setAttribute("aria-hidden", "true"), canvas.width = canvas.height = 1;
          try {
            let gl = canvas.getContext(version, contextOptions);
            if (status[version] = gl ? "\u5229\u7528\u53EF" : "\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093", !gl) continue;
            status.init = `${version}\u3092\u521D\u671F\u5316\u4E2D`, status.compile = "\u672A\u5B8C\u4E86", status.link = "\u672A\u5B8C\u4E86";
            let engine = createGpu(canvas, gl, version, status);
            checkGpuOutput(engine), status.probe = "\u30C6\u30AF\u30B9\u30C1\u30E3\u8EE2\u9001\u30FBGPU\u307C\u304B\u3057\u30FB\u30B7\u30A7\u30FC\u30C0\u30FC\u5909\u4F4D\u30FB\u753B\u7D20\u8AAD\u307F\u51FA\u3057\u6210\u529F", status.init = `${version}\u521D\u671F\u5316\u6210\u529F`, gpuFailure = "", gpu = engine, canvas.addEventListener("webglcontextlost", (event) => {
              event.preventDefault(), lostCanvas = canvas, gpu = null, status.init = "WebGL\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u6D88\u5931", gpuFailure = status.init, error(status.init), markDirty();
            }), canvas.addEventListener("webglcontextrestored", () => {
              lostCanvas = null, attempted = !1, markDirty();
            }, { once: !0 });
            return;
          } catch (failure) {
            status.init = `${version}\u521D\u671F\u5316\u307E\u305F\u306F\u753B\u7D20\u30C6\u30B9\u30C8\u306B\u5931\u6557`, gpuFailure = failure.message, error(gpuFailure);
          }
        }
        status.init === "\u672A\u4F7F\u7528" && (status.init = "WebGL\u306E\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093");
      }
    }
    function mode(preference) {
      return wanted !== preference && (rendered = "pending", output = "\u672A\u51FA\u529B", bentSurfaces = 0), wanted = preference, wanted === "webgl" && initialize(), wanted === "webgl" && gpu ? "webgl" : "canvas";
    }
    function register(element, material2, lens) {
      let pane = panes.get(element);
      if (!pane) {
        let canvas = document.createElement("canvas");
        canvas.className = "lab-refraction-pixels", canvas.setAttribute("aria-hidden", "true"), pane = { element, canvas, context: canvas.getContext("2d", { alpha: !1 }) }, panes.set(element, pane);
      }
      Object.assign(pane, { material: material2, lens });
    }
    function unregister(element) {
      let pane = panes.get(element);
      pane && (pane.output?.parentElement === element && pane.output.remove(), element.removeAttribute("data-lab-sampled"), panes.delete(element));
    }
    function hide(element, pane, fallback = !1) {
      if (element.removeAttribute("data-lab-sampled"), pane.output?.parentElement === element && pane.output.remove(), pane.output = null, fallback) {
        let m = pane.material, css = `blur(${m.blur}px) saturate(${m.saturation}%) brightness(${m.brightness}%)`;
        element.style.webkitBackdropFilter = css, element.style.backdropFilter = css;
      }
    }
    function showOutput(pane, canvas) {
      let { element } = pane;
      canvas.parentElement !== element && (pane.output?.parentElement === element && pane.output.remove(), element.prepend(canvas)), (pane.output !== canvas || !element.hasAttribute("data-lab-sampled")) && (pane.output = canvas, element.style.removeProperty("-webkit-backdrop-filter"), element.style.removeProperty("backdrop-filter"), element.setAttribute("data-lab-sampled", ""));
    }
    function paintPane({ pane, rect }, band, useGpu, direct = !1) {
      let area = { x: rect.left - band.left, y: rect.top - band.top, width: rect.width, height: rect.height }, resolution = useGpu ? captureScale : Math.min(captureScale, 1), w = Math.max(1, Math.round(rect.width * resolution)), h = Math.max(1, Math.round(rect.height * resolution));
      if (direct) {
        gpu.draw(w, h, area, band, pane.lens, pane.material, rendered !== "webgl", !0), showOutput(pane, gpu.canvas);
        return;
      }
      if (pane.canvas.width !== w && (pane.canvas.width = w), pane.canvas.height !== h && (pane.canvas.height = h), useGpu) {
        let readback = gpu.draw(w, h, area, band, pane.lens, pane.material, rendered !== "webgl");
        if (pane.context.drawImage(gpu.canvas, 0, 0, w, h, 0, 0, w, h), readback) {
          let outputPixel = pane.context.getImageData(Math.floor(w / 2), Math.floor(h / 2), 1, 1).data;
          if (readback.some((value, channel) => Math.abs(outputPixel[channel] - value) > 8)) throw new Error("WebGL\u304B\u3089\u8868\u793ACanvas\u3078\u306E\u753B\u7D20\u8EE2\u9001\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002");
        }
      } else
        (!pane.cpuPixels || pane.cpuPixels.width !== w || pane.cpuPixels.height !== h) && (pane.cpuPixels = pane.context.createImageData(w, h)), paintCpu(pane.context, pane.cpuPixels, backgroundPixels(band, pane.material.blur), area, band, pane.lens, pane.material);
      showOutput(pane, pane.canvas);
    }
    function backgroundPixels(band, blur) {
      let context = capture.getContext("2d");
      if (rawPixels || (rawPixels = context.getImageData(0, 0, capture.width, capture.height)), !blur) return rawPixels;
      let cached = softened.get(blur);
      if (!cached && softened.size >= backgroundLimit) {
        let oldest = softened.keys().next().value;
        cached = softened.get(oldest), softened.delete(oldest), cached.revision = -1;
      }
      if ((!cached || cached.pixels.width !== capture.width || cached.pixels.height !== capture.height) && (cached = { pixels: context.createImageData(capture.width, capture.height) }), softened.delete(blur), softened.set(blur, cached), cached.revision !== updated) {
        scratch?.length !== rawPixels.data.length && (scratch = new Float32Array(rawPixels.data.length));
        let softness = blur * 0.8;
        softenBackground(rawPixels, cached.pixels, scratch, softness * capture.width / band.width, softness * capture.height / band.height), cached.revision = updated;
      }
      return cached.pixels;
    }
    function render(entry) {
      if (!panes.size || document.hidden) return;
      let scrollX2 = window.scrollX, scrollY2 = window.scrollY, visible = [], top = innerHeight, bottom = 0;
      for (let [element, pane] of panes) {
        if (!element.isConnected) {
          unregister(element);
          continue;
        }
        if (element.checkVisibility?.({ opacityProperty: !0, visibilityProperty: !0 }) === !1) continue;
        let rect = element.getBoundingClientRect();
        if (rect.width < 2 || rect.height < 2 || +getComputedStyle(element).opacity == 0 || rect.bottom <= 0 || rect.top >= innerHeight) continue;
        let bleed = Math.ceil(pane.material.blur * 3 + Math.max(rect.width, rect.height) * pane.lens.scale * 0.64 + 4);
        top = Math.min(top, rect.top - bleed), bottom = Math.max(bottom, rect.bottom + bleed), visible.push({ pane, rect });
      }
      if (!visible.length) return;
      let width = document.documentElement.clientWidth;
      if (top = Math.max(0, Math.floor(top / 32) * 32), bottom = Math.min(innerHeight, Math.ceil(bottom / 32) * 32), bottom <= top || width <= 0) return;
      let useGpu = mode(wanted) === "webgl";
      reason = wanted === "webgl" && !useGpu ? gpuFailure || status.init : "";
      try {
        let delta = lastScrollY === void 0 ? 0 : scrollY2 - lastScrollY;
        delta && (scrollDirection = Math.sign(delta)), lastScrollY = scrollY2;
        let reuse = !entry && grid?.hidden !== !1 && !animatingSample(top, bottom) && (window.visualViewport?.scale ?? 1) === 1, view = {
          width,
          top: top + scrollY2,
          bottom: bottom + scrollY2,
          scrollX: scrollX2,
          scrollY: scrollY2,
          dpr: devicePixelRatio,
          useGpu,
          entry,
          entryPhase: entry?.phase
        };
        if (dirty && !entry || !coversSample(lastCapture, view, reuse)) {
          let limit = useGpu ? gpu.maxSize : 2048, scale = boundedScale(width, bottom - top, view.dpr, limit, !useGpu), available = Math.floor(Math.min(limit / scale, 48e4 / (width * scale * scale))), padding = entry?.capturePadding, direction = reuse ? scrollDirection : entry?.captureDirection ?? 0, extent2 = reuse || padding ? paddedCaptureBand(view, document.scrollingElement.scrollHeight, direction, available, padding) : view, band2 = {
            left: 0,
            right: width,
            width,
            top: extent2.top - scrollY2,
            bottom: extent2.bottom - scrollY2,
            height: extent2.bottom - extent2.top
          };
          lastScan = paintBackdrop(capture, source, grid, band2, scale, entry?.screen), lastCapture = { ...view, ...extent2, reuse }, captureScale = scale, size = [capture.width, capture.height], updated++, dirty = !1, rawPixels = null;
        } else delta && scrollReuses++;
        let band = { left: 0, top: lastCapture.top - scrollY2, width, height: lastCapture.bottom - lastCapture.top };
        if (background = "\u53D6\u5F97\u6210\u529F", useGpu)
          try {
            gpu.upload(capture, updated);
            let primary = visible.reduce((largest, current) => current.rect.width * current.rect.height > largest.rect.width * largest.rect.height ? current : largest);
            for (let entry2 of visible) entry2 !== primary && paintPane(entry2, band, !0);
            paintPane(primary, band, !0, !0);
          } catch (failure) {
            reason = gpuFailure = failure.message, error(reason), gpu = null, useGpu = !1;
          }
        if (!useGpu) for (let entry2 of visible) paintPane(entry2, band, !1);
        bentSurfaces = visible.filter(({ pane }) => pane.lens.scale > 0).length, frames++, rendered = useGpu ? "webgl" : "canvas", output = useGpu ? "\u5B9F\u80CC\u666F\u3092GPU\u3067\u5C48\u6298 \xB7 \u6700\u5927\u306E\u9762\u306FWebGL Canvas\u306B\u76F4\u63A5\u8868\u793A" : "\u5B9F\u80CC\u666F\u306E\u753B\u7D20\u3092\u5909\u4F4D\u3057\u3066Canvas\u306B\u51FA\u529B";
      } catch (failure) {
        reason = failure.message, error(reason), (dirty || !lastScan) && (background = "\u53D6\u5F97\u5931\u6557"), output = "\u51FA\u529B\u5931\u6557", bentSurfaces = 0, rendered = "css";
        for (let [element, pane] of panes) hide(element, pane, !0);
      }
    }
    function inspect() {
      for (let version of ["webgl", "webgl2"]) if (status[version] === "\u672A\u8ABF\u67FB") {
        let probe = document.createElement("canvas").getContext(version);
        status[version] = probe ? "\u5229\u7528\u53EF\uFF08API\u7167\u4F1A\uFF09" : "\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093", probe?.getExtension("WEBGL_lose_context")?.loseContext();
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
  var svgNS = "http://www.w3.org/2000/svg", node = (tag, attrs = {}) => {
    let el = document.createElementNS(svgNS, tag);
    for (let [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    return el;
  };
  function environment() {
    let agent = navigator.userAgent, ios = /iPad|iPhone|iPod/.test(agent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1, chromium = !ios && /Chrom(?:e|ium)\//.test(agent), engine = chromium ? "Blink (Chromium)" : /Firefox\//.test(agent) && !ios ? "Gecko" : /AppleWebKit/.test(agent) ? "WebKit" : "\u4E0D\u660E", version = agent.match(/(?:Edg|Chrome|CriOS|FxiOS|Firefox|Version)\/[\d.]+/g)?.join(" / ") || "\u4E0D\u660E", os = ios ? `iOS / iPadOS ${agent.match(/(?:CPU (?:iPhone )?OS|iPhone OS) ([\d_]+)/)?.[1]?.replaceAll("_", ".") || "\uFF08OS\u7248\u306FUA\u306B\u8868\u793A\u3055\u308C\u3066\u3044\u307E\u305B\u3093\uFF09"}` : navigator.userAgentData?.platform || navigator.platform || "\u4E0D\u660E", display = matchMedia("(display-mode: standalone)").matches || navigator.standalone === !0 ? "\u30DB\u30FC\u30E0\u753B\u9762\u304B\u3089\u8D77\u52D5\uFF08PWA\uFF09" : "\u30D6\u30E9\u30A6\u30B6\u901A\u5E38\u8868\u793A";
    return { version, os, engine, chromium, display, dpr: devicePixelRatio, agent };
  }
  function availableBackends(info) {
    let blur = CSS.supports("backdrop-filter", "blur(1px)") || CSS.supports("-webkit-backdrop-filter", "blur(1px)"), url = CSS.supports("backdrop-filter", 'url("#lab-glass")');
    return { svg: info.chromium && url, css: blur };
  }
  function backendPlan(preference, capabilities, livePageBackdrop = !1) {
    return preference === "css" ? { backend: capabilities.css ? "css" : "solid", reason: capabilities.css ? "" : "CSS\u80CC\u666F\u30D5\u30A3\u30EB\u30BF\u30FC\u304C\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002" } : (preference === "auto" || preference === "svg") && capabilities.svg ? { backend: "svg", reason: "" } : preference === "auto" && livePageBackdrop && capabilities.css ? { backend: "css", reason: "" } : { backend: preference === "canvas" ? "canvas" : "webgl", reason: preference === "svg" ? "\u3053\u306E\u30A8\u30F3\u30B8\u30F3\u3067\u306FSVG\u3092\u6307\u5B9A\u3057\u305Fbackdrop-filter\u306E\u5C48\u6298\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002" : "" };
  }
  var productionGlassBrightnessOffset = -5, edgeAmplitude = 118, outerPeak = 0.3;
  function outerEdgeWarp(shortSide, bevel, refraction, dispersion) {
    let band = Math.min(bevel, shortSide * 0.45), requested = refraction * edgeAmplitude / 255, limit = band * (1 - outerPeak) * 0.68 / (1.5 * (1 + dispersion * 32e-4)), travel = limit > 0 ? limit * requested / (requested + limit) : 0;
    return { bevel: band, scale: travel * 255 / (edgeAmplitude * shortSide) };
  }
  function drawEdgeMap(image, width, height, radius2, bevel, zones = null, smoothEdge = !1) {
    let rounded = Math.max(0.1, Math.min(radius2, width / 2, height / 2)), shortSide = Math.min(width, height);
    for (let y = 0; y < image.height; y += 1)
      for (let x = 0; x < image.width; x += 1) {
        let px2 = (x + 0.5) / image.width * width - width / 2, py = (y + 0.5) / image.height * height - height / 2, dx = Math.abs(px2) - (width / 2 - rounded), dy = Math.abs(py) - (height / 2 - rounded), qx = Math.max(dx, 0), qy = Math.max(dy, 0), corner = Math.hypot(qx, qy), distance = rounded - corner - Math.min(Math.max(dx, dy), 0), wave = 0;
        if (distance >= 0 && distance < bevel) {
          let progress = distance / bevel;
          if (smoothEdge) {
            let ramp = Math.min(progress / outerPeak, (1 - progress) / (1 - outerPeak));
            wave = ramp * ramp * (3 - 2 * ramp) * edgeAmplitude;
          } else
            wave = Math.sin(Math.PI * progress) * edgeAmplitude;
        }
        if (wave && zones) {
          let nearest = -1 / 0;
          for (let area of zones.rects) {
            let zx = Math.abs(px2 + width / 2 - area.x - area.width / 2) - (area.width / 2 - area.radius), zy = Math.abs(py + height / 2 - area.y - area.height / 2) - (area.height / 2 - area.radius), distanceInside = area.radius - Math.hypot(Math.max(zx, 0), Math.max(zy, 0)) - Math.min(Math.max(zx, zy), 0);
            nearest = Math.max(nearest, distanceInside);
          }
          let inside = Math.max(0, Math.min(1, 0.5 + nearest / 1.6));
          wave *= zones.outside + (zones.inside - zones.outside) * inside;
        }
        let nx = Math.sign(px2) * (corner ? qx / corner : +(dx >= dy)), ny = Math.sign(py) * (corner ? qy / corner : +(dy > dx)), offset = (y * image.width + x) * 4;
        image.data[offset] = 128 - wave * nx * shortSide / width, image.data[offset + 1] = 128 - wave * ny * shortSide / height, image.data[offset + 2] = 128, image.data[offset + 3] = 255;
      }
  }
  function colorChannel(channel, result, index) {
    let values = Array(20).fill(0);
    return values[index * 6] = 1, values[18] = 1, node("feColorMatrix", { in: channel, type: "matrix", values: values.join(" "), result });
  }
  function createGlassOptics(host, source, invalidate, { testGrid = !0, livePageBackdrop = !1, brightnessOffset = 0 } = {}) {
    let svg = node("svg", { width: 0, height: 0, "aria-hidden": "true", class: "lab-optics-definitions" }), defs = node("defs");
    svg.append(defs), host.append(svg);
    let canvas = document.createElement("canvas"), context = canvas.getContext("2d"), layers = /* @__PURE__ */ new Map(), edgeMaps = /* @__PURE__ */ new Map(), browser = environment(), capabilities = availableBackends(browser), grid = testGrid ? createBackdropGrid() : null, sampled, requested = "auto", plan = backendPlan(requested, capabilities), rendering = "pending", sampler = () => sampled ?? (sampled = createSampledOptics(source, grid?.element, () => {
      ["webgl", "canvas"].includes(plan.backend) && invalidate();
    })), sampledMode = () => ["webgl", "canvas"].includes(plan.backend), check = (style) => style.startsWith("url(");
    function configure(preference) {
      return requested = preference, plan = backendPlan(preference, capabilities, livePageBackdrop), !context && plan.backend === "svg" && (plan = { backend: "webgl", reason: "SVG\u306B\u5FC5\u8981\u306A\u5909\u4F4D\u30DE\u30C3\u30D7\u3092\u4F5C\u6210\u3067\u304D\u307E\u305B\u3093\u3002" }), rendering = sampledMode() ? sampler().mode(plan.backend) : plan.backend, rendering;
    }
    function apply(element, name, material2, backend, shape, moving = !1) {
      brightnessOffset && (material2 = { ...material2, brightness: Math.max(0, material2.brightness + brightnessOffset) });
      let colorFilters = `blur(${material2.blur}px) saturate(${material2.saturation}%) brightness(${material2.brightness}%)`, maxRefraction = Math.max(material2.refraction, shape.outsideRefraction ?? 0), capture = backend === "webgl" || backend === "canvas";
      if (capture || sampled?.unregister(element), !(context && (backend === "svg" || capture) && maxRefraction > 0 && material2.bevel > 0 && shape.width > 0 && shape.height > 0)) {
        if (capture) {
          sampler().register(element, material2, { scale: 0 });
          return;
        }
        let fallback = backend === "solid" ? "none" : colorFilters;
        element.style.backdropFilter !== fallback && (element.style.webkitBackdropFilter = fallback, element.style.backdropFilter = fallback);
        return;
      }
      let quantize = (size, step) => moving ? Math.max(step, Math.round(size / step) * step) : size, width = quantize(shape.width, 4), height = quantize(shape.height, 2), radius2 = shape.radius === 0 ? 0 : quantize(shape.radius, 2), zones = shape.zones && shape.outsideRefraction !== material2.refraction ? {
        inside: material2.refraction / maxRefraction,
        outside: shape.outsideRefraction / maxRefraction,
        rects: shape.zones.map((zone) => {
          let x = Math.round(zone.x / shape.width * width / 2) * 2, y = Math.round(zone.y / shape.height * height / 2) * 2, w = quantize(zone.width / shape.width * width, 2), h = quantize(zone.height / shape.height * height, 2);
          return { x, y, width: w, height: h, radius: Math.min(quantize(zone.radius, 2), w / 2, h / 2) };
        })
      } : null, shortSide = Math.min(width, height), warp = shape.smoothEdge ? outerEdgeWarp(shortSide, material2.bevel, maxRefraction, material2.dispersion) : { bevel: material2.bevel, scale: maxRefraction / shortSide }, key = [width, height, radius2, warp.bevel, shape.smoothEdge ? "smooth" : "", zones ? JSON.stringify(zones) : ""].join("/"), entry = edgeMaps.get(key);
      if (!entry) {
        let pixels = context.createImageData(Math.max(2, Math.min(256, Math.ceil(width))), Math.max(2, Math.min(96, Math.ceil(height))));
        drawEdgeMap(pixels, width, height, radius2, warp.bevel, zones, shape.smoothEdge), entry = { pixels }, edgeMaps.size >= 96 && edgeMaps.delete(edgeMaps.keys().next().value), edgeMaps.set(key, entry);
      }
      let { scale } = warp;
      if (capture) {
        sampler().register(element, material2, { map: entry.pixels, scale });
        return;
      }
      let layer = layers.get(name);
      if (!layer) {
        let filter = node("filter", {
          id: `lab-glass-${name}`,
          x: 0,
          y: 0,
          width: 1,
          height: 1,
          filterUnits: "objectBoundingBox",
          primitiveUnits: "objectBoundingBox",
          "color-interpolation-filters": "sRGB"
        }), map = node("feImage", { x: 0, y: 0, width: 1, height: 1, preserveAspectRatio: "none", result: "map" });
        filter.append(map), defs.append(filter), layer = { filter, map }, layers.set(name, layer);
      }
      layer.key !== key && (layer.key = key, entry.url || (canvas.width = entry.pixels.width, canvas.height = entry.pixels.height, context.putImageData(entry.pixels, 0, 0), entry.url = canvas.toDataURL()), layer.map.setAttribute("href", entry.url), layer.map.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", entry.url));
      let strength = material2.dispersion / 100 * 0.32, warpKey = `${scale}/${strength}`, filterValue = `url("#${layer.filter.id}") ${colorFilters}`;
      if ((layer.filterValue !== filterValue || !element.style.backdropFilter.includes("url(")) && (element.style.backdropFilter = filterValue, layer.filterValue = filterValue), layer.warpKey === warpKey) return;
      layer.warpKey = warpKey, layer.filter.replaceChildren(layer.map);
      let displace = (adjust, result) => node("feDisplacementMap", {
        in: "SourceGraphic",
        in2: "map",
        xChannelSelector: "R",
        yChannelSelector: "G",
        scale: scale * adjust,
        ...result ? { result } : {}
      });
      strength ? layer.filter.append(
        displace(1 + strength, "redWarp"),
        colorChannel("redWarp", "red", 0),
        displace(1, "greenWarp"),
        colorChannel("greenWarp", "green", 1),
        node("feBlend", { in: "red", in2: "green", mode: "screen", result: "rg" }),
        displace(1 - strength, "blueWarp"),
        colorChannel("blueWarp", "blue", 2),
        node("feBlend", { in: "rg", in2: "blue", mode: "screen" })
      ) : layer.filter.append(displace(1));
    }
    function diagnostics() {
      let sampledState = sampled?.diagnostics(), isSampled = sampledMode(), backend = isSampled ? sampledState?.rendered || "pending" : rendering, svgApplied = backend === "svg" && [...host.querySelectorAll(".lab-glass-surface")].some((element) => check(element.style.backdropFilter) && element.getBoundingClientRect().width > 1 && +getComputedStyle(element).opacity > 0), reason = [plan.reason, isSampled ? sampledState?.reason : ""].filter(Boolean).join(" ");
      return backend === "css" && requested === "css" && (reason = "\u6BD4\u8F03\u7528\u306ECSS\u3092\u9078\u629E\u4E2D\u3067\u3059\u3002"), {
        ...sampledState,
        ...browser,
        dpr: devicePixelRatio,
        requested,
        backend,
        reason,
        mode: plan.backend,
        worker: navigator.serviceWorker?.controller ? "\u5236\u5FA1\u4E2D" : isSecureContext ? "\u5236\u5FA1\u524D\uFF0F\u4F7F\u7528\u306A\u3057" : "\u5B89\u5168\u306A\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u5916\uFF08LAN\u306EHTTP\u306A\u3069\uFF09",
        grid: grid?.element.hidden === !1,
        svgAvailable: capabilities.svg,
        cssAvailable: capabilities.css,
        refraction: backend === "svg" ? svgApplied ? "SVG\u5909\u4F4D\u30DE\u30C3\u30D7\u9069\u7528\u4E2D\uFF08\u5B9F\u969B\u306E\u6B6A\u307F\u306F\u683C\u5B50\u3067\u78BA\u8A8D\uFF09" : "\u7121\u52B9\uFF0F\u5BFE\u8C61\u306A\u3057" : isSampled && sampledState?.bentSurfaces > 0 ? `\u6709\u52B9\uFF08${sampledState.bentSurfaces}\u9762\u306B\u753B\u7D20\u5909\u4F4D\u3092\u51FA\u529B\uFF09` : "\u7121\u52B9\uFF0F\u5BFE\u8C61\u306A\u3057",
        fallback: !!(plan.reason || isSampled && sampledState?.reason),
        output: backend === "svg" ? "\u30D6\u30E9\u30A6\u30B6\u306E\u80CC\u666F\u30B3\u30F3\u30DD\u30B8\u30BF\u30FC\u3067\u63CF\u753B" : isSampled ? sampledState?.output : "\u5C48\u6298\u30D5\u30EC\u30FC\u30E0\u306A\u3057"
      };
    }
    return {
      configure,
      apply,
      diagnostics,
      inspect: () => sampler().inspect(),
      render: (entry) => {
        sampledMode() && sampled?.render(entry);
      },
      invalidateBackdrop: () => sampled?.markDirty(),
      usesSampledBackdrop: sampledMode,
      actual: () => {
        let value = sampledMode() ? sampled?.actual() : "pending";
        return value === "pending" ? rendering : value;
      },
      testGrid(enabled) {
        grid?.set(enabled), sampled?.markDirty(), invalidate();
      }
    };
  }

  // ui-lab/bottom-bar/presets/settings.mjs
  var number = (key, label2, value, min, max, unit, step = 1, requirement) => ({ key, label: label2, value, min, max, unit, step, requirement, type: "number" }), choice = (key, label2, value, options, requirement) => ({ key, label: label2, value, options, requirement, type: "choice" }), toggle = (key, label2, value, requirement) => ({ key, label: label2, value, requirement, type: "boolean" }), color = (key, label2, value, requirement) => ({ key, label: label2, value, requirement, type: "color" }), sections = [
    { id: "design", label: "\u57FA\u672C\u30C7\u30B6\u30A4\u30F3", fields: [
      choice("layout", "\u30D0\u30FC\u306E\u69CB\u6210", "capsule", { capsule: "\u6D6E\u904A\u30AB\u30D7\u30BB\u30EB", split: "\u5206\u96E2\u578B", compact: "\u30B3\u30F3\u30D1\u30AF\u30C8", full: "\u30D5\u30EB\u5E45" }),
      choice("splitTab", "\u5206\u96E2\u3059\u308B\u30BF\u30D6", "detailSettings", { setup: "\u30DB\u30FC\u30E0", wordList: "\u5358\u8A9E\u4E00\u89A7", learningRecord: "\u5B66\u7FD2\u8A18\u9332", detailSettings: "\u8A73\u7D30\u8A2D\u5B9A" }, "split"),
      number("height", "\u9AD8\u3055", 68, 44, 90, "px"),
      number("margin", "\u5DE6\u53F3\u306E\u4F59\u767D", 11, 0, 40, "px"),
      number("bottom", "\u30BB\u30FC\u30D5\u30A8\u30EA\u30A2\u4E0A\u306E\u4F59\u767D", 12, 0, 30, "px"),
      number("radius", "\u89D2\u306E\u4E38\u307F", 34, 0, 50, "px"),
      toggle("pill", "\u30AB\u30D7\u30BB\u30EB\u5F62\u72B6", !0),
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
      toggle("adapt", "\u80CC\u5F8C\u306E\u660E\u6697\u306B\u81EA\u52D5\u9069\u5FDC", !0),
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
      toggle("drag", "\u30C9\u30E9\u30C3\u30B0\u3067\u30BF\u30D6\u3092\u5207\u308A\u66FF\u3048\u308B", !0),
      toggle("hold", "\u9577\u62BC\u3057\u3067\u5909\u5F62\u3059\u308B", !0)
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
      toggle("autoRestore", "\u30B9\u30AF\u30ED\u30FC\u30EB\u505C\u6B62\u5F8C\u306B\u5FA9\u5E30", !1, "scroll"),
      number("restoreDelay", "\u505C\u6B62\u5F8C\u306E\u5F85\u3061\u6642\u9593", 900, 0, 3e3, "ms", 10, "autoRestore"),
      choice("selectionScroll", "\u9078\u629E\u30E2\u30FC\u30C9\u3067\u306E\u52D5\u304D", "fixed", { fixed: "\u5E38\u6642\u8868\u793A", same: "\u901A\u5E38\u6642\u3068\u540C\u3058" }, "scroll")
    ] }
  ], legacyFields = sections.flatMap((section) => section.fields), lensOverhangFields = [
    toggle("lensOverhang", "\u98DB\u3073\u51FA\u3057\u3092\u8ABF\u6574\u3059\u308B", !1),
    toggle("lensSides", "\u5DE6\u53F3\u7AEF\u304B\u3089\u306E\u98DB\u3073\u51FA\u3057\u3092\u8A31\u53EF", !0, "lensOverhang"),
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
  ], bookmarkProfiles = { shared: "\u5171\u901A\u8A2D\u5B9A", add: "\u3057\u304A\u308A\u8FFD\u52A0\u306E\u500B\u5225\u8A2D\u5B9A", remove: "\u3057\u304A\u308A\u89E3\u9664\u306E\u500B\u5225\u8A2D\u5B9A" }, bookmarkKey = (profile, key) => `bookmark-${profile}-${key}`;
  sections.push({ id: "bookmarks", label: "\u3057\u304A\u308A\u30DC\u30BF\u30F3\u30FB\u9078\u629E\u4EF6\u6570", fields: [
    toggle("bookmarkCustom", "\u3057\u304A\u308A\u30DC\u30BF\u30F3\u306E\u5916\u89B3\u3068\u52D5\u304D\u3092\u8ABF\u6574\u3059\u308B", !1),
    toggle("bookmarkSeparateAdd", "\u8FFD\u52A0\u30DC\u30BF\u30F3\u306B\u500B\u5225\u8A2D\u5B9A\u3092\u4F7F\u3046", !1, "bookmarkCustom"),
    toggle("bookmarkSeparateRemove", "\u89E3\u9664\u30DC\u30BF\u30F3\u306B\u500B\u5225\u8A2D\u5B9A\u3092\u4F7F\u3046", !1, "bookmarkCustom"),
    number("bookmarkGap", "\u30DC\u30BF\u30F3\u540C\u58EB\u30FB\u4EF6\u6570\u3068\u306E\u9593\u9694", 6, 0, 24, "px", 1, "bookmarkCustom"),
    ...Object.keys(bookmarkProfiles).flatMap((profile) => bookmarkFields.map((field) => ({
      ...field,
      key: bookmarkKey(profile, field.key),
      property: field.key,
      group: profile,
      requirement: field.requirement || "bookmarkCustom"
    }))),
    toggle("countCustom", "\u9078\u629E\u4EF6\u6570\u306E\u8868\u793A\u3092\u8ABF\u6574\u3059\u308B", !1),
    number("countSize", "\u4EF6\u6570\u306E\u6587\u5B57\u30B5\u30A4\u30BA", 13, 9, 22, "px", 1, "countCustom"),
    number("countWeight", "\u4EF6\u6570\u306E\u6587\u5B57\u306E\u592A\u3055", 700, 400, 900, "", 100, "countCustom"),
    color("countColor", "\u4EF6\u6570\u306E\u6587\u5B57\u8272", "#183957", "countCustom"),
    number("countGap", "\u6570\u5B57\u3068\u8AAC\u660E\u6587\u306E\u9593\u9694", 3, 0, 12, "px", 1, "countCustom"),
    choice("countDirection", "\u6570\u5B57\u3068\u8AAC\u660E\u6587\u306E\u4E26\u3073", "row", { row: "\u6A2A\u4E26\u3073", column: "\u7E26\u4E26\u3073" }, "countCustom")
  ] }, { id: "edge", label: "\u4E21\u7AEF\u306E\u5F3E\u6027\u5909\u5F62", fields: [
    toggle("edgeElastic", "\u4E21\u7AEF\u3067\u306E\u5F3E\u6027\u5909\u5F62", !1, "drag"),
    choice("edgePattern", "\u5909\u5F62\u30D1\u30BF\u30FC\u30F3", "both", { lens: "\u30EC\u30F3\u30BA\u306E\u307F", stretch: "\u30D0\u30FC\u3092\u6A2A\u306B\u4F38\u9577", squash: "\u6A2A\u306B\u4F38\u9577\u3057\u7E26\u306B\u53CE\u7E2E", shift: "\u5F62\u72B6\u3092\u7DAD\u6301\u3057\u6A2A\u79FB\u52D5", both: "\u30EC\u30F3\u30BA\u30FB\u4F38\u9577\u30FB\u53CE\u7E2E\u30FB\u6A2A\u79FB\u52D5" }, "edge"),
    number("edgeExtension", "\u6700\u5927\u6A2A\u65B9\u5411\u4F38\u9577\u91CF", 28, 0, 40, "px", 1, "edgeStretch"),
    number("edgeSquash", "\u6700\u5927\u7E26\u65B9\u5411\u53CE\u7E2E\u7387", 16, 0, 30, "%", 1, "edgeSquash"),
    number("edgeResistance", "\u5F15\u3063\u5F35\u3063\u305F\u969B\u306E\u62B5\u6297", 50, 0, 100, "%", 1, "edge"),
    number("edgeForce", "\u30D0\u30FC\u3078\u306E\u529B\u306E\u4F1D\u9054\u7387", 78, 0, 100, "%", 1, "edgeBar"),
    number("edgeStart", "\u7AEF\u306E\u30BF\u30D6\u4E2D\u5FC3\u304B\u3089\u5909\u5F62\u958B\u59CB\u307E\u3067", 0, 0, 80, "px", 1, "edge"),
    number("edgeShift", "\u30D0\u30FC\u5168\u4F53\u306E\u6700\u5927\u6A2A\u79FB\u52D5\u91CF", 12, 0, 20, "px", 1, "edgeShift"),
    choice("edgeAnchor", "\u4F38\u9577\u306E\u57FA\u6E96\u4F4D\u7F6E", "opposite", { center: "\u4E2D\u592E", opposite: "\u53CD\u5BFE\u5074\u306E\u7AEF", pulled: "\u5F15\u3063\u5F35\u3063\u305F\u5074" }, "edgeStretch"),
    choice("edgeIcons", "\u30A2\u30A4\u30B3\u30F3\u306E\u4F4D\u7F6E\u3078\u306E\u5F71\u97FF", "partial", { fixed: "\u306A\u3057", partial: "\u90E8\u5206\u7684", follow: "\u5B8C\u5168\u8FFD\u5F93" }, "edgeBar"),
    toggle("edgeIconStretch", "\u30A2\u30A4\u30B3\u30F3\u81EA\u4F53\u3092\u4F38\u7E2E\u3059\u308B", !1, "edgeStretch"),
    number("edgeReturnTime", "\u5FA9\u5143\u6642\u9593", 430, 100, 1e3, "ms", 1, "edge"),
    number("edgeElasticity", "\u5FA9\u5143\u6642\u306E\u5F3E\u529B", 62, 0, 100, "%", 1, "edge"),
    number("edgeDamping", "\u5FA9\u5143\u6642\u306E\u63FA\u308C\u306E\u6E1B\u8870", 62, 0, 100, "%", 1, "edge")
  ] });
  var priorFields = sections.flatMap((section) => section.fields);
  sections.push({ id: "vertical", label: "\u7E26\u65B9\u5411\u306E\u4F38\u7E2E\u30FB\u4E0A\u4E0B\u8FFD\u5F93", fields: [
    toggle("verticalThickness", "\u30D0\u30FC\u306E\u7E26\u65B9\u5411\u306E\u4F38\u7E2E", !1),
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
    toggle("verticalBar", "\u30D0\u30FC\u5168\u4F53\u306E\u4E0A\u4E0B\u8FFD\u5F93", !1),
    toggle("verticalLens", "\u9078\u629E\u30EC\u30F3\u30BA\u306E\u4E0A\u4E0B\u8FFD\u5F93", !1),
    number("verticalBarFollow", "\u30D0\u30FC\u5168\u4F53\u306E\u4E0A\u4E0B\u8FFD\u5F93\u7387", 56, 0, 100, "%", 1, "verticalBar"),
    number("verticalLensFollow", "\u9078\u629E\u30EC\u30F3\u30BA\u306E\u4E0A\u4E0B\u8FFD\u5F93\u7387", 92, 0, 100, "%", 1, "verticalLens"),
    number("verticalUp", "\u4E0A\u65B9\u5411\u3078\u306E\u6700\u5927\u79FB\u52D5\u91CF", 38, 0, 50, "px", 1, "verticalTranslation"),
    number("verticalDown", "\u4E0B\u65B9\u5411\u3078\u306E\u6700\u5927\u79FB\u52D5\u91CF", 18, 0, 50, "px", 1, "verticalTranslation"),
    number("verticalUpResistance", "\u4E0A\u65B9\u5411\u3078\u306E\u62B5\u6297", 41, 0, 100, "%", 1, "verticalEnabled"),
    number("verticalDownResistance", "\u4E0B\u65B9\u5411\u3078\u306E\u62B5\u6297", 56, 0, 100, "%", 1, "verticalEnabled"),
    number("verticalStart", "\u4E0A\u4E0B\u306E\u53CD\u5FDC\u958B\u59CB\u8DDD\u96E2", 5, 0, 30, "px", 1, "verticalEnabled"),
    number("verticalLag", "\u4E0A\u4E0B\u8FFD\u5F93\u306E\u9045\u308C", 58, 0, 200, "ms", 1, "verticalTranslation"),
    toggle("verticalDiagonal", "\u659C\u3081\u65B9\u5411\u3078\u306E\u8FFD\u5F93", !0, "verticalEnabled"),
    choice("verticalContent", "\u30A2\u30A4\u30B3\u30F3\u30FB\u6587\u5B57\u306E\u4F4D\u7F6E\u3078\u306E\u5F71\u97FF", "partial", { fixed: "\u306A\u3057", partial: "\u90E8\u5206\u7684", follow: "\u5B8C\u5168\u8FFD\u5F93" }, "verticalOuter"),
    toggle("verticalContentStretch", "\u30A2\u30A4\u30B3\u30F3\u30FB\u6587\u5B57\u81EA\u4F53\u306E\u4F38\u7E2E", !1, "verticalThickness"),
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
    toggle("verticalForm", "\u4E0A\u4E0B\u64CD\u4F5C\u3067\u7E26\u6A2A\u306E\u6BD4\u7387\u3092\u5909\u5F62\u3055\u305B\u308B", !1),
    ...formOptions("formBar", [
      number("formUpNarrow", "\u4E0A\u3078\u5F15\u3044\u305F\u3068\u304D\u306E\u6A2A\u5E45\u53CE\u7E2E\u7387", 5.8, 0, 20, "%", 0.1, "verticalFormOnly"),
      number("formUpTall", "\u4E0A\u3078\u5F15\u3044\u305F\u3068\u304D\u306E\u7E26\u65B9\u5411\u4F38\u9577\u7387", 12, 0, 30, "%", 0.1, "verticalFormOnly"),
      number("formDownWide", "\u4E0B\u3078\u5F15\u3044\u305F\u3068\u304D\u306E\u6A2A\u5E45\u4F38\u9577\u7387", 5.6, 0, 20, "%", 0.1, "verticalFormOnly"),
      number("formDownShort", "\u4E0B\u3078\u5F15\u3044\u305F\u3068\u304D\u306E\u7E26\u65B9\u5411\u53CE\u7E2E\u7387", 3, 0, 30, "%", 0.1, "verticalFormOnly"),
      number("formBarShift", "\u30D0\u30FC\u5168\u4F53\u306E\u4E0A\u4E0B\u79FB\u52D5\u91CF", 10, 0, 20, "px", 1, "formBarShift"),
      number("formAreaLink", "\u7E26\u6A2A\u306E\u5909\u5F62\u9023\u52D5\u7387", 22, 0, 100, "%", 1, "verticalFormOnly"),
      number("formMaximum", "\u7E26\u6A2A\u305D\u308C\u305E\u308C\u306E\u6700\u5927\u5909\u5F62\u91CF", 18, 0, 30, "%", 1, "verticalFormOnly"),
      toggle("formReverse", "\u4E0A\u5F15\u304D\u3068\u4E0B\u5F15\u304D\u306E\u5F62\u72B6\u3092\u53CD\u8EE2", !1, "verticalFormOnly"),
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
  var fields = sections.flatMap((section) => section.fields), defaults = Object.freeze(Object.fromEntries([
    ...fields.map((field) => [field.key, field.value]),
    ["theme", "light"]
  ])), presets = {
    recommended: { label: "\u5C48\u6298\u91CD\u8996\uFF08\u521D\u671F\u5024\uFF09", settings: defaults },
    clear: { label: "\u900F\u660E\u611F\u91CD\u8996", settings: { ...defaults, glassTransparency: 84, glassBlur: 2.5, glassRefraction: 47, lensTransparency: 76, shadow: 15 } },
    readable: { label: "\u8996\u8A8D\u6027\u91CD\u8996", settings: { ...defaults, glassTransparency: 38, glassBlur: 18, glassRefraction: 35, lensTransparency: 44, shadow: 27 } }
  };
  function springParameters(duration, elasticity, damping) {
    let omega = 7 / Math.max(0.05, duration / 1e3);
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

  // ui-lab/list-toolbar/renderer/motion.mjs
  var clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value)), mix = (a, b, p) => a + (b - a) * p, phase = (p, start = 0, end = 100) => clamp((p * 100 - start) / Math.max(1, end - start)), curves = (p) => p * p * (3 - 2 * p), Motion = class {
    constructor(value = 0) {
      this.jump(value);
    }
    jump(value) {
      this.value = this.target = this.from = value, this.time = 0, this.velocity = 0, this.duration = 0;
    }
    to(target, options) {
      if (!(this.target === target && this.moving && !options.restart)) {
        if (!options.duration || this.value === target && !this.velocity) {
          this.jump(target);
          return;
        }
        this.target = target, this.from = this.value, this.time = 0, this.startVelocity = this.velocity, this.duration = options.duration * Math.max(0.22, Math.min(1, Math.abs(target - this.value))), this.options = options;
      }
    }
    get moving() {
      return this.duration > 0;
    }
    advance(delta) {
      if (!this.moving || delta <= 0) return;
      let { mode, accel = 50, decel = 50, elastic = 40, damp = 78, over = 0 } = this.options;
      if (this.time += delta, mode === "spring") {
        let spring = springParameters(this.duration, elastic, damp);
        for (let rest = delta; rest > 0; ) {
          let dt = Math.min(rest, 4.166666666666667);
          rest -= dt, this.velocity += (spring.stiffness * (this.target - this.value) - spring.damping * this.velocity) * dt / 1e3, this.value = clamp(this.value + this.velocity * dt / 1e3, -over / 100, 1 + over / 100);
        }
        (Math.abs(this.value - this.target) < 1e-3 && Math.abs(this.velocity) < 0.016 || this.time >= this.duration * 3) && this.jump(this.target);
      } else {
        let t = clamp(this.time / this.duration), startSlope = 1 - accel / 100, endSlope = 1 - decel / 100, tangent = Math.sign(this.target - this.from) * this.startVelocity * this.duration / 1e3, p = clamp(curves(t) + t * (1 - t) ** 2 * clamp(startSlope + tangent, 0, 2) - t * t * (1 - t) * endSlope), previous = this.value;
        this.value = mix(this.from, this.target, p), this.velocity = (this.value - previous) * 1e3 / delta, t === 1 && this.jump(this.target);
      }
    }
  };
  function animation(settings2, prefix, duration, reduced = !1) {
    return {
      duration: reduced ? 0 : duration,
      mode: settings2[prefix + "Ease"],
      accel: settings2[prefix + "Accel"],
      decel: settings2[prefix + "Decel"],
      elastic: settings2[prefix + "Elastic"],
      damp: settings2[prefix + "Damp"],
      over: settings2[prefix + "Over"]
    };
  }
  function dragDismiss(distance, velocity, settings2) {
    let far = distance >= settings2.dragThreshold, fast = distance >= settings2.dragStart && velocity >= settings2.dragVelocity;
    return settings2.dragRule === "distance" ? far : settings2.dragRule === "both" ? far && fast : far || fast;
  }

  // ui-lab/list-toolbar/renderer/material.mjs
  function materialValues(s) {
    return {
      tint: s.theme === "dark" ? "color-mix(in srgb, " + s.glassTint + " 18%, #182635)" : s.glassTint,
      transparency: s.glassTransparency,
      refraction: derivedSettings(s).outerDisplacement,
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
  }
  var assign = (el, pairs) => {
    for (let [name, value] of Object.entries(pairs)) el.style.getPropertyValue(name) !== String(value) && el.style.setProperty(name, value);
  };
  function createMaterial(host, source, requestFrame, { livePageBackdrop = !1, brightnessOffset = 0 } = {}) {
    let optics = createGlassOptics(host, source, requestFrame, { testGrid: !1, livePageBackdrop, brightnessOffset }), material2, backend, count = 0, reusePixels = !1, painted = /* @__PURE__ */ new Map(), pixelBoxes = /* @__PURE__ */ new WeakMap();
    function configure(settings2) {
      material2 = materialValues(settings2), backend = optics.configure(settings2.backend), painted.clear();
    }
    function begin(reuse = !1) {
      count = 0, reusePixels = reuse;
    }
    function face(el, id, box2, { shine = 0, brightness = 0, tint = 0, luminance, clip = "" } = {}) {
      if (!box2 || box2.w < 2 || box2.h < 2) {
        el.hidden || (el.hidden = !0);
        return;
      }
      el.hidden && (el.hidden = !1), count++;
      let pixels = pixelBoxes.get(el);
      if (reusePixels && pixels && el.hasAttribute("data-lab-sampled")) {
        let { x, y, w, h } = pixels;
        assign(el, { transform: "translate(" + (box2.x - x) + "px," + (box2.y - y) + "px) scale(" + box2.w / w + "," + box2.h / h + ")" });
        return;
      }
      optics.usesSampledBackdrop() && pixelBoxes.set(el, { x: box2.x, y: box2.y, w: box2.w, h: box2.h });
      let radius2 = clamp(box2.r, 0, Math.min(box2.w, box2.h) / 2);
      assign(el, { left: box2.x + "px", top: box2.y + "px", width: box2.w + "px", height: box2.h + "px", "border-radius": radius2 + "px", "clip-path": clip, transform: "" });
      let m = material2, adaptive = luminance === void 0 ? 0 : Math.round(clamp((0.76 - luminance) * 10, 0, 5)) / 10 * 23, key = [Math.round(box2.w / 4), Math.round(box2.h / 2), Math.round(radius2 / 2), Math.round(shine), Math.round(brightness), Math.round(tint + adaptive), backend].join("/");
      if (painted.get(el) === key) return;
      painted.set(el, key);
      let gloss = clamp(m.gloss + shine, 0, 100);
      assign(el, {
        "--lab-tint": "color-mix(in srgb, " + m.tint + " " + clamp(100 - m.transparency + tint + adaptive, 0, 100) + "%, transparent)",
        "--lab-edge": "rgb(96 155 202 / " + (0.08 + m.thickness * 32e-4) + ")",
        "--lab-reflection": "rgb(255 255 255 / " + clamp((m.reflection + shine) / 100) + ")",
        "--lab-highlight": "rgb(255 255 255 / " + gloss / 100 + ")",
        "--lab-shine": "rgb(255 255 255 / " + gloss / 400 + ")",
        "--lab-angle": m.angle + "deg",
        "--lab-gloss-width": m.glossWidth * gloss / 100 + "px",
        "--lab-shadow": "rgb(17 44 71 / " + m.shadow / 100 + ")",
        "--lab-shadow-radius": m.shadowSpread + "px"
      }), optics.apply(el, id, { ...m, brightness: m.brightness + brightness }, backend, { width: box2.w, height: box2.h, radius: radius2, smoothEdge: !0 }, !0);
    }
    return {
      configure,
      begin,
      face,
      render: optics.render,
      usesSampled: optics.usesSampledBackdrop,
      diagnostic(inspect = !1) {
        return inspect && optics.inspect(), { ...optics.diagnostics(), visibleFaces: count };
      }
    };
  }
  function glassFace(parent, name) {
    let face = document.createElement("span");
    return face.className = "lab-glass-surface lt-glass " + name, face.hidden = !0, face.setAttribute("aria-hidden", "true"), face.setAttribute("data-lab-backdrop-exclude", ""), parent.prepend(face), face;
  }

  // ui-lab/list-toolbar/renderer/toolbar.mjs
  var iconPaths = {
    search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
    filter: '<path d="M5 7h14M8 12h8m-5 5h2"/>',
    select: '<rect x="5" y="5" width="14" height="14" rx="3"/><path d="m8 12 3 3 5-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    circle: '<circle cx="12" cy="12" r="6"/>'
  }, icon = (name) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + iconPaths[name] + "</svg>", label = (mode, name, text) => (mode === "text" ? "" : icon(name)) + (mode === "icon" ? "" : "<span>" + text + "</span>"), px = (value) => value + "px";
  function paintStyles(element, styles) {
    for (let [name, value] of Object.entries(styles)) element.style.getPropertyValue(name) !== String(value) && element.style.setProperty(name, value);
  }
  var names = { search: "\u691C\u7D22", filter: "\u7D5E\u308A\u8FBC\u307F", select: "\u9078\u629E", count: "\u4EF6\u6570" }, countFormat = new Intl.NumberFormat("ja-JP"), box = (x, y, w, h, r = 0) => ({ x, y, w, h, r });
  function openingClip(base, shape) {
    let insets = [shape.y - base.y, base.x + base.w - shape.x - shape.w, base.y + base.h - shape.y - shape.h, shape.x - base.x], corner = clamp(shape.r, 0, Math.min(shape.w, shape.h) / 2);
    return "inset(" + insets.map((value) => px(Math.max(0, value))).join(" ") + " round " + px(corner) + ")";
  }
  var interpolate = (a, b, p) => box(mix(a.x, b.x, p), mix(a.y, b.y, p), mix(a.w, b.w, p), mix(a.h, b.h, p), mix(a.r, b.r, p)), extent = (items, pad = 0) => {
    let x = Math.min(...items.map((b) => b.x)) - pad, y = Math.min(...items.map((b) => b.y)) - pad;
    return box(x, y, Math.max(...items.map((b) => b.x + b.w)) + pad - x, Math.max(...items.map((b) => b.y + b.h)) + pad - y);
  }, radius = (kind, h, w, value) => kind === "rounded" ? value : Math.min(w, h) / 2, anchor = (align, space) => align === "end" ? space : align === "center" ? space / 2 : 0, panelBounds = (members, pad, h) => {
    let e = extent(members);
    return box(e.x - pad, 0, e.w + 2 * pad, h);
  };
  function roundedPath({ x, y, w, h, r }) {
    let corner = clamp(r, 0, Math.min(w, h) / 2);
    return "M" + (x + corner) + " " + y + " H" + (x + w - corner) + " Q" + (x + w) + " " + y + " " + (x + w) + " " + (y + corner) + " V" + (y + h - corner) + " Q" + (x + w) + " " + (y + h) + " " + (x + w - corner) + " " + (y + h) + " H" + (x + corner) + " Q" + x + " " + (y + h) + " " + x + " " + (y + h - corner) + " V" + (y + corner) + " Q" + x + " " + y + " " + (x + corner) + " " + y + " Z";
  }
  var local = (r, origin) => ({ ...r, x: r.x - origin.x, y: r.y - origin.y });
  function groupsFor(s, hasCount) {
    let { layout } = s, keys = hasCount ? ["count", "search", "filter", "select"] : ["search", "filter", "select"], groups = layout === "unified" ? [keys] : layout === "group" ? [keys.filter((k) => k !== "count")] : layout === "selection" ? [keys.filter((k) => k !== "select"), ["select"]] : keys.filter((k) => k !== "count").map((k) => [k]), embedded = [];
    for (let name of ["search", "filter", "select"]) {
      let placement = s[(s[name + "Custom"] ? name : "common") + "placement"];
      if (placement === "auto") continue;
      let group = groups.find((g) => g.includes(name));
      group?.splice(group.indexOf(name), 1), placement === "embedded" ? embedded.push(name) : groups.push([name]);
    }
    if (embedded.length) {
      let joined = groups.find((g) => g.length > 1);
      joined ? joined.push(...embedded) : groups.push(embedded);
    }
    return groups.filter((g) => g.length);
  }
  function styleFor(s, name) {
    let common = !s[name + "Custom"], look = Object.fromEntries([
      "shape",
      "width",
      "height",
      "radius",
      "padX",
      "padY",
      "x",
      "y",
      "content",
      "icon",
      "iconSize",
      "stroke",
      "iconColor",
      "textSize",
      "weight",
      "textColor",
      "gap",
      "direction",
      "align",
      "background",
      "border",
      "borderWidth",
      "color",
      "alpha",
      "active",
      "disabled"
    ].map((k) => [k, s[(common ? "common" : name) + k]]));
    if (common) {
      let defaultIcon = { search: "search", filter: "filter", select: "select" }[name];
      look.icon = look.icon === "search" ? defaultIcon : look.icon, look.content === "both" && (look.content = name === "search" ? "icon" : name === "select" ? "text" : "both");
    }
    return look;
  }
  function widthOf(look, text) {
    if (look.shape === "circle") return look.width || look.height;
    if (look.width) return look.width;
    let iconSize = look.content === "text" ? 0 : look.iconSize, textSize = look.content === "icon" ? 0 : text.length * look.textSize;
    return 2 * look.padX + (look.direction === "row" ? iconSize + textSize + (iconSize && textSize ? look.gap : 0) : Math.max(iconSize, textSize));
  }
  function fitRowWidths(widths, gaps, available, countIndex) {
    let fittedWidths = [...widths], fittedGaps = [...gaps], countWidth = widths[countIndex] ?? 0, actions = widths.length - +(countIndex >= 0), gapTotal = fittedGaps.reduce((sum, value) => sum + value, 0);
    if (widths.reduce((sum, value) => sum + value, 0) + gapTotal <= available) return { widths: fittedWidths, gaps: fittedGaps };
    let gapRoom = Math.max(0, available - countWidth - actions * 44);
    gapTotal > gapRoom && fittedGaps.forEach((value, index) => fittedGaps[index] = value * gapRoom / gapTotal);
    let budget = Math.max(0, available - countWidth - fittedGaps.reduce((sum, value) => sum + value, 0)), minimum = Math.min(44, budget / Math.max(1, actions)), extras = widths.reduce((sum, value, index) => index === countIndex ? sum : sum + Math.max(0, value - minimum), 0), scale = extras ? clamp((budget - actions * minimum) / extras) : 0;
    return fittedWidths.forEach((value, index) => {
      index !== countIndex && (fittedWidths[index] = minimum + Math.max(0, value - minimum) * scale);
    }), { widths: fittedWidths, gaps: fittedGaps };
  }
  function layoutRow(keys, profiles, s, w, h, pad, gap) {
    let membership = groupsFor(s, s.countPosition !== "outside").map((group) => new Set(group)), gapFor = (left, right) => (membership.some((g) => g.has(left) && g.has(right)) ? gap : s.glassGap) + (left === "count" || right === "count" ? s.countGap : 0), naturalWidths = keys.map((k) => profiles[k].w), naturalGaps = keys.slice(1).map((k, i) => gapFor(keys[i], k)), available = Math.max(0, w - pad * 2), { widths, gaps } = s.compact === "scroll" ? { widths: naturalWidths, gaps: naturalGaps } : fitRowWidths(naturalWidths, naturalGaps, available, keys.indexOf("count")), used = widths.reduce((a, b) => a + b, 0) + gaps.reduce((a, b) => a + b, 0), space = Math.max(0, available - used), x = pad + anchor(s.justify, space), result = {};
    return keys.forEach((key, i) => {
      let v = profiles[key], height = v.h;
      result[key] = box(x + v.x, anchor(s.vertical, h - height) + v.y, widths[i], height, v.r), x += widths[i] + (gaps[i] || 0) + (s.justify === "between" && i < keys.length - 1 ? space / (keys.length - 1) : 0);
    }), result;
  }
  function createToolbar(nodes, glass, request, { collapseSearchField = !1 } = {}) {
    let { screen, toolbar, toggle: toggle2, filter, select, count, searchBox, input, close, clear } = nodes, getScrollTop = nodes.getScrollTop ?? (() => window.scrollY), scrollTo = nodes.scrollTo ?? ((top) => window.scrollTo(0, top)), scrollContainer = nodes.getScrollContainer ?? (() => document.scrollingElement), stage = document.createElement("div");
    stage.className = "lt-stage", toolbar.prepend(stage), collapseSearchField && toolbar.setAttribute("data-lt-field-collapse", "");
    let listPanels = [...screen.querySelectorAll("#word-list-filter-chips, #word-list-content, #word-search-results")], countHolder = count.parentElement;
    for (let [key, element] of Object.entries({ count: countHolder, search: toggle2, filter, select }))
      element.classList.add("lt-item", "lt-" + key), stage.append(element);
    stage.append(nodes.searchField), searchBox.classList.add("lt-item", "lt-input"), searchBox.querySelector("svg")?.remove();
    let movingIcon = document.createElement("span");
    movingIcon.className = "lt-moving-icon lt-item", movingIcon.setAttribute("aria-hidden", "true"), stage.append(movingIcon);
    let faces = Array.from({ length: 6 }, (_, i) => glassFace(stage, "lt-group-face" + i)), union = glassFace(stage, "lt-fusion"), per = Object.fromEntries(["search", "filter", "select", "input"].map((name) => [name, glassFace(stage, "lt-face-" + name)])), search = new Motion(), selection = new Motion(), pinned = new Motion(), presses = Object.fromEntries(["search", "filter", "select"].map((name) => [name, { motion: new Motion(), down: !1, time: 0 }])), s, observedCount, countMarkup = "", countWidth = 30, measureCount = !0, viewport = 0, closingScroll = null, hasFocus = !1, merging = !1, entry = null, capture = null, nativeSearch = null, nativePending = !1, fieldCollapseStart = null, styles = (el, values) => capture ? capture.styles(el, values) : paintStyles(el, values), face = (el, id, b, appearance) => capture ? capture.face(el, b) : glass.face(el, id, b, appearance), hide = (el) => {
      capture || (el.hidden = !0);
    }, lastLight = 0, sampledLight, countView = document.createElement("span");
    countView.className = "lt-count-display", countView.setAttribute("aria-hidden", "true"), countHolder.append(countView);
    let reduce = matchMedia("(prefers-reduced-motion: reduce)"), searchPhase = (p, key) => phase(p, s["time" + key + "Start"], s["time" + key + "End"]), btns = { search: toggle2, filter, select }, html = (target, value) => {
      !capture && target.innerHTML !== value && (target.innerHTML = value);
    }, place = (el, r, opacity = 1) => styles(el, { width: px(Math.max(0, r.w)), height: px(r.h), transform: "translate(" + px(r.x) + "," + px(r.y) + ")", opacity }), buttonPaint = (target, look, kind) => {
      styles(target, {
        "--lt-icon": px(look.iconSize),
        "--lt-ink": look.textColor,
        "--lt-icon-ink": look.iconColor,
        "--lt-stroke": look.stroke,
        "--lt-label-size": px(look.textSize),
        "--lt-weight": look.weight,
        "--lt-button-gap": px(look.gap),
        "--lt-button-pad-x": px(look.padX),
        "--lt-button-pad-y": px(look.padY),
        "--lt-button-direction": look.direction,
        "--lt-button-align": look.align,
        "--lt-button-radius": px(look.r),
        "--lt-button-bg": look.background === "solid" || look.background === "highlight" ? "color-mix(in srgb, " + look.color + " " + look.alpha + "%, transparent)" : "transparent",
        "--lt-button-border": look.border ? px(look.borderWidth) : "0px",
        "--lt-disabled": look.disabled / 100,
        "--lt-button-active": look.active,
        "--lt-content-scale": kind
      });
    };
    new ResizeObserver(() => {
      let width = toolbar.parentElement.clientWidth;
      width !== viewport && (viewport = width, request());
    }).observe(toolbar.parentElement), new MutationObserver(() => {
      entry && (entry = null), nativeSearch && !nativeSearch.finished && !nativeSearch.fixedOpeningLayout && (stopNativeSearch(), nativePending = !0), request();
    }).observe(count, { subtree: !0, characterData: !0, childList: !0 }), document.fonts?.ready.then(() => {
      measureCount = !0, request();
    });
    function syncInputFocus() {
      s && paintStyles(searchBox, {
        "--lt-input-edge": hasFocus ? s.focusColor : s.inputBorderColor,
        "--lt-input-focus": hasFocus ? s.focusGloss / 100 : 0
      });
    }
    input.addEventListener("focus", () => {
      hasFocus = !0, syncInputFocus(), request();
    }), input.addEventListener("blur", () => {
      hasFocus = !1, syncInputFocus(), request();
    });
    function press(name, down) {
      let state = presses[name];
      state.time = 0, state.down = down, down || state.motion.to(0, { duration: reduce.matches ? 0 : s.pressOut, mode: "spring", elastic: s.pressElastic, damp: s.pressDamp, over: s.pressOver }), request();
    }
    for (let [key, element] of Object.entries(btns)) {
      element.addEventListener("pointerdown", (e) => {
        e.isPrimary && e.button === 0 && !element.disabled && (element.setPointerCapture?.(e.pointerId), press(key, !0));
      });
      for (let event of ["pointerup", "pointercancel", "lostpointercapture", "blur"]) element.addEventListener(event, () => press(key, !1));
      element.addEventListener("keydown", (e) => {
        !e.repeat && [" ", "Enter"].includes(e.key) && press(key, !0);
      }), element.addEventListener("keyup", (e) => {
        [" ", "Enter"].includes(e.key) && press(key, !1);
      });
    }
    function searchTo(open) {
      s && search.target !== Number(open) && (stopNativeSearch(), collapseSearchField && !open && (fieldCollapseStart = Math.max(fieldCollapseStart ?? 0, clamp(search.value))), nativePending = !0, merging = open, open ? closingScroll = null : closingScroll = { top: getScrollTop(), container: scrollContainer() }, search.to(Number(open), animation(s, "search", open || s.sameSearchTime ? s.searchIn : s.searchOut, reduce.matches)), entry = null, request());
    }
    function backdropEntry() {
      if (!search.moving) {
        entry = null;
        return;
      }
      if (entry && entry.scrollY !== window.scrollY) {
        entry = null;
        return;
      }
      return entry ?? (entry = {
        scrollY: window.scrollY,
        phase: 0,
        capturePadding: 240,
        captureDirection: s.searchDirection === "down" ? 1 : s.searchDirection === "up" ? -1 : 0
      }), entry.phase = search.time >= search.duration / 2 ? 1 : 0, entry;
    }
    function stopNativeSearch() {
      if (!nativeSearch) return;
      let { animations, finished } = nativeSearch, elapsed = Number(animations[0].currentTime) || 0;
      nativeSearch = null;
      for (let run of animations) run.cancel();
      finished ? search.jump(search.target) : search.advance(elapsed);
    }
    function playNativeSearch(available, prepare, sampled) {
      if (nativeSearch)
        return available && !nativeSearch.finished ? !0 : (nativeSearch.finished ? search.jump(search.target) : stopNativeSearch(), !1);
      if (!nativePending || (nativePending = !1, !available || !search.moving || pinned.moving || selection.moving || !stage.animate)) return !1;
      prepare();
      let faceElement = faces[0];
      if (faceElement.hidden || sampled && !faceElement.hasAttribute("data-lab-sampled")) return !1;
      let pixels = ["left", "top", "width", "height"].map((key) => parseFloat(faceElement.style[key]));
      if (!pixels.every(Number.isFinite) || pixels[2] < 2 || pixels[3] < 2) return !1;
      let [x, y, w, h] = pixels, frames = /* @__PURE__ */ new Map(), controls = [...Object.values(btns), countHolder, movingIcon, searchBox, close, stage], snapshot = new Motion();
      Object.assign(snapshot, search);
      let duration = search.duration - search.time, fixedOpeningLayout = !sampled && collapseSearchField && search.target === 1 && fieldCollapseStart === null && CSS.supports("clip-path", "inset(0px round 1px)"), fieldShapes = [], glassShapes = [];
      function append(el, values) {
        frames.has(el) || frames.set(el, []), frames.get(el).push(values);
      }
      let slices = fieldCollapseStart > 0 ? Math.max(10, Math.ceil(duration / 20)) : Math.max(4, Math.ceil(duration / 32));
      try {
        for (let i = 0; i <= slices; i++)
          i && snapshot.advance(duration / slices), capture = {
            value: i === slices ? search.target : snapshot.value,
            field: fixedOpeningLayout ? (shape) => fieldShapes.push(shape) : null,
            styles(el, values) {
              if (el === searchBox && "--lt-input-r" in values)
                frames.get(el).at(-1).borderRadius = values["--lt-input-r"], append(input, { color: values["--lt-input-ink"], "--lt-placeholder-ink": values["--lt-placeholder-ink"] });
              else if (listPanels.includes(el)) append(el, { translate: values.translate || "0 0" });
              else if (controls.includes(el) && "transform" in values) {
                let { transform, opacity, width, height } = values;
                append(el, el === stage ? { height, transform: transform || "none" } : { transform, opacity, width, height });
              }
            },
            face(el, b) {
              if (el !== faceElement || !b) return;
              fixedOpeningLayout && glassShapes.push(b);
              let corner = px(clamp(b.r, 0, Math.min(b.w, b.h) / 2));
              append(el, sampled ? {
                transform: "translate(" + (b.x - x) + "px," + (b.y - y) + "px) scale(" + b.w / w + "," + b.h / h + ")"
              } : {
                left: px(b.x),
                top: px(b.y),
                width: px(b.w),
                height: px(b.h),
                borderRadius: corner
              });
            }
          }, draw();
      } finally {
        capture = null;
      }
      if (search.target === 1 && !sampled)
        for (let el of fixedOpeningLayout ? [...controls, faceElement] : [stage, faceElement, searchBox, close]) {
          let { borderRadius, ...geometry } = frames.get(el).at(-1);
          borderRadius && (geometry["border-radius"] = borderRadius), paintStyles(el, geometry);
        }
      if (fixedOpeningLayout) {
        let fieldBase = fieldShapes.at(-1), glassBase = glassShapes.at(-1);
        frames.set(searchBox, frames.get(searchBox).map(({ opacity }, i) => ({ opacity, clipPath: openingClip(fieldBase, fieldShapes[i]) }))), frames.set(faceElement, glassShapes.map((shape) => ({ clipPath: openingClip(glassBase, shape) })));
        for (let el of controls)
          el !== searchBox && frames.set(el, frames.get(el).map(({ width, height, ...placement }) => placement));
      }
      let animations = [...frames].map(([el, keyframes]) => el.animate(keyframes, { duration, fill: "both" }));
      if (!animations.length) return !1;
      let start = document.timeline.currentTime;
      if (Number.isFinite(start)) for (let run2 of animations) run2.startTime = start;
      let run = { animations, finished: !1, fixedOpeningLayout };
      return nativeSearch = run, animations[0].onfinish = () => {
        nativeSearch === run && (run.finished = !0, request());
      }, !0;
    }
    function commitNativeSearch() {
      nativeSearch?.finished && stopNativeSearch();
    }
    function selectionTo(on) {
      s && (stopNativeSearch(), selection.to(Number(on), { duration: reduce.matches ? 0 : s.activeTime, mode: "spring", elastic: s.activeElastic, damp: s.activeDamp, over: 9 }), request());
    }
    function tick(delta) {
      for (let state of Object.values(presses))
        state.down && s.pressEnabled && (state.time += delta, state.time >= s.pressDelay && (s.pressHold || state.time <= s.pressDelay + s.pressIn) ? state.motion.target !== 1 && state.motion.to(1, { duration: reduce.matches ? 0 : s.pressIn, mode: "ease" }) : !s.pressHold && state.time >= s.pressDelay + s.pressIn && state.motion.target === 1 && state.motion.to(0, { duration: reduce.matches ? 0 : s.pressOut, mode: "spring", elastic: s.pressElastic, damp: s.pressDamp, over: s.pressOver })), state.motion.advance(delta);
      search.advance(delta), selection.advance(delta), pinned.advance(delta), search.moving || (fieldCollapseStart = null), !search.moving && closingScroll !== null && (scrollContainer() === closingScroll.container && Math.abs(getScrollTop() - closingScroll.top) > 2 && scrollTo(closingScroll.top), closingScroll = null);
    }
    function setPinned(value) {
      let target = s.sticky ? clamp(value) : 0;
      Math.abs(target - pinned.target) > 9e-3 && pinned.to(target, { duration: reduce.matches ? 0 : target > pinned.target ? s.stickyIn : s.stickyOut, mode: "ease" });
    }
    function draw() {
      if (!s || !screen.classList.contains("is-active")) {
        for (let el of [...faces, union, ...Object.values(per)]) hide(el);
        return;
      }
      let w = viewport || toolbar.parentElement.clientWidth, p = clamp(capture?.value ?? search.value), active = clamp(selection.value), compact = pinned.value, settledSearch = search.target === 1, fixed = s.sticky && !(p > 0.01 && s.stickySearch === "release");
      if (!capture && toolbar.dataset.sticky !== String(fixed) && (toolbar.dataset.sticky = String(fixed)), !capture && toolbar.dataset.narrow !== s.compact && (toolbar.dataset.narrow = s.compact), !capture && !(collapseSearchField && p === 1)) {
        let measuredTop = nodes.pinAnchor ? nodes.pinAnchor.getBoundingClientRect().top : toolbar.previousElementSibling?.getBoundingClientRect().bottom ?? 0, top = nodes.pinAnchor ? (Number.parseFloat(getComputedStyle(nodes.pinAnchor).scrollMarginTop) || 0) + (scrollContainer() === nodes.source ? nodes.source.getBoundingClientRect().top : 0) : Number.parseFloat(getComputedStyle(toolbar).top) || 0;
        setPinned((top - measuredTop - s.stickyStart) / Math.max(1, s.stickyBlend));
      }
      let normalMargin = mix(s.margin, s.stickyMargin, compact), normalW = Math.max(100, Math.min(w - normalMargin * 2, mix(
        s.widthMode === "fixed" ? s.fixedWidth : s.widthMode === "percent" ? w * s.widthPercent / 100 : w,
        s.stickyWidth || w,
        compact
      ))), expandedW = Math.max(100, Math.min(w - s.openMargin * 2, s.stickySearch === "compact" && fixed ? normalW : s.openWidth || w)), pad = mix(s.padding, s.stickyPadding, compact), gap = mix(s.itemGap, s.stickyGap, compact), normalH = mix(s.barHeight, s.stickyHeight, compact), openH = Math.max(s.openHeight, s.inputHeight + s.rowGap + 30), h = mix(normalH, openH, searchPhase(p, "height")), centerW = mix(normalW, expandedW, searchPhase(p, "width")), originShift = s.searchAnchor * p - (h - normalH) * (s.searchDirection === "up" ? 1 : s.searchDirection === "center" ? 0.5 : 0), reservedHeight = search.moving ? openH : h, listOffset = h - reservedHeight;
      styles(screen, {
        "--lt-sticky-top": "calc(var(--lt-safe-top) + " + px(s.stickyTop) + ")",
        "--lt-bar-height": px(reservedHeight),
        "--lt-toolbar-gap": px(s.marginY)
      }), styles(toolbar, { "--lt-sticky-top": px(s.stickyTop), "--lt-margin-y": px(s.marginY), height: px(reservedHeight) });
      for (let panel of listPanels) styles(panel, { translate: listOffset ? "0 " + px(listOffset) : "" });
      styles(stage, { width: px(w), height: px(h), transform: originShift ? "translateY(" + px(originShift) + ")" : "" });
      let looks = Object.fromEntries(Object.keys(btns).map((name) => [name, styleFor(s, name)]));
      s.compact === "icons" && w < 350 && (looks.filter.content = "icon", looks.select.content = "icon"), s.normalSelect === "icon" && (looks.select.content = "icon");
      let countText = count.textContent.trim();
      if (!capture && (countText !== observedCount || measureCount)) {
        let countNumber = Number(countText.replace(/[^\d]/g, "")), displayed = (s.countFormat === "shown" ? "\u8868\u793A " : "") + (s.countFormat === "plain" ? String(countNumber) : countFormat.format(countNumber));
        styles(countHolder, {
          "--lt-count-size": px(s.countSize),
          "--lt-count-weight": s.countWeight,
          "--lt-count-color": s.countColor,
          "--lt-count-pad": px(s.countPad),
          "--lt-unit-gap": px(s.unitGap)
        });
        let next = displayed + "\u4EF6";
        next !== countMarkup && (countView.innerHTML = "<b>" + displayed + "</b><span>\u4EF6</span>", observedCount !== void 0 && !reduce.matches && s.countMotion !== "none" && countView.animate(s.countMotion === "roll" ? [{ opacity: 0.62, transform: "translateY(5px)" }, { opacity: 1, transform: "none" }] : [{ opacity: 0.62 }, { opacity: 1 }], { duration: 180 }), countMarkup = next), countWidth = Math.max(30, Math.ceil(countView.getBoundingClientRect().width) + s.countPad * 2 + 2), observedCount = countText, measureCount = !1;
      }
      let countProfile = { w: countWidth, h: Math.max(28, s.countSize + 11), x: 0, y: s.countY, r: 16 }, selecting = selection.target === 1, selectText = selecting ? s.activeSelect === "clear" ? "\u89E3\u9664" : "\u5B8C\u4E86" : "\u9078\u629E", selectIcon = selecting ? s.activeIcon : looks.select.icon, baseSelectWidth = widthOf(looks.select, "\u9078\u629E");
      looks.select.height = mix(looks.select.height, s.activeHeight, active), looks.select.radius = mix(looks.select.radius, s.activeRadius, active), looks.select.iconSize = mix(looks.select.iconSize, s.activeIconSize, active), looks.select.textSize = mix(looks.select.textSize, s.activeTextSize, active), looks.select.weight = mix(looks.select.weight, s.activeWeight, active), looks.select.textColor = selecting ? s.activeTextColor : s.normalSelectColor, selecting && (looks.select.shape = s.activeShape, looks.select.color = s.activeFill, looks.select.background = s.activeBackground, s.activeSelect === "icon" ? looks.select.content = "icon" : s.normalSelect === "icon" && (looks.select.content = "text"));
      let profiles = { count: countProfile };
      for (let name of Object.keys(looks)) {
        let b = looks[name], text = name === "select" ? selectText : names[name], weight = name === "select" ? mix(baseSelectWidth, s.activeWidth || widthOf(b, text), active) : widthOf(b, text), height = Math.min(Math.max(28, normalH - s.paddingY * 2), b.height);
        b.r = radius(b.shape, height, weight, b.radius), profiles[name] = { w: Math.max(44, weight), visualWidth: Math.max(28, weight), h: height, x: b.x, y: b.y, r: b.r };
      }
      let closed = layoutRow(s.order, profiles, s, normalW, normalH, pad, gap), bottomProfiles = { ...profiles, filter: { ...profiles.filter, h: s.openFilterSize }, select: { ...profiles.select, h: s.openSelectSize } }, topY = Math.max(0, (openH - s.inputHeight - s.rowGap - Math.max(36, s.openFilterSize, s.openSelectSize)) / 2), bottomY = topY + s.inputHeight + s.rowGap, openRow = layoutRow(
        s.order.filter((k) => k !== "search"),
        bottomProfiles,
        s,
        expandedW,
        Math.max(24, openH - bottomY),
        s.rowBottomPad,
        gap
      ), final = {};
      for (let key of ["count", "filter", "select"]) {
        let r = openRow[key];
        final[key] = box(r.x + s["open" + key[0].toUpperCase() + key.slice(1) + "X"], r.y + bottomY, r.w, r.h, r.r);
      }
      let maxInput = Math.max(60, expandedW - s.rowTopPad * 2 - s.closeWidth - s.closeGap), inputW = Math.min(maxInput, s.inputWidthMode === "fixed" ? s.inputWidth : s.inputWidthMode === "percent" ? expandedW * s.inputPercent / 100 : maxInput), closeLeft = s.closeSide === "start", inputEnd = box(closeLeft ? s.rowTopPad + s.closeWidth + s.closeGap : s.rowTopPad, topY, inputW, s.inputHeight, s.inputRadius), closeEnd = box(
        closeLeft ? s.rowTopPad : inputEnd.x + inputEnd.w + s.closeGap,
        topY + (s.inputHeight - s.closeHeight) / 2,
        s.closeWidth,
        s.closeHeight,
        radius(s.closeShape, s.closeHeight, s.closeWidth, 12)
      ), clearLeft = s.clearPosition === "start", current = {};
      for (let key of ["count", "filter", "select"]) current[key] = interpolate(closed[key], final[key], searchPhase(p, key));
      let widthProgress = searchPhase(p, "width"), searchGeometry = interpolate(closed.search, inputEnd, widthProgress);
      searchGeometry.h = mix(closed.search.h, inputEnd.h, searchPhase(p, "inputHeight")), searchGeometry.r = mix(closed.search.r, inputEnd.r, searchPhase(p, "radius")), current.search = searchGeometry;
      for (let r of Object.values(current)) r.x += (w - centerW) / 2;
      let origin = (w - centerW) / 2, expandedOrigin = (w - expandedW) / 2, field = { ...searchGeometry }, fieldAlpha = p > 0 || settledSearch ? 1 : 0;
      if (collapseSearchField) {
        let endRight = inputEnd.x + inputEnd.w, widthAt = (progress2) => {
          let left = mix(closed.search.x, inputEnd.x, progress2), right = mix(closed.search.x + closed.search.w, endRight, 1 - (1 - progress2) ** 3);
          return Math.max(2, right - left);
        };
        field.w = widthAt(widthProgress);
        let anchorProgress = searchPhase(Math.max(p, fieldCollapseStart ?? 0), "width");
        if (field.x = expandedOrigin + endRight - widthAt(anchorProgress), fieldAlpha = phase(p, 0, 42), fieldCollapseStart > 0 && p < fieldCollapseStart) {
          let fade = phase(p / fieldCollapseStart, 38, 90);
          fieldAlpha *= fade * fade * (3 - 2 * fade);
        }
      }
      s.compact === "scroll" && styles(stage, { width: px(Math.max(w, origin + Math.max(...Object.values(current).map((r) => r.x + r.w)) + pad)) });
      let targetRadius = mix(s.pill ? normalH / 2 : mix(s.radius, s.stickyRadius, compact), s.openRadius, searchPhase(p, "radius")), outer = box(origin, 0, centerW, h, targetRadius), progress = selection.value, selectPulse = 4 * clamp(progress) * clamp(1 - progress), pressFaces = {}, includeCount = s.countPosition === "inside" || s.countPosition === "auto" && ["unified", "selection"].includes(s.layout), members = groupsFor(s, includeCount);
      if (s.countPosition === "inside" && !members.some((g) => g.includes("count"))) {
        let next = s.order.slice(s.order.indexOf("count") + 1).find((k) => members.some((g) => g.includes(k)));
        (members.find((g) => g.includes(next)) || members[0])?.push("count");
      }
      !includeCount && s.countGlass && members.push(["count"]);
      for (let [name, el] of Object.entries(btns)) {
        let b = looks[name], raw = current[name], q = presses[name].motion.value, scale = name === "select" && s.activeMotion === "shape" ? 1 + selectPulse * (s.activeScale / 100 - 1) : 1, sx = scale * (1 + q * (s.pressScale * s.pressX / 1e4 - 1)), sy = scale * (1 + q * (s.pressScale * s.pressY / 1e4 - 1)), visualW = mix(Math.min(raw.w, profiles[name].visualWidth), raw.w, name === "search" ? p : 0), ww = Math.max(4, visualW * sx + s.pressGrowth * q), hh = Math.max(4, raw.h * sy + s.pressGrowth * q), pressRect = box(raw.x + (raw.w - ww) / 2, raw.y + (raw.h - hh) / 2, ww, hh, raw.r + s.pressRadius * q), isSearch = name === "search";
        place(el, pressRect, isSearch ? 1 - p : 1);
        let labelText = name === "select" ? selectText : names[name];
        if (!capture && name === "select" && el.getAttribute("aria-label") !== labelText && el.setAttribute("aria-label", labelText), isSearch)
          html(el, b.content === "icon" ? "" : "<span>" + names.search + "</span>");
        else {
          let alpha = name === "select" && s.activeMotion === "fade" ? 1 - selectPulse * 0.6 : 1, move = name === "select" && s.activeMotion === "slide" ? (selecting ? 1 : -1) * selectPulse * 6 : 0;
          styles(el, { "--lt-state-opacity": alpha, "--lt-state-y": px(move) }), html(el, label(b.content, name === "select" ? selectIcon : b.icon, labelText));
        }
        buttonPaint(el, { ...b, r: pressRect.r }, s.pressContent ? 1 + q * (s.pressScale * s.pressContentScale / 1e4 - 1) : 1), isSearch && styles(el, { "--lt-search-text-shift": b.content === "both" ? px(b.iconSize / 2 + b.gap) : "0px" }), styles(el, {
          "--lt-press-shine": Math.max(0, q * s.pressGloss / 100 + (name === "select" ? selectPulse * s.activeGloss / 100 : 0)),
          "--lt-press-filter": q && s.pressLight ? "brightness(" + (1 + q * s.pressLight / 100) + ")" : ""
        }), pressFaces[name] = { rect: pressRect, shine: q * s.pressGloss + (name === "select" ? selectPulse * s.activeGloss : 0), brightness: q * s.pressLight };
        let independent = members.some((g) => g.length === 1 && g[0] === name);
        face(per[name], name, b.background === "glass" && !independent && (name !== "search" || p === 0) ? pressRect : null, pressFaces[name]);
      }
      let near = closed.search, end = mix(near.x + near.w / 2, inputEnd.x + s.inputPad + s.searchIcon / 2 + s.searchIconX, searchPhase(p, "icon")), iconSize = mix(looks.search.iconSize, s.searchIcon, searchPhase(p, "icon")) * (s.pressContent ? 1 + presses.search.motion.value * (s.pressScale * s.pressContentScale / 1e4 - 1) : 1), iconY = mix(near.y + near.h / 2, inputEnd.y + inputEnd.h / 2, searchPhase(p, "icon")), roleIcon = looks.search.content !== "text" || p > 0, roleShift = !p && looks.search.content === "both" ? -9 : 0;
      place(movingIcon, box(origin + end - iconSize / 2 + roleShift, iconY - iconSize / 2, iconSize, iconSize), roleIcon ? 1 : 0), html(movingIcon, icon(p > 0 ? "search" : looks.search.icon)), styles(movingIcon, { color: looks.search.iconColor, "--lt-stroke": looks.search.stroke }), place(countHolder, current.count);
      let cp = searchPhase(p, "close"), closeRect = { ...closeEnd, x: collapseSearchField ? expandedOrigin + closeEnd.x : origin + mix(inputEnd.x + inputEnd.w - 18, closeEnd.x, cp) }, closeSpace = closeLeft ? field.x - closeRect.x - closeRect.w : closeRect.x - field.x - field.w, closeAlpha = collapseSearchField ? cp * clamp(1 - (s.closeGap - closeSpace) / Math.max(1, s.closeGap)) : cp;
      place(close, closeRect, closeAlpha), html(close, label(s.closeContent, "close", "\u9589\u3058\u308B")), styles(close, { "--lt-button-radius": px(closeEnd.r), "--lt-button-bg": "rgba(132,175,217,.19)" }), capture?.field?.(field), place(searchBox, field, fieldAlpha);
      let inputKind = s.inputBackground, inputInk = s.theme === "dark" ? "color-mix(in srgb, " + s.inputColor + " 35%, #e5f0fb)" : s.inputColor, placeholderInk = s.theme === "dark" ? "color-mix(in srgb, " + s.placeholderColor + " 35%, #bfcee0)" : s.placeholderColor;
      styles(searchBox, {
        "--lt-input-r": px(searchGeometry.r),
        "--lt-input-bg": inputKind === "solid" ? "rgba(215,234,252,.65)" : inputKind === "highlight" ? "rgba(190,218,243,.42)" : "transparent",
        "--lt-input-border": s.inputBorder ? px(s.inputBorderWidth) : "0px",
        "--lt-input-size": px(s.inputSize),
        "--lt-input-weight": s.inputWeight,
        "--lt-input-ink": "color-mix(in srgb, " + inputInk + " " + 100 * searchPhase(p, "text") + "%, transparent)",
        "--lt-placeholder-ink": "color-mix(in srgb, " + placeholderInk + " " + 100 * searchPhase(p, "placeholder") + "%, transparent)",
        "--lt-placeholder-size": px(s.placeholderSize),
        "--lt-input-pad": px(s.inputPad),
        "--lt-input-left": px(s.searchIcon + s.inputPad * 2 + s.searchIconX + (clearLeft ? s.clearSize : 0)),
        "--lt-clear-size": px(s.clearSize),
        "--lt-clear-r": px(radius(s.clearShape, s.clearSize, s.clearSize, 8))
      }), !capture && searchBox.dataset.clear !== (clearLeft ? "start" : "end") && (searchBox.dataset.clear = clearLeft ? "start" : "end"), styles(clear, { left: clearLeft ? px(s.searchIcon + s.inputPad + s.searchIconX + 3) : "", right: clearLeft ? "" : px(s.inputPad / 2) }), face(per.input, "input", inputKind === "glass" && (p > 0 || settledSearch) ? field : null, { shine: hasFocus ? s.focusGloss : 0 });
      let normalGroups = members.map((keys) => {
        if (keys.length === 1 && keys[0] !== "count") return pressFaces[keys[0]].rect;
        let shape = panelBounds(keys.map((key) => current[key]), pad, normalH);
        if (keys.length === 1 && keys[0] === "count") return { ...current.count, r: targetRadius };
        if (s.searchMode === "individual" && p > 0) {
          let bottom = extent(keys.filter((key) => key !== "search").map((key) => current[key]), pad);
          if (Number.isFinite(bottom.x)) return { ...interpolate(shape, bottom, p), r: targetRadius };
        }
        return { ...shape, r: targetRadius };
      });
      if (!capture && s.adapt && !search.moving && performance.now() - lastLight >= 160) {
        lastLight = performance.now();
        let rect = toolbar.getBoundingClientRect(), points = [0.22, 0.52, 0.78].map((fraction) => {
          for (let element of document.elementsFromPoint(rect.x + rect.width * fraction, clamp(rect.y + rect.height * 0.65, 0, innerHeight - 1))) {
            if (toolbar.contains(element)) continue;
            let rgb = getComputedStyle(element).backgroundColor.match(/[\d.]+/g)?.map(Number);
            if (rgb && (rgb[3] ?? 1) > 0.45) return (rgb[0] * 0.213 + rgb[1] * 0.715 + rgb[2] * 0.072) / 255;
          }
          return s.theme === "dark" ? 0.16 : 0.94;
        });
        sampledLight = points.reduce((sum, value) => sum + value, 0) / points.length;
      }
      let ambient = s.adapt ? sampledLight : void 0;
      if (s.searchMode === "unified" && p > 0) {
        let left = (w - normalW) / 2, start = members.length === 1 && members[0].length > 1 ? panelBounds(members[0].map((key) => ({ ...closed[key], x: closed[key].x + left })), pad, normalH) : extent(normalGroups), shell = interpolate(start, outer, searchPhase(p, "width"));
        face(faces[0], "group0", { ...shell, h, r: targetRadius }, { luminance: ambient }), faces.slice(1).forEach((el) => hide(el)), hide(union);
      } else if (s.searchMode === "merge" && p > 0) {
        let travel = merging ? searchPhase(p, "merge") * (s.mergeSpeed / 100) : (1 - searchPhase(1 - p, "split")) * (s.splitSpeed / 100), blend = mix(clamp(travel) * (s.mergeBlend / 100), 1, phase(p, 84, 100)), shapes = normalGroups.map((part) => interpolate(part, outer, blend)), sorted = shapes.slice().sort((a, b) => a.x - b.x), bridges = [];
        for (let i = 1; i < sorted.length; i++) {
          let a = sorted[i - 1], b = sorted[i], separation = Math.max(0, b.x - a.x - a.w);
          if (separation > s.mergeDistance || travel <= 0) continue;
          let strength = clamp(travel) * s.mergeStrength / 100 * (1 - separation / Math.max(1, s.mergeDistance)), thick = Math.max(1, s.mergeThickness * strength), stretch = s.mergeStretch * Math.sin(Math.PI * p) * (1 + s.mergeBounce / 100);
          bridges.push(box(a.x + a.w - 2, normalH / 2 - thick / 2 - stretch / 2, Math.max(4, separation + 4), thick + stretch, s.mergeRadius * strength));
        }
        let around = { ...extent([...shapes, ...bridges]), r: targetRadius }, clip = 'path("' + [...shapes, ...bridges].map((part) => roundedPath(local(part, around))).join(" ") + '")';
        face(union, "fusion", p === 1 ? outer : around, { clip: p === 1 ? "" : clip, shine: s.mergeGloss * Math.sin(Math.PI * p), luminance: ambient }), faces.forEach((el) => hide(el));
      } else
        hide(union), faces.forEach((el, i) => {
          let member = members[i], appearance = member?.length === 1 ? pressFaces[member[0]] : null;
          face(el, "group" + i, normalGroups[i], { ...appearance, luminance: ambient });
        });
    }
    function apply(settings2, materialSettings) {
      stopNativeSearch(), s = { ...settings2, theme: materialSettings.theme, adapt: materialSettings.adapt }, syncInputFocus(), viewport = toolbar.parentElement.clientWidth, measureCount = !0, request();
    }
    return {
      apply,
      draw,
      tick,
      searchTo,
      backdropEntry,
      selectionTo,
      press,
      pin: setPinned,
      playNativeSearch,
      stopNativeSearch,
      commitNativeSearch,
      get searchOpen() {
        return search.target === 1;
      },
      reset() {
        stopNativeSearch(), nativePending = !1, search.jump(0), selection.jump(0), pinned.jump(0), closingScroll = null, entry = null, fieldCollapseStart = null;
        for (let state of Object.values(presses))
          state.motion.jump(0), state.down = !1, state.time = 0;
      },
      get active() {
        return search.moving || selection.moving || pinned.moving || Object.values(presses).some((state) => state.down || state.motion.moving);
      }
    };
  }

  // ui-lab/list-toolbar/renderer/sheet.mjs
  function createSheet(dialog, surface, header, source, glass, request, {
    getScrollTop = () => window.scrollY,
    scrollTo = (top) => window.scrollTo(0, top)
  } = {}) {
    let progress = new Motion(), reduce = matchMedia("(prefers-reduced-motion: reduce)"), handle = document.createElement("span");
    handle.className = "lt-handle", handle.setAttribute("aria-hidden", "true"), header.prepend(handle);
    let close = document.createElement("button");
    close.type = "button", close.className = "lt-sheet-close", close.setAttribute("aria-label", "\u7D5E\u308A\u8FBC\u307F\u3092\u9589\u3058\u308B");
    let scroller = document.createElement("div");
    scroller.className = "lt-sheet-scroll", scroller.append(...surface.children), surface.append(scroller);
    let skin = glassFace(surface, "lt-sheet-glass"), actions = [...dialog.querySelectorAll(".word-list-filter-actions button")], actionFaces = actions.map(() => glassFace(surface, "lt-sheet-action-glass")), closeFace = glassFace(surface, "lt-sheet-action-glass"), body = dialog.querySelector(".word-list-filter-body"), s, session = null, drag = null, abortClose = !1, travel = 103;
    close.addEventListener("click", () => dismiss()), scroller.addEventListener("scroll", request, { passive: !0 });
    let dimensions = () => Math.max(1, surface.offsetHeight), option = (opening) => animation(s, "sheet", opening ? s.sheetIn : s.sheetOut, reduce.matches), renderOffset = () => (1 - progress.value) * travel / 100 * dimensions();
    function retarget(opening) {
      let next = opening ? s.sheetEntry : s.sheetExit;
      progress.value = 1 - (1 - progress.value) * travel / next, progress.velocity *= travel / next, travel = next, progress.to(Number(opening), { ...option(opening), restart: !0 });
    }
    function open(opener, onClose) {
      if (session) {
        abortClose = !1, retarget(!0), request();
        return;
      }
      session = { opener, onClose, scroll: getScrollTop() }, travel = s.sheetEntry, progress.jump(0), dialog.showModal(), document.documentElement.classList.add("lt-sheet-open"), dialog.querySelector("h2").focus({ preventScroll: !0 }), progress.to(1, option(!0)), request();
    }
    function dismiss(apply2 = !1, immediate = !1) {
      session && (abortClose = apply2, drag = null, immediate ? (progress.jump(0), finish(!1)) : (progress.target !== 0 || !progress.moving) && (retarget(!1), request()));
    }
    function finish(restoreFocus = !0) {
      let old = session;
      if (!old) return;
      session = null;
      let apply2 = abortClose;
      abortClose = !1, dialog.close(), document.documentElement.classList.remove("lt-sheet-open"), getScrollTop() !== old.scroll && scrollTo(old.scroll), old.onClose(apply2), restoreFocus && old.opener?.focus({ preventScroll: !0 }), request();
    }
    dialog.addEventListener("click", (e) => {
      if (e.target !== dialog) return;
      e.stopImmediatePropagation();
      let opener = session?.opener?.getBoundingClientRect();
      if (progress.target === 0 && opener && e.clientX >= opener.left && e.clientX <= opener.right && e.clientY >= opener.top && e.clientY <= opener.bottom) {
        open();
        return;
      }
      s.outsideClose && dismiss();
    }, !0), dialog.addEventListener("cancel", (e) => {
      e.preventDefault(), e.stopImmediatePropagation(), dismiss();
    }, !0);
    function canDrag(target) {
      return !s?.sheetDrag || !session || target.closest("button") ? !1 : s.dragZone === "handle" ? handle.contains(target) && !handle.hidden : header.contains(target) ? !0 : s.dragZone === "full" && surface.contains(target) && scroller.scrollTop <= 1;
    }
    function begin(id, y, kind, clock = performance.now()) {
      drag || (drag = { id, kind, start: y, current: y, time: clock, offset: renderOffset(), engaged: !1, velocity: 0 });
    }
    function move(y, allowUp, clock = performance.now()) {
      if (!drag) return !1;
      let raw = y - drag.start;
      if (!drag.engaged && (Math.abs(raw) < s.dragStart || !allowUp && raw <= 0)) return !1;
      let now = clock, step = Math.max(8, now - drag.time);
      drag.velocity = mix(drag.velocity, (y - drag.current) * 1e3 / step, 0.67), drag.current = y, drag.time = now, drag.engaged = !0;
      let d = raw >= 0 ? raw * (1 - s.dragResistance / 120) : raw * (1 - s.dragUp / 100), offset = drag.offset + d * s.dragFollow / 100, height = dimensions();
      return progress.jump(clamp(1 - offset / (height * travel / 100), 0, 1.24)), request(), !0;
    }
    function end(cancelled, clock = performance.now()) {
      if (!drag) return;
      let current = drag;
      if (drag = null, !current.engaged) return;
      let velocity = clock - current.time > 100 ? 0 : current.velocity;
      !cancelled && dragDismiss(current.current - current.start, velocity, s) ? (progress.velocity = -Math.max(0, velocity) / dimensions(), dismiss()) : (progress.velocity = -velocity / dimensions(), progress.to(1, { duration: reduce.matches ? 0 : s.dragReturn, mode: "spring", elastic: s.dragElastic, damp: s.dragDamp, over: s.sheetOver }), request());
    }
    dialog.addEventListener("pointerdown", (e) => {
      surface.contains(e.target) && (header.contains(e.target) && !e.target.closest("button") && e.stopPropagation(), !(!canDrag(e.target) || e.button !== 0 || !e.isPrimary) && (e.pointerType === "touch" && !header.contains(e.target) || (begin(e.pointerId, e.clientY, "pointer"), surface.setPointerCapture(e.pointerId))));
    }, !0), dialog.addEventListener("pointermove", (e) => {
      drag?.id !== e.pointerId || drag.kind !== "pointer" || move(e.clientY, !0);
    }, !0);
    for (let event of ["pointerup", "pointercancel", "lostpointercapture"]) dialog.addEventListener(event, (e) => {
      drag?.id !== e.pointerId || drag.kind !== "pointer" || end(event !== "pointerup");
    }, !0);
    scroller.addEventListener("touchstart", (e) => {
      e.touches.length !== 1 || header.contains(e.target) || !canDrag(e.target) || begin(e.touches[0].identifier, e.touches[0].clientY, "touch");
    }, { passive: !0 }), scroller.addEventListener("touchmove", (e) => {
      if (drag?.kind !== "touch") return;
      let touch = Array.from(e.changedTouches).find((t) => t.identifier === drag.id);
      touch && scroller.scrollTop <= 1 && move(touch.clientY, !1) && e.cancelable && e.preventDefault();
    }, { passive: !1 });
    for (let type of ["touchend", "touchcancel"]) scroller.addEventListener(type, (e) => {
      drag?.kind === "touch" && Array.from(e.changedTouches).some((t) => t.identifier === drag.id) && end(type === "touchcancel");
    }, { passive: !0 });
    function tick(dt) {
      progress.advance(dt), session && !drag && !progress.moving && progress.target === 0 && finish();
    }
    function apply(settings2) {
      s = settings2;
      let floating = s.sheetLayout === "floating", dark = s.theme === "dark", shapeRadius = (shape, value) => px(shape === "rounded" ? 11 : Math.round(value / 2));
      dialog.dataset.ltFill = s.sheetFill, dialog.dataset.ltDark = String(dark), dialog.dataset.ltHeader = String(s.sheetHeaderFixed), dialog.dataset.ltFooter = String(s.actionFixed), dialog.dataset.ltCheck = String(s.optionCheck), dialog.dataset.ltDivider = String(s.optionDivider), dialog.dataset.ltActionFill = s.actionBackground, close.dataset.ltFill = s.sheetCloseBackground, s.sheetClose === "none" ? close.remove() : (close.parentElement || header.append(close), close.innerHTML = label(s.sheetClose, "close", "\u9589\u3058\u308B")), handle.hidden = !s.handle, actions.forEach((element, i) => {
        let title = element.dataset.sheetActionLabel || (i === 0 ? "\u30AF\u30EA\u30A2" : "\u9069\u7528");
        element.setAttribute("aria-label", title), element.innerHTML = label(s.actionContent, i === 0 ? "close" : "check", title);
      });
      let tinted = (color2, ink) => dark ? "color-mix(in srgb, " + color2 + " 27%, " + ink + ")" : color2;
      paintStyles(dialog, {
        "--lt-sheet-height": s.sheetAuto ? "auto" : s.sheetHeight + "%",
        "--lt-sheet-limit": s.sheetHeight + "%",
        "--lt-sheet-margin": px(floating ? s.sheetMargin : 0),
        "--lt-sheet-bottom": px(floating ? s.sheetBottom : 0),
        "--lt-sheet-top": px(s.sheetTop),
        "--lt-sheet-safe": floating ? "var(--lt-safe-bottom)" : "0px",
        "--lt-sheet-padding": floating ? "0px" : "var(--lt-safe-bottom)",
        "--lt-sheet-radius": px(s.sheetTopRadius) + " " + px(s.sheetTopRadius) + " " + px(floating ? s.sheetBottomRadius : 0) + " " + px(floating ? s.sheetBottomRadius : 0),
        "--lt-sheet-color": "color-mix(in srgb, " + tinted(s.sheetColor, "#152438") + " " + s.sheetAlpha + "%, transparent)",
        "--lt-sheet-border": s.sheetBorder ? "1px" : "0px",
        "--lt-handle-w": px(s.handleWidth),
        "--lt-handle-h": px(s.handleHeight),
        "--lt-handle-r": px(s.handleRadius),
        "--lt-handle-color": s.handleColor,
        "--lt-handle-gap": px(s.handleMargin),
        "--lt-title-size": px(s.sheetTitleSize),
        "--lt-title-weight": s.sheetTitleWeight,
        "--lt-title-color": dark ? "#deedff" : s.sheetTitleColor,
        "--lt-title-align": s.sheetTitleAlign === "start" ? "left" : s.sheetTitleAlign === "end" ? "right" : "center",
        "--lt-title-pad": px(s.sheetTitlePad),
        "--lt-sheet-close-size": px(s.sheetCloseSize),
        "--lt-sheet-close-r": shapeRadius(s.sheetCloseShape, s.sheetCloseSize),
        "--lt-option-height": px(s.optionHeight),
        "--lt-option-gap": px(s.optionGap),
        "--lt-group-gap": px(s.groupGap),
        "--lt-option-r": px(s.optionRadius),
        "--lt-option-pad": px(s.optionPad),
        "--lt-option-size": px(s.optionSize),
        "--lt-option-weight": s.optionWeight,
        "--lt-option-color": dark ? "#e0efff" : s.optionColor,
        "--lt-option-active": tinted(s.optionActive, "#28578c"),
        "--lt-check-size": px(s.optionCheckSize),
        "--lt-check-color": s.optionCheckColor,
        "--lt-option-timing": (reduce.matches ? 0 : s.optionMotion) + "ms",
        "--lt-action-height": px(s.actionHeight),
        "--lt-action-width": s.actionWidth ? px(s.actionWidth) : "auto",
        "--lt-action-flex": s.actionWidth === 0 && s.actionAlign === "between" ? "1" : "0 1 auto",
        "--lt-action-r": shapeRadius(s.actionShape, s.actionHeight),
        "--lt-action-align": s.actionAlign === "between" ? "space-between" : s.actionAlign,
        "--lt-action-gap": px(s.actionGap),
        "--lt-action-size": px(s.actionSize),
        "--lt-action-weight": s.actionWeight,
        "--lt-action-color": dark ? "#dfefff" : s.actionColor,
        "--lt-action-press": s.actionPress / 100,
        "--lt-action-disabled": s.actionDisabled / 100
      }), request();
    }
    function draw() {
      if (!session || !s) {
        [skin, ...actionFaces, closeFace].forEach((el) => el.hidden = !0), source.style.removeProperty("scale"), source.style.removeProperty("translate"), source.style.removeProperty("clip-path");
        return;
      }
      let p = clamp(progress.value), shade = phase(p, s.shadeTimeStart, s.shadeTimeEnd), blur = phase(p, s.blurTimeStart, s.blurTimeEnd), scale = phase(p, s.scaleTimeStart, s.scaleTimeEnd), shadeLink = s.sheetShadeLink / 100 * (drag?.engaged ? s.dragShade / 100 : 1);
      paintStyles(dialog, {
        "--lt-shade": s.shade / 100 * mix(Math.min(1, p * 2), shade, shadeLink),
        "--lt-shade-blur": px(s.shadeBlur * blur),
        "--lt-sheet-offset": px(renderOffset()),
        "--lt-sheet-content": phase(p, s.sheetContentTime, 100)
      }), s.backScale ? paintStyles(source, {
        scale: mix(1, s.backScaleValue / 100, scale),
        translate: "0 " + px(s.backY * scale),
        "clip-path": "inset(0 round " + px(s.backRadius * scale) + ")"
      }) : (source.style.removeProperty("scale"), source.style.removeProperty("translate"), source.style.removeProperty("clip-path"));
      let r = surface.getBoundingClientRect();
      glass.face(skin, "sheet", s.sheetFill === "glass" ? { x: 0, y: 0, w: r.width, h: r.height, r: s.sheetTopRadius } : null);
      let localBox = (el, radius2) => {
        let b = el.getBoundingClientRect();
        return !b.width || !b.height || b.bottom < r.top || b.top > r.bottom ? null : { x: b.x - r.x, y: b.y - r.y, w: b.width, h: b.height, r: radius2 };
      };
      for (let [i, el] of actions.entries()) glass.face(
        actionFaces[i],
        "sheet-action" + i,
        s.actionBackground === "glass" ? localBox(el, s.actionShape === "rounded" ? 11 : s.actionHeight / 2) : null
      );
      glass.face(closeFace, "sheet-close", close.isConnected && s.sheetCloseBackground === "glass" ? localBox(close, s.sheetCloseShape === "rounded" ? 11 : s.sheetCloseSize / 2) : null);
    }
    return {
      open,
      dismiss,
      apply,
      draw,
      tick,
      reset() {
        progress.jump(0), drag = null;
      },
      get isOpen() {
        return !!session;
      },
      get closing() {
        return session && progress.target === 0;
      },
      get active() {
        return progress.moving;
      },
      replayDrag(y, action, time) {
        action === "start" ? begin(-1, 0, "replay", time) : action === "move" ? move(y, !0, time) : end(action === "cancel", time);
      }
    };
  }

  // ui-lab/list-toolbar/renderer/production.mjs
  function mountListToolbar(nodes, settings2, sharedSettings) {
    if (!window.PointerEvent || !window.ResizeObserver || !window.HTMLDialogElement?.prototype.showModal) return null;
    let { screen, source, dialog, surface, dragArea, toolbar: bar } = nodes, anchor2 = document.createElement("div");
    anchor2.className = "lt-toolbar-anchor";
    let slot = document.createElement("div");
    slot.className = "lt-toolbar-slot", bar.before(anchor2, slot), slot.append(bar);
    let host = document.createElement("div");
    host.id = "lt-optics-host", host.setAttribute("aria-hidden", "true"), document.body.append(host), nodes.toolbar.setAttribute("data-lab-backdrop-exclude", ""), dialog.setAttribute("data-lab-backdrop-exclude", "");
    let glass = createMaterial(host, source, request, { livePageBackdrop: !0, brightnessOffset: productionGlassBrightnessOffset }), toolbar = createToolbar({ ...nodes, pinAnchor: anchor2 }, glass, request, { collapseSearchField: !0 }), sheet = createSheet(dialog, surface, dragArea, source, glass, request, nodes), frame = 0, last = 0, configured = !1, sampledView = "", renderedWidth = 0, pinAt = 1 / 0, pinFrame = 0, visualViewport = window.visualViewport, readScrollTop = nodes.getScrollTop ?? (() => window.scrollY), usesKeyboardScroller = () => document.body.classList.contains("word-list-keyboard-scroll"), keyboardScroller = usesKeyboardScroller(), useNativeSearch = settings2.layout === "unified" && settings2.searchMode === "unified" && settings2.inputBackground !== "glass" && settings2.searchEase === "ease" && settings2.stickySearch === "together";
    document.body.classList.add("lt-toolbar-active"), document.body.classList.toggle("lt-dark", sharedSettings.theme === "dark"), toolbar.apply(settings2, sharedSettings), sheet.apply({ ...settings2, theme: sharedSettings.theme });
    function isVisible() {
      return screen.classList.contains("is-active") || sheet.isOpen;
    }
    function request() {
      !frame && !document.hidden && isVisible() && (frame = requestAnimationFrame(draw));
    }
    function searchView() {
      return [scrollX, scrollY, innerWidth].join("/");
    }
    function playSearch() {
      if (!configured) return !1;
      let sampled = glass.usesSampled(), ready = useNativeSearch && screen.classList.contains("is-active") && !sheet.isOpen && (sampled ? searchView() === sampledView : innerWidth === renderedWidth);
      return toolbar.playNativeSearch(ready, () => {
        glass.begin(sampled), toolbar.draw();
      }, sampled);
    }
    function syncPin() {
      let pinned = bar.hasAttribute("data-lt-fixed"), pastSlot = readScrollTop() >= pinAt + (pinned ? 0 : 2);
      bar.toggleAttribute("data-lt-fixed", screen.classList.contains("is-active") && bar.dataset.sticky !== "false" && pastSlot);
    }
    function measurePin() {
      pinFrame || !screen.classList.contains("is-active") || (pinFrame = requestAnimationFrame(() => {
        if (pinFrame = 0, !screen.classList.contains("is-active")) return;
        let rect = slot.getBoundingClientRect(), inset = Number.parseFloat(getComputedStyle(slot).scrollMarginTop) || 0, container = nodes.getScrollContainer?.() ?? document.scrollingElement, viewportTop = container === source ? source.getBoundingClientRect().top : 0, stickyAt = readScrollTop() + anchor2.getBoundingClientRect().top - viewportTop - inset, max = container.scrollHeight - container.clientHeight;
        pinAt = Math.max(stickyAt, Math.min(stickyAt + rect.height, max - 2)), bar.style.setProperty("--lt-fixed-left", rect.left + "px"), bar.style.setProperty("--lt-fixed-width", rect.width + "px"), syncPin();
      }));
    }
    function onScroll() {
      !pinFrame && keyboardScroller === usesKeyboardScroller() && syncPin(), (!toolbar.searchOpen || sheet.isOpen || glass.usesSampled()) && request();
    }
    function draw(now) {
      if (frame = 0, !isVisible()) {
        last = 0, sampledView = "", renderedWidth = 0, toolbar.stopNativeSearch();
        return;
      }
      if (configured || (glass.configure(sharedSettings), configured = !0), playSearch()) {
        last = 0;
        return;
      }
      let elapsed = last ? Math.min(100, now - last) : 16;
      last = now, toolbar.tick(elapsed), sheet.tick(elapsed), glass.begin(), toolbar.draw(), pinFrame || syncPin(), toolbar.commitNativeSearch(), sheet.draw(), glass.render(toolbar.backdropEntry()), sampledView = searchView(), renderedWidth = innerWidth, toolbar.active || sheet.active ? request() : last = 0;
    }
    new MutationObserver(() => {
      isVisible() || (sampledView = "", renderedWidth = 0, pinAt = 1 / 0, syncPin(), toolbar.stopNativeSearch()), measurePin(), request();
    }).observe(screen, { attributes: !0, attributeFilter: ["class"] }), new MutationObserver(() => {
      let locked = usesKeyboardScroller();
      locked !== keyboardScroller && (keyboardScroller = locked, measurePin());
    }).observe(document.body, { attributes: !0, attributeFilter: ["class"] });
    let pinObserver = new ResizeObserver(measurePin);
    return pinObserver.observe(screen), pinObserver.observe(slot), anchor2.previousElementSibling && pinObserver.observe(anchor2.previousElementSibling), window.addEventListener("scroll", onScroll, { passive: !0 }), source.addEventListener("scroll", onScroll, { passive: !0 }), window.addEventListener("resize", () => {
      measurePin(), request();
    }, { passive: !0 }), visualViewport?.addEventListener("resize", () => {
      isVisible() && (dialog.style.setProperty("--lt-visual-height", visualViewport.height + "px"), (!toolbar.searchOpen || sheet.isOpen || glass.usesSampled()) && request());
    }), document.addEventListener("visibilitychange", () => {
      document.hidden ? (cancelAnimationFrame(frame), cancelAnimationFrame(pinFrame), frame = last = 0, pinFrame = 0, sampledView = "", renderedWidth = 0, toolbar.stopNativeSearch()) : (measurePin(), request());
    }), { sheet, searchTo(open) {
      toolbar.searchTo(open), document.hidden || playSearch();
    }, selectionTo: toolbar.selectionTo, focusOnOpen: settings2.focusMode === "tap" };
  }

  // worddeck-list-toolbar.mjs
  var settings = {
    layout: "unified",
    barHeight: 60,
    widthMode: "auto",
    fixedWidth: 360,
    widthPercent: 100,
    margin: 0,
    marginY: 2,
    pill: !0,
    radius: 24,
    padding: 8,
    paddingY: 6,
    itemGap: 3,
    glassGap: 6,
    order: [
      "count",
      "filter",
      "select",
      "search"
    ],
    countGap: 5,
    justify: "between",
    vertical: "center",
    compact: "shrink",
    countSize: 13,
    countWeight: 760,
    countColor: "#31516d",
    countPad: 3,
    countY: 0,
    unitGap: 1,
    countPosition: "auto",
    countGlass: !1,
    countFormat: "grouped",
    countMotion: "fade",
    commonshape: "capsule",
    commonwidth: 0,
    commonheight: 44,
    commonradius: 40,
    commonpadX: 9,
    commonpadY: 3,
    commonx: 0,
    commony: 0,
    commonplacement: "auto",
    commoncontent: "both",
    commonicon: "search",
    commoniconSize: 19,
    commonstroke: 1.7,
    commoniconColor: "#174c80",
    commontextSize: 13,
    commonweight: 750,
    commontextColor: "#173d65",
    commongap: 4,
    commondirection: "row",
    commonalign: "center",
    commonbackground: "none",
    commonborder: !1,
    commonborderWidth: 1,
    commoncolor: "#dceeff",
    commonalpha: 75,
    commonactive: "#d3e8ff",
    commondisabled: 59,
    searchCustom: !1,
    searchshape: "capsule",
    searchwidth: 0,
    searchheight: 44,
    searchradius: 14,
    searchpadX: 9,
    searchpadY: 3,
    searchx: 0,
    searchy: 0,
    searchplacement: "auto",
    searchcontent: "icon",
    searchicon: "search",
    searchiconSize: 19,
    searchstroke: 1.7,
    searchiconColor: "#174c80",
    searchtextSize: 13,
    searchweight: 750,
    searchtextColor: "#173d65",
    searchgap: 4,
    searchdirection: "row",
    searchalign: "center",
    searchbackground: "none",
    searchborder: !1,
    searchborderWidth: 1,
    searchcolor: "#dceeff",
    searchalpha: 75,
    searchactive: "#d3e8ff",
    searchdisabled: 45,
    filterCustom: !1,
    filtershape: "capsule",
    filterwidth: 0,
    filterheight: 44,
    filterradius: 14,
    filterpadX: 9,
    filterpadY: 3,
    filterx: 0,
    filtery: 0,
    filterplacement: "auto",
    filtercontent: "both",
    filtericon: "filter",
    filtericonSize: 19,
    filterstroke: 1.7,
    filtericonColor: "#174c80",
    filtertextSize: 13,
    filterweight: 750,
    filtertextColor: "#173d65",
    filtergap: 4,
    filterdirection: "row",
    filteralign: "center",
    filterbackground: "none",
    filterborder: !1,
    filterborderWidth: 1,
    filtercolor: "#dceeff",
    filteralpha: 75,
    filteractive: "#d3e8ff",
    filterdisabled: 45,
    selectCustom: !1,
    selectshape: "capsule",
    selectwidth: 0,
    selectheight: 44,
    selectradius: 14,
    selectpadX: 9,
    selectpadY: 3,
    selectx: 0,
    selecty: 0,
    selectplacement: "auto",
    selectcontent: "text",
    selecticon: "select",
    selecticonSize: 19,
    selectstroke: 1.7,
    selecticonColor: "#174c80",
    selecttextSize: 13,
    selectweight: 750,
    selecttextColor: "#173d65",
    selectgap: 4,
    selectdirection: "row",
    selectalign: "center",
    selectbackground: "none",
    selectborder: !1,
    selectborderWidth: 1,
    selectcolor: "#dceeff",
    selectalpha: 75,
    selectactive: "#d3e8ff",
    selectdisabled: 45,
    pressEnabled: !0,
    pressScale: 97,
    pressX: 102,
    pressY: 98,
    pressGrowth: 1,
    pressRadius: 7,
    pressGloss: 12,
    pressLight: 2,
    pressContent: !0,
    pressContentScale: 100,
    pressDelay: 0,
    pressIn: 110,
    pressOut: 260,
    pressElastic: 53,
    pressDamp: 77,
    pressOver: 10,
    pressHold: !0,
    searchMode: "unified",
    searchDirection: "down",
    searchAnchor: 0,
    openHeight: 110,
    openWidth: 0,
    openRadius: 24,
    openMargin: 0,
    rowGap: 5,
    rowTopPad: 8,
    rowBottomPad: 8,
    openCountX: 0,
    openFilterX: 0,
    openSelectX: 0,
    openFilterSize: 41,
    openSelectSize: 41,
    inputWidthMode: "auto",
    inputWidth: 230,
    inputPercent: 75,
    inputHeight: 45,
    inputRadius: 22,
    inputPad: 11,
    searchIcon: 19,
    searchIconX: 0,
    inputSize: 16,
    inputWeight: 540,
    inputColor: "#173955",
    placeholderSize: 15,
    placeholderColor: "#49647c",
    inputBackground: "solid",
    inputBorder: !0,
    inputBorderColor: "#86aecf",
    inputBorderWidth: 1,
    focusColor: "#276aba",
    focusGloss: 20,
    clearShape: "circle",
    clearSize: 28,
    clearPosition: "end",
    closeSide: "end",
    closeShape: "capsule",
    closeContent: "text",
    closeWidth: 61,
    closeHeight: 42,
    closeGap: 5,
    focusMode: "tap",
    searchIn: 350,
    searchOut: 310,
    sameSearchTime: !1,
    searchEase: "ease",
    searchAccel: 40,
    searchDecel: 73,
    searchElastic: 45,
    searchDamp: 75,
    searchOver: 5,
    timeiconStart: 0,
    timeiconEnd: 100,
    timewidthStart: 0,
    timewidthEnd: 100,
    timeinputHeightStart: 0,
    timeinputHeightEnd: 100,
    timeheightStart: 0,
    timeheightEnd: 100,
    timeradiusStart: 0,
    timeradiusEnd: 100,
    timecountStart: 0,
    timecountEnd: 100,
    timefilterStart: 0,
    timefilterEnd: 100,
    timeselectStart: 0,
    timeselectEnd: 100,
    timeplaceholderStart: 28,
    timeplaceholderEnd: 100,
    timetextStart: 28,
    timetextEnd: 100,
    timecloseStart: 28,
    timecloseEnd: 100,
    mergeDistance: 28,
    mergeStrength: 76,
    mergeThickness: 25,
    mergeRadius: 16,
    mergeBlend: 76,
    mergeStretch: 5,
    mergeBounce: 20,
    mergeSpeed: 100,
    splitSpeed: 92,
    mergeGloss: 12,
    timemergeStart: 0,
    timemergeEnd: 100,
    timesplitStart: 0,
    timesplitEnd: 100,
    sheetAuto: !0,
    sheetHeight: 67,
    sheetLayout: "attached",
    sheetMargin: 12,
    sheetBottom: 10,
    sheetTop: 12,
    sheetTopRadius: 25,
    sheetBottomRadius: 24,
    sheetFill: "solid",
    sheetColor: "#f7fbff",
    sheetAlpha: 100,
    sheetBorder: !0,
    handle: !0,
    handleWidth: 36,
    handleHeight: 4,
    handleRadius: 4,
    handleColor: "#9bb3c9",
    handleMargin: 7,
    shade: 22,
    shadeBlur: 0,
    backScale: !1,
    backScaleValue: 96,
    backRadius: 12,
    backY: 6,
    shadeTimeStart: 0,
    shadeTimeEnd: 100,
    blurTimeStart: 0,
    blurTimeEnd: 100,
    scaleTimeStart: 0,
    scaleTimeEnd: 100,
    sheetTitleSize: 17,
    sheetTitleWeight: 780,
    sheetTitleColor: "#183754",
    sheetTitleAlign: "center",
    sheetTitlePad: 8,
    sheetHeaderFixed: !0,
    sheetClose: "none",
    sheetCloseShape: "circle",
    sheetCloseSize: 44,
    sheetCloseBackground: "solid",
    optionHeight: 45,
    optionGap: 7,
    groupGap: 12,
    optionRadius: 12,
    optionPad: 8,
    optionSize: 14,
    optionWeight: 700,
    optionColor: "#264865",
    optionActive: "#cfe7ff",
    optionCheck: !1,
    optionCheckSize: 12,
    optionCheckColor: "#1760bd",
    optionDivider: !1,
    optionMotion: 160,
    actionHeight: 44,
    actionWidth: 0,
    actionShape: "rounded",
    actionAlign: "between",
    actionGap: 8,
    actionContent: "text",
    actionSize: 14,
    actionWeight: 740,
    actionColor: "#163f68",
    actionBackground: "solid",
    actionPress: 97,
    actionDisabled: 45,
    actionFixed: !0,
    sheetIn: 320,
    sheetOut: 285,
    sheetEase: "ease",
    sheetAccel: 27,
    sheetDecel: 80,
    sheetElastic: 25,
    sheetDamp: 83,
    sheetOver: 3,
    sheetEntry: 103,
    sheetExit: 103,
    sheetContentTime: 0,
    sheetShadeLink: 100,
    sheetDrag: !0,
    dragZone: "header",
    dragFollow: 100,
    dragResistance: 10,
    dragUp: 82,
    dragStart: 5,
    dragThreshold: 90,
    dragVelocity: 530,
    dragRule: "either",
    dragReturn: 270,
    dragElastic: 28,
    dragDamp: 78,
    dragShade: 100,
    outsideClose: !0,
    normalSelect: "select",
    activeSelect: "done",
    activeShape: "capsule",
    activeWidth: 0,
    activeHeight: 44,
    activeRadius: 12,
    activeTextSize: 13,
    activeWeight: 760,
    activeIcon: "check",
    activeIconSize: 17,
    normalSelectColor: "#173d65",
    activeTextColor: "#174e8e",
    activeFill: "#d8ebff",
    activeBackground: "none",
    activeScale: 104,
    activeGloss: 14,
    activeTime: 260,
    activeMotion: "shape",
    activeElastic: 26,
    activeDamp: 76,
    sticky: !0,
    stickyTop: 8,
    stickyStart: 0,
    stickyBlend: 26,
    stickyWidth: 0,
    stickyHeight: 56,
    stickyRadius: 24,
    stickyMargin: 0,
    stickyPadding: 7,
    stickyGap: 3,
    stickyIn: 140,
    stickyOut: 180,
    stickySearch: "together"
  }, material = {
    layout: "capsule",
    splitTab: "detailSettings",
    height: 68,
    margin: 11,
    bottom: 12,
    radius: 34,
    pill: !0,
    padding: 7,
    icon: 22,
    label: 11,
    labelGap: 4,
    tabGap: 3,
    distribution: "equal",
    labels: "always",
    activeColor: "#1760bd",
    idleColor: "#344c67",
    glassTransparency: 100,
    glassRefraction: 62,
    glassBevel: 18,
    glassThickness: 0,
    glassBlur: 2.5,
    glassSaturation: 200,
    glassGloss: 100,
    glossWidth: 0,
    reflection: 10,
    lightAngle: 145,
    dispersion: 0,
    glassBrightness: 110,
    glassTint: "#e6f2ff",
    shadow: 0,
    shadowSpread: 40,
    adapt: !0,
    backend: "auto",
    lensWidth: 100,
    lensHeight: 100,
    lensRadius: 30,
    lensTransparency: 70,
    lensRefraction: 80,
    lensThickness: 70,
    lensBlur: 40,
    lensGloss: 82,
    lensTint: "#c3e0fc",
    emphasis: "both",
    lensOverhang: !1,
    lensSides: !0,
    lensOverhangX: 22,
    lensOverhangY: 14,
    lensDragWidth: 125,
    lensDragHeight: 112,
    lensOutsideTransparency: 74,
    lensOutsideGloss: 84,
    lensOutsideRefraction: 58,
    switchTime: 242,
    pressTime: 105,
    pressScale: 125,
    holdScale: 125,
    holdTime: 340,
    follow: 70,
    stretch: 0,
    pressGloss: 58,
    iconScale: 115,
    elasticity: 80,
    damping: 70,
    releaseTime: 370,
    motion: "spring",
    drag: !0,
    hold: !0,
    selectionWidth: 100,
    selectionHeight: 68,
    selectionRadius: 50,
    selectionLayout: "countCenter",
    transition: "morph",
    selectionTime: 310,
    selectionElasticity: 33,
    oldFade: 46,
    newFade: 34,
    countMotion: "roll",
    countTime: 220,
    returnMode: "reverse",
    returnTime: 240,
    returnTransition: "fade",
    scrollMode: "fixed",
    shrinkShape: "pill",
    shrinkSize: 52,
    hideDistance: 55,
    showDistance: 18,
    hideTime: 260,
    showTime: 300,
    autoRestore: !1,
    restoreDelay: 900,
    selectionScroll: "fixed",
    bookmarkCustom: !0,
    bookmarkSeparateAdd: !0,
    bookmarkSeparateRemove: !0,
    bookmarkGap: 0,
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
    countCustom: !1,
    countSize: 13,
    countWeight: 700,
    countColor: "#183957",
    countGap: 3,
    countDirection: "row",
    edgeElastic: !0,
    edgePattern: "both",
    edgeExtension: 20,
    edgeSquash: 16,
    edgeResistance: 70,
    edgeForce: 78,
    edgeStart: 0,
    edgeShift: 12,
    edgeAnchor: "opposite",
    edgeIcons: "partial",
    edgeIconStretch: !1,
    edgeReturnTime: 430,
    edgeElasticity: 62,
    edgeDamping: 62,
    verticalThickness: !1,
    verticalShrink: 24,
    verticalGrow: 119,
    verticalSpeed: 52,
    verticalAcceleration: 46,
    verticalEdge: 52,
    verticalPull: 72,
    verticalAnchor: "center",
    verticalShapeTime: 95,
    verticalShapeReturn: 360,
    verticalShapeElasticity: 58,
    verticalShapeDamping: 60,
    verticalBar: !0,
    verticalLens: !1,
    verticalBarFollow: 72,
    verticalLensFollow: 88,
    verticalUp: 29,
    verticalDown: 24,
    verticalUpResistance: 41,
    verticalDownResistance: 56,
    verticalStart: 5,
    verticalLag: 58,
    verticalDiagonal: !0,
    verticalContent: "partial",
    verticalContentStretch: !1,
    verticalBarReturn: 460,
    verticalBarElasticity: 55,
    verticalBarDamping: 60,
    verticalLensReturn: 340,
    verticalLensElasticity: 69,
    verticalLensDamping: 58,
    verticalForm: !0,
    formUpNarrow: 5.8,
    formUpTall: 12,
    formDownWide: 5.6,
    formDownShort: 2,
    formBarShift: 11,
    formAreaLink: 22,
    formMaximum: 14,
    formReverse: !1,
    formRebound: 22,
    formLensWidth: 15,
    formLensHeight: 16,
    formLensLink: 24,
    formLensResistance: 34,
    formContentSpacing: 88,
    formIconPosition: 84,
    formLabelPosition: 76,
    formIconScale: 58,
    formLabelScale: 21,
    theme: "light"
  }, mount = (nodes) => mountListToolbar(nodes, settings, material);
  return __toCommonJS(worddeck_list_toolbar_exports);
})();
