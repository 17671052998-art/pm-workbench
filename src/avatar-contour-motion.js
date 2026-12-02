export const contourMotions = [["duet", "双弧金辉"], ["comet", "巡环流光"], ["jewels", "宝石点亮"]];

const tau = Math.PI * 2;
const clamp = (x) => Math.max(0, Math.min(1, x));
const bandStops = [[0, 0], [.18, .19], [.43, .69], [.63, 1], [.80, .66], [1, 0]];

function traceLightBand(ctx, rx, ry, head, length, direction, limit, intensity, palette) {
  const rear = head - length;
  const first = limit === null ? rear : Math.max(0, rear);
  const last = limit === null ? head : Math.min(limit, head);
  if (first >= last) return;
  const start = direction * rear, end = direction * head;
  const width = Math.min(rx, ry) * 2;
  const [hot, warm] = palette;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, direction * first - Math.PI / 2, direction * last - Math.PI / 2, direction < 0);
  ctx.lineCap = "butt";
  for (const [thickness, color, alpha] of [[.069, warm, .23], [.042, warm, .42], [.013, hot, .9]]) {
    const light = ctx.createLinearGradient(rx * Math.sin(start), -ry * Math.cos(start), rx * Math.sin(end), -ry * Math.cos(end));
    for (const [at, value] of bandStops) light.addColorStop(at, `rgba(${color},${intensity * alpha * value})`);
    ctx.lineWidth = width * thickness;
    ctx.strokeStyle = light;
    ctx.stroke();
  }
}

export function drawOrbitSweep(ctx, rx, ry, { turn, intensity }, palette, length = 1.65) {
  traceLightBand(ctx, rx, ry, turn * tau, length, 1, null, intensity, palette);
}

export function drawSurfaceSweep(ctx, width, height, { turn, intensity }, palette) {
  const nx = Math.cos(.35), ny = Math.sin(.35);
  const span = nx * width + ny * height;
  const halfBand = span * .23;
  const shift = (turn - .5) * (span + 2 * halfBand);
  const point = (offset) => [width / 2 + nx * (shift + offset), height / 2 + ny * (shift + offset)];
  const band = ctx.createLinearGradient(...point(-halfBand), ...point(halfBand));
  const [hot, warm] = palette;
  for (const [at, value] of bandStops) band.addColorStop(at, `rgba(${at === .63 ? hot : warm},${intensity * .74 * value})`);
  ctx.fillStyle = band;
  // The caller masks this gradient to the existing artwork's alpha.
  ctx.beginPath();
  ctx.arc(width / 2, height / 2, Math.hypot(width, height) / 2, 0, tau);
  ctx.fill();
}

export function drawSpecularGlint(ctx, x, y, length, alpha, palette) {
  if (alpha < .006) return;
  const [hot, warm] = palette;
  const halo = ctx.createRadialGradient(x, y, 0, x, y, length * 1.36);
  halo.addColorStop(0, `rgba(${hot},${alpha})`);
  halo.addColorStop(.20, `rgba(${hot},${alpha * .87})`);
  halo.addColorStop(.47, `rgba(${warm},${alpha * .48})`);
  halo.addColorStop(1, `rgba(${warm},0)`);
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, length * 1.36, 0, tau);
  ctx.fill();

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(.28);
  ctx.fillStyle = `rgba(${hot},${alpha * .95})`;
  const l = length * .93, w = length * .14;
  ctx.beginPath();
  ctx.moveTo(0, -l);
  ctx.quadraticCurveTo(w, -w, l * .78, 0);
  ctx.quadraticCurveTo(w, w, 0, l);
  ctx.quadraticCurveTo(-w, w, -l * .78, 0);
  ctx.quadraticCurveTo(-w, -w, 0, -l);
  ctx.fill();
  ctx.rotate(-Math.PI / 4);
  ctx.globalAlpha = .62;
  ctx.beginPath();
  ctx.moveTo(0, -l * .66);
  ctx.quadraticCurveTo(w * .5, -w * .5, l * .61, 0);
  ctx.quadraticCurveTo(w * .5, w * .5, 0, l * .66);
  ctx.quadraticCurveTo(-w * .5, w * .5, -l * .61, 0);
  ctx.quadraticCurveTo(-w * .5, -w * .5, 0, -l * .66);
  ctx.fill();
  ctx.restore();
}

export function drawContourMotion(ctx, width, height, type, { turn, intensity }, asset) {
  const size = Math.min(width, height);
  const palette = asset.startsWith("aurora-") ? ["239,253,255", "140,202,255"] : ["255,251,228", "255,190,70"];
  // The path follows the bezel rather than moving or recoloring the frame art.
  const radius = asset === "sapphire-ring" ? .389 : .409;
  if (type === "jewels") {
    for (let i = 0; i < 4; i++) {
      const age = (turn - .07 - i * .22) / .24;
      if (age <= 0 || age >= 1) continue;
      const pulse = Math.sin(age * Math.PI) ** 2;
      const angle = i * Math.PI / 2;
      const x = Math.sin(angle) * width * radius, y = -Math.cos(angle) * height * radius;
      drawSpecularGlint(ctx, x, y, size * (.048 + .031 * pulse), pulse * intensity, palette);
    }
    return;
  }

  const rx = width * radius, ry = height * radius;
  if (type === "duet") {
    const trail = 1.48;
    // Keep the gradient on the traveling band even when only its tip is on the rim.
    const head = clamp(turn) * (Math.PI + trail);
    traceLightBand(ctx, rx, ry, head, trail, 1, Math.PI, intensity, palette);
    traceLightBand(ctx, rx, ry, head, trail, -1, Math.PI, intensity, palette);
  } else {
    drawOrbitSweep(ctx, rx, ry, { turn, intensity }, palette);
  }
}
