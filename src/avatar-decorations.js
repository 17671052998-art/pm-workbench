const tau = 2 * Math.PI;
const part = (x) => x - Math.floor(x);
const families = [
  { kind: "lightning", label: "闪电", position: [77, 27, 26], colors: [
    ["blue", "苍蓝闪电", "#438fff"], ["violet", "紫电", "#b966ff"], ["gold", "鎏金闪电", "#ffc54a"],
  ] },
  { kind: "fire", label: "火焰", position: [77, 76, 26], colors: [
    ["gold", "金橙火焰", "#ff7828"], ["red", "绯红火焰", "#ff4163"], ["blue", "冰蓝火焰", "#2ca6ff"],
  ] },
  { kind: "snow", label: "雪花", position: [24, 25, 25], colors: [
    ["white", "银白雪花", "#e7f4ff"], ["blue", "冰蓝雪花", "#7bd4ff"], ["violet", "淡紫雪花", "#c6a3ff"],
  ] },
];

export const studioDecorationAssets = families.flatMap(({ kind, label, position: [x, y, scale], colors }) =>
  colors.map(([variant, name, color]) => ({ id: `fx-${kind}-${variant}`, name, role: "decoration", group: "decorations", series: "特效装饰",
    decoration: { kind, label, color, pose: { x, y, scale, angle: 0 } } })));

export function newDecoration(spec) {
  return { color: spec.color, strength: 76, cycles: 1, playing: true };
}

export function validDecoration(state) {
  return !!state && typeof state.color === "string" && /^#[0-9a-f]{6}$/i.test(state.color)
    && Number.isInteger(state.strength) && state.strength >= 0 && state.strength <= 100
    && Number.isInteger(state.cycles) && state.cycles >= 1 && state.cycles <= 3 && typeof state.playing === "boolean";
}

export const decorationMoves = (state) => state.playing && state.strength > 0;

function rgb(hex) {
  const n = Number.parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
}

function mix(a, b, t) {
  return a.map((channel, i) => Math.round(channel + (b[i] - channel) * t));
}

const rgba = (color, a) => `rgba(${color.join(",")},${a})`;

function dot(ctx, x, y, radius) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, tau);
  ctx.fill();
}

function halo(ctx, x, y, radius, color, alpha) {
  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, rgba(color, alpha));
  glow.addColorStop(.4, rgba(color, alpha * .54));
  glow.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = glow;
  dot(ctx, x, y, radius);
}

function trace(ctx, points) {
  ctx.moveTo(...points[0]);
  for (const point of points.slice(1)) ctx.lineTo(...point);
}

function drawLightning(ctx, turn, strength, base, pearl) {
  const a = turn * tau;
  const spine = [[27, 8], [46, 22], [38, 32], [58, 43], [49, 53], [75, 63], [64, 71], [79, 91]].map(([x, y], i) =>
    [x + Math.sin(a + i * 1.6) * strength * 2.2, y + Math.cos(a + i * 1.08) * strength * 1.4]);
  const flash = .73 + (.14 + .12 * Math.sin(a - .6)) * strength;
  const branches = [
    [spine[1], [56, 17], [65 + 2 * Math.sin(a), 21]],
    [spine[3], [73, 34 + Math.sin(a + .7) * strength * 3], [82, 39], [91, 29 + 2 * Math.cos(a)]],
    [spine[4], [39, 62], [31, 60], [19, 73 - 3 * Math.sin(a)]],
    [spine[6], [57, 78], [54, 86 - 2 * Math.cos(a)]],
  ];
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  halo(ctx, spine[3][0], spine[3][1], 25, base, .13 + .13 * strength);
  for (const [points, width] of [[branches, .50], [[spine], 1]]) {
    ctx.beginPath();
    for (const line of points) trace(ctx, line);
    for (const [stroke, color, opacity] of [[10, base, .09], [6, base, .21], [3.1, base, .8], [1.5, pearl, 1]]) {
      ctx.lineWidth = stroke * width;
      ctx.strokeStyle = rgba(color, opacity * flash);
      ctx.stroke();
    }
  }
  ctx.fillStyle = rgba(pearl, .64 * flash);
  for (const [x, y, radius] of [[79, 28, .8], [18, 66, 1.2], [69, 83, .85]]) dot(ctx, x + Math.sin(a + x) * 2 * strength, y, radius);
}

function drawFire(ctx, turn, strength, base, pearl) {
  const a = turn * tau;
  const sway = strength * 6 * Math.sin(a);
  const tip = 10 + 6 * strength * Math.sin(a + .2);
  halo(ctx, 50, 74, 24, base, .14 + .17 * strength);
  ctx.beginPath();
  ctx.moveTo(49, 93);
  ctx.bezierCurveTo(21, 93, 13, 77, 24, 59);
  ctx.bezierCurveTo(29, 50, 31, 45, 28 + sway * .45, 36);
  ctx.bezierCurveTo(41, 42, 38, 58, 43, 58);
  ctx.bezierCurveTo(49, 37, 34 + sway * .7, 30, 48 + sway, tip);
  ctx.bezierCurveTo(49 + sway, 26, 67, 31, 65, 49);
  ctx.bezierCurveTo(64, 57, 58, 63, 63, 68);
  ctx.bezierCurveTo(70, 57, 77 + sway * .45, 54, 74 + sway * .6, 43 + Math.cos(a) * 4 * strength);
  ctx.bezierCurveTo(91, 54, 89, 78, 74, 88);
  ctx.bezierCurveTo(67, 92, 57, 93, 49, 93);
  ctx.closePath();
  const edge = ctx.createLinearGradient(0, 8, 0, 94);
  edge.addColorStop(0, rgba(base, .43));
  edge.addColorStop(.27, rgba(base, .95));
  edge.addColorStop(.74, rgba(mix(base, [31, 9, 40], .33), .98));
  edge.addColorStop(1, rgba(mix(base, pearl, .22), .87));
  ctx.fillStyle = edge;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.beginPath();
  ctx.moveTo(45, 92);
  ctx.bezierCurveTo(21, 85, 34, 68, 43, 61);
  ctx.bezierCurveTo(52, 53, 48 + sway * .6, 38, 51 + sway * .72, 32 + 3 * Math.cos(a));
  ctx.bezierCurveTo(59, 47, 56, 59, 53, 66);
  ctx.bezierCurveTo(51, 72, 57, 77, 60, 71);
  ctx.bezierCurveTo(64, 66, 73, 65, 74, 57);
  ctx.bezierCurveTo(81, 75, 65, 95, 45, 92);
  ctx.closePath();
  const middle = ctx.createLinearGradient(0, 32, 0, 95);
  middle.addColorStop(0, rgba(mix(base, pearl, .44), .62));
  middle.addColorStop(.65, rgba(mix(base, pearl, .63), .94));
  middle.addColorStop(1, rgba(pearl, .96));
  ctx.fillStyle = middle;
  ctx.fill();
  halo(ctx, 48 + sway * .25, 84, 20, pearl, .49);
  ctx.restore();
  for (const [x, seed, radius] of [[23, .17, .95], [68, .34, 1.35], [37, .59, 1.20], [76, .76, 1.0]]) {
    const age = part(turn + seed), alpha = .76 * Math.sin(age * Math.PI) ** 2;
    ctx.fillStyle = rgba(mix(base, pearl, .5), alpha);
    dot(ctx, x + Math.sin(a + seed * tau) * strength * 3, 76 - age * 57, radius * (1 - age * .5));
  }
}

function crystal(ctx, x, y, radius, angle, opacity, base, pearl) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha *= opacity;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = i * tau / 6, c = Math.cos(a), s = Math.sin(a);
    ctx.moveTo(0, 0);
    ctx.lineTo(c * radius, s * radius);
    for (const [joint, fork] of [[.49, .21], [.73, .16]]) {
      const u = c * radius * joint, v = s * radius * joint;
      ctx.moveTo(u + radius * (c - s) * fork, v + radius * (s + c) * fork);
      ctx.lineTo(u, v);
      ctx.lineTo(u + radius * (c + s) * fork, v + radius * (s - c) * fork);
    }
  }
  for (const [width, paint, alpha] of [[.23, base, .16], [.115, base, .83], [.051, pearl, 1]]) {
    ctx.lineWidth = radius * width;
    ctx.strokeStyle = rgba(paint, alpha);
    ctx.stroke();
  }
  ctx.fillStyle = rgba(pearl, .92);
  dot(ctx, 0, 0, radius * .078);
  ctx.restore();
}

function drawSnow(ctx, turn, strength, base, pearl) {
  const a = turn * tau;
  const x = 50 + Math.sin(a) * 2.6 * strength, y = 50 + Math.cos(a) * 3.4 * strength;
  halo(ctx, x, y, 37, base, .12 + .08 * strength);
  crystal(ctx, x, y, 28, -Math.PI / 6 + Math.sin(a) * strength * .13, 1, base, pearl);
  for (const [px, py, seed, radius] of [[21, 14, .72, 6], [80, 17, .31, 7.8], [16, 65, .52, 5.5], [81, 70, .32, 5.9]]) {
    const t = part(turn + seed);
    const lift = Math.sin(a + seed * tau) * 5 * strength;
    crystal(ctx, px + lift, py + 11 * t, radius, a * .5 + seed * tau, Math.sin(t * Math.PI) ** 2 * .88, base, pearl);
  }
}

// Both the workbench canvas and the export worker use this normalized, transparent artwork.
export function drawStudioDecoration(ctx, size, spec, state, phase = 0) {
  const strength = state.strength / 100;
  const turn = decorationMoves(state) ? part(phase * state.cycles) : 0;
  const base = rgb(state.color), pearl = mix(base, [255, 255, 255], spec.kind === "snow" ? .57 : .76);
  ctx.save();
  ctx.scale(size / 100, size / 100);
  ctx.translate(-50, -50);
  if (spec.kind === "lightning") drawLightning(ctx, turn, strength, base, pearl);
  else if (spec.kind === "fire") drawFire(ctx, turn, strength, base, pearl);
  else drawSnow(ctx, turn, strength, base, pearl);
  ctx.restore();
}
