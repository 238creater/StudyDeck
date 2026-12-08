function createNavigationRefraction(nav) {
  // WebKit parses SVG backdrop references before it can reliably render them.
  // https://bugs.webkit.org/show_bug.cgi?id=245510
  if (!CSS.supports("backdrop-filter", 'url("#nav-glass-refraction")') || CSS.supports("-webkit-touch-callout", "none")) {
    return () => {};
  }
  const filter = document.querySelector("#nav-glass-refraction");
  const displacement = document.querySelector("#nav-glass-displacement");
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  let oldWidth = 0;
  let oldHeight = 0;

  return () => {
    const width = nav.offsetWidth;
    const height = nav.offsetHeight;
    if (!context || !width || !height || (width === oldWidth && height === oldHeight)) return;
    oldWidth = width;
    oldHeight = height;
    canvas.width = Math.min(width, 320);
    canvas.height = Math.min(height, 80);
    const map = context.createImageData(canvas.width, canvas.height);
    drawCapsuleDisplacement(map, width, height);
    context.putImageData(map, 0, 0);

    for (const element of [filter, displacement]) {
      element.setAttribute("width", width);
      element.setAttribute("height", height);
    }
    displacement.setAttribute("href", canvas.toDataURL());
    nav.style.setProperty("--nav-refraction", 'url("#nav-glass-refraction")');
    nav.classList.add("has-refraction");
  };
}

function drawCapsuleDisplacement(map, width, height) {
  const radius = Math.min(width, height) / 2;
  const bevel = Math.min(17, radius * 0.55);
  for (let row = 0; row < map.height; row++) {
    const y = (row + 0.5) * height / map.height - height / 2;
    for (let column = 0; column < map.width; column++) {
      const x = (column + 0.5) * width / map.width;
      const normalX = x - Math.min(width - radius, Math.max(radius, x));
      const length = Math.hypot(normalX, y);
      const edgeDistance = radius - length;
      const bend = length && edgeDistance >= 0 && edgeDistance < bevel
        ? 104 * Math.sin(Math.PI * edgeDistance / bevel) / length
        : 0;
      const pixel = (row * map.width + column) * 4;
      map.data[pixel] = 128 - normalX * bend;
      map.data[pixel + 1] = 128 - y * bend;
      map.data[pixel + 2] = 128;
      map.data[pixel + 3] = 255;
    }
  }
}
