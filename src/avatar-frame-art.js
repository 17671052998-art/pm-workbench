export const avatarPresets = [
  { id: "orbit", name: "星轨", colors: ["#7569ff", "#73edff"], motion: "orbit", width: 6 },
  { id: "crown", name: "鎏金王冠", colors: ["#c67426", "#ffe7a3"], motion: "shine", width: 7 },
  { id: "neon", name: "霓虹电流", colors: ["#ff48ae", "#a583ff"], motion: "pulse", width: 5 },
  { id: "garden", name: "山茶花园", colors: ["#da4d92", "#ffd0d8"], motion: "twinkle", width: 6 },
  { id: "tide", name: "海洋气泡", colors: ["#2d8ee8", "#77f1da"], motion: "orbit", width: 6 },
  { id: "moon", name: "月光银环", colors: ["#817fc5", "#e3e8ff"], motion: "twinkle", width: 4 },
];
export const avatarMotions = [
  ["orbit", "流光环绕"], ["shine", "光带扫过"], ["pulse", "呼吸发光"], ["twinkle", "星点闪烁"], ["still", "静止"],
];
export const avatarSizes = [160, 240, 360, 480];
export const avatarDurations = [1.2, 2.4, 3.6];
export const avatarFPS = 20;
const tau = Math.PI * 2;
const opening = 33;

function circle(ctx, x, y, radius, fill) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, tau);
  ctx.fillStyle = fill;
  ctx.fill();
}
function arc(ctx, radius, start, end, width, paint) {
  ctx.beginPath();
  ctx.arc(50, 50, radius, start, end);
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.strokeStyle = paint;
  ctx.stroke();
}
function polygon(ctx, points, fill, stroke) {
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.lineWidth = .7;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}
function star(ctx, x, y, size, fill) {
  polygon(ctx, Array.from({ length: 8 }, (_, i) => {
    const angle = -Math.PI / 2 + i * tau / 8;
    const r = i % 2 ? size * .26 : size;
    return [x + Math.cos(angle) * r, y + Math.sin(angle) * r];
  }), fill);
}
function around(angle, radius) {
  return [50 + Math.cos(angle) * radius, 50 + Math.sin(angle) * radius];
}

function ornament(ctx, style, angle, index, phase, colors, motion) {
  const [base, accent] = colors;
  const [x, y] = around(angle, 40.5);
  ctx.save();
  if (motion === "twinkle") ctx.globalAlpha = .38 + .62 * (.5 + .5 * Math.cos(phase + index * 2.4));
  if (style === "garden") {
    for (let i = 0; i < 5; i++) {
      const theta = (i / 5) * tau;
      circle(ctx, x + Math.cos(theta) * 2.9, y + Math.sin(theta) * 2.9, index % 2 ? 2.5 : 3.3, i % 2 ? accent : base);
    }
    circle(ctx, x, y, 1.45, "#fff7d4");
  } else if (style === "tide") {
    const r = index % 2 ? 2.5 : 4;
    circle(ctx, x, y, r, accent + "8c");
    ctx.lineWidth = .85;
    ctx.strokeStyle = accent;
    ctx.stroke();
    circle(ctx, x - r * .34, y - r * .34, r * .24, "#ffffffde");
  } else if (style === "crown") {
    polygon(ctx, [[x, y - 5], [x + 3.6, y], [x, y + 5], [x - 3.6, y]], base, accent);
    star(ctx, x, y, 2.6, accent);
  } else if (style === "neon") {
    ctx.translate(x, y);
    ctx.rotate(angle + Math.PI / 2);
    polygon(ctx, [[-4, 1.8], [-.5, -3], [4, -1.8], [.7, 2.4]], accent);
    circle(ctx, 4.5, 2.8, .85, "#fff");
  } else {
    star(ctx, x, y, index % 2 ? 2.7 : 5, accent);
    if (style === "orbit") {
      const [sx, sy] = around(angle + .12, 45.5);
      circle(ctx, sx, sy, .8, "#ffffffbd");
    }
  }
  ctx.restore();
}

export function drawAvatarFrame(ctx, size, settings, phase = 0) {
  const { id, colors, width, motion } = settings;
  const angle = phase * tau;
  const [base, accent] = colors;
  const radius = opening + width / 2;
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.scale(size / 100, size / 100);
  // A common opening keeps every effect outside the avatar area.
  ctx.beginPath();
  ctx.rect(0, 0, 100, 100);
  ctx.moveTo(50 + opening, 50);
  ctx.arc(50, 50, opening, 0, tau);
  ctx.clip("evenodd");
  const light = motion === "pulse" ? .38 + .62 * (.5 + .5 * Math.cos(angle)) : .72;
  for (const [spread, opacity] of [[9, .05], [6, .1], [3, .22]]) {
    ctx.globalAlpha = opacity * light;
    arc(ctx, radius, 0, tau, width + spread, accent);
  }
  ctx.globalAlpha = 1;
  const paint = ctx.createLinearGradient(18, 16, 83, 86);
  paint.addColorStop(0, accent);
  paint.addColorStop(.34, base);
  paint.addColorStop(.65, accent);
  paint.addColorStop(1, base);
  arc(ctx, radius, 0, tau, width, paint);
  arc(ctx, opening + .68, 0, tau, 1.25, accent + "c8");
  arc(ctx, radius + width / 2 - .6, 0, tau, .65, "#ffffff8c");

  if (id === "neon" || id === "moon") {
    for (let i = 0; i < 4; i++) arc(ctx, 43, i * tau / 4 + .22, i * tau / 4 + .89, 1.05, accent + "ab");
  }
  if (id === "tide" || id === "crown") {
    for (let i = 0; i < 3; i++) arc(ctx, 41 + i * .8, .75 + i * .13, 2.36 - i * .04, .62, accent + "ac");
  }
  const positions = id === "crown" ? [.05, .98, 2.16, 3.1] : [-2.43, -.65, .65, 2.12];
  positions.forEach((theta, i) => ornament(ctx, id, theta, i, angle, colors, motion));
  if (id === "crown") {
    polygon(ctx, [[38, 13], [35, 4.6], [44, 8], [50, 1.6], [56, 8], [65, 4.6], [62, 13], [60, 16], [40, 16]], paint, accent);
    arc(ctx, 39.5, 1.26, 1.88, 1.1, accent);
    star(ctx, 50, 10, 3.9, "#fff5c2");
  }
  if (id === "moon") {
    ctx.beginPath();
    ctx.arc(76, 18, 7, .55, 4.56);
    ctx.bezierCurveTo(75, 20, 78, 22, 82, 21.7);
    ctx.fillStyle = accent;
    ctx.fill();
  }
  if (motion === "orbit" || motion === "shine") {
    const head = angle - 2.2;
    const length = motion === "orbit" ? 1.45 : .62;
    for (let i = 0; i < 16; i++) {
      ctx.globalAlpha = (i + 1) / 19;
      const start = head - length * (1 - i / 16);
      arc(ctx, radius, start, start + length / 16, width * .55, "#fff");
    }
    ctx.globalAlpha = 1;
    if (motion === "orbit") star(ctx, ...around(head, radius + 1), 3.3, "#fff");
  }
  ctx.restore();
}

export function drawAvatarPreview(ctx, size, image) {
  ctx.save();
  ctx.scale(size / 100, size / 100);
  ctx.beginPath();
  ctx.arc(50, 50, opening + .22, 0, tau);
  ctx.clip();
  if (image) {
    const scale = (opening * 2 + 1) / Math.min(image.naturalWidth, image.naturalHeight);
    const w = image.naturalWidth * scale;
    const h = image.naturalHeight * scale;
    ctx.drawImage(image, 50 - w / 2, 50 - h / 2, w, h);
  } else {
    const paint = ctx.createLinearGradient(20, 18, 80, 80);
    paint.addColorStop(0, "#f4c8b4");
    paint.addColorStop(1, "#c69ee4");
    ctx.fillStyle = paint;
    ctx.fillRect(16, 16, 68, 68);
    circle(ctx, 50, 75, 24, "#6d4e9d");
    circle(ctx, 50, 44, 15.4, "#312440");
    circle(ctx, 50, 48, 12.2, "#f7c5a1");
    ctx.beginPath();
    ctx.ellipse(46, 40, 12.2, 5.6, -.38, 0, tau);
    ctx.fillStyle = "#312440";
    ctx.fill();
    circle(ctx, 45.5, 48, 1, "#382945");
    circle(ctx, 54.5, 48, 1, "#382945");
    ctx.beginPath();
    ctx.arc(50, 51, 3, .24, Math.PI - .24);
    ctx.strokeStyle = "#a35262";
    ctx.lineWidth = .8;
    ctx.stroke();
    star(ctx, 26, 38, 2.2, "#fff1c7");
    star(ctx, 73, 61, 2.6, "#fff1c7");
  }
  ctx.restore();
}
