const tau = 2 * Math.PI;
const part = (x) => x - Math.floor(x);
export const decorationCellSize = 256;
const families = [
  { kind: "lightning", label: "闪电", sheet: "effects-lightning-atlas", frames: 4, cadence: 1.65, position: [77, 27, 26], colors: [
    ["blue", "苍蓝闪电", "#438fff"], ["violet", "紫电", "#b966ff"], ["gold", "鎏金闪电", "#ffc54a"],
  ] },
  { kind: "fire", label: "火焰", sheet: "effects-fire-atlas", frames: 4, cadence: 1, position: [77, 76, 26], colors: [
    ["gold", "金橙火焰", "#ff7828"], ["red", "绯红火焰", "#ff4163"], ["blue", "冰蓝火焰", "#2ca6ff"],
  ] },
  { kind: "snow", label: "雪花", sheet: "effects-ice-crystal", frames: 1, cadence: .85, position: [24, 25, 25], colors: [
    ["white", "银白雪花", "#e7f4ff"], ["blue", "冰蓝雪花", "#7bd4ff"], ["violet", "淡紫雪花", "#c6a3ff"],
  ] },
];

export const studioDecorationAssets = families.flatMap(({ kind, label, sheet, frames, cadence, position: [x, y, scale], colors }) =>
  colors.map(([variant, name, color]) => ({ id: `fx-${kind}-${variant}`, name, role: "decoration", group: "decorations", series: "特效装饰",
    decoration: { kind, label, sheet, frames, cadence, color, nativeColor: colors[0][2], pose: { x, y, scale, angle: 0 } } })));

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

function tintSheet(image, color, makeCanvas) {
  const buffer = makeCanvas(image.width, image.height), ctx = buffer.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(image, 0, 0);
  const pixels = ctx.getImageData(0, 0, image.width, image.height), { data } = pixels;
  // Map tone into the new palette, keeping the pale cores, material contrast and alpha.
  const base = rgb(color);
  const palette = Array.from({ length: 256 }, (_, tone) => {
    const luma = tone / 255;
    const highlight = (Math.max(0, luma - .60) / .40) ** 1.45;
    const light = .22 + .78 * luma ** .74;
    return base.map((channel) => channel * light * (1 - highlight) + 255 * highlight);
  });
  for (let i = 0; i < data.length; i += 4) {
    if (!data[i + 3]) continue;
    const tone = Math.round(.24 * data[i] + .63 * data[i + 1] + .13 * data[i + 2]);
    [data[i], data[i + 1], data[i + 2]] = palette[tone];
  }
  ctx.putImageData(pixels, 0, 0);
  return buffer;
}

function frame(ctx, sheet, index, x, y, size) {
  const cell = decorationCellSize;
  ctx.drawImage(sheet, index % 2 * cell, Math.floor(index / 2) * cell, cell, cell, x, y, size, size);
}

function snow(ctx, sheet, turn, drift, strength) {
  const angle = turn * tau;
  const x = Math.sin(angle) * strength * .027, y = (1 - Math.cos(angle)) * strength * .023;
  ctx.save();
  ctx.translate(x, y - .018);
  ctx.rotate(Math.sin(angle) * strength * .14);
  frame(ctx, sheet, 0, -.42, -.42, .84);
  ctx.restore();
  for (const [left, top, seed, width] of [[-.33, -.34, .72, .13], [.33, -.29, .31, .17], [-.34, .22, .52, .10], [.33, .24, .22, .12]]) {
    const age = part(drift + seed);
    ctx.save();
    ctx.translate(left + Math.sin((drift + seed) * tau) * strength * .032, top + strength * (.12 * age - .04));
    ctx.rotate(seed * tau + age * .71);
    ctx.globalAlpha *= Math.sin(age * Math.PI) ** 2 * .72;
    frame(ctx, sheet, 0, -width / 2, -width / 2, width);
    ctx.restore();
  }
}

function embers(ctx, color, turn, strength) {
  for (const [left, seed, height, width] of [[-.18, .17, .69, .031], [.24, .34, .60, .023], [-.27, .69, .62, .018], [.16, .82, .73, .025]]) {
    const age = part(turn + seed);
    const radius = width * (1 - .46 * age);
    ctx.save();
    ctx.translate(left + age * left * .23 + Math.sin(tau * (turn + seed)) * strength * .038, .31 - age * height * (.82 + .18 * strength));
    ctx.rotate(.22 - left * 2);
    ctx.scale(.64, 1.4);
    ctx.globalAlpha *= (.36 + .36 * strength) * Math.sin(age * Math.PI) ** 2;
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    glow.addColorStop(0, "#fff8ed");
    glow.addColorStop(.26, color);
    glow.addColorStop(1, `${color}00`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, tau);
    ctx.fill();
    ctx.restore();
  }
}

function charge(ctx, turn, strength) {
  const side = decorationCellSize;
  const x = side * (.18 + .61 * turn), y = side * (.83 - .65 * turn);
  const glow = ctx.createRadialGradient(x, y, 0, x, y, side * .19);
  glow.addColorStop(0, "#f0f9ff");
  glow.addColorStop(1, "#f0f9ff00");
  ctx.save();
  ctx.globalCompositeOperation = "source-atop";
  ctx.globalAlpha = Math.sin(turn * Math.PI) ** 2 * strength * .48;
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, side, side);
  ctx.restore();
}

function curlPlume(ctx, source, turn, strength) {
  const side = decorationCellSize, step = 16;
  const offset = (y) => {
    const height = Math.max(0, 1 - y / (side * .88));
    const lag = height * 2.65;
    return (Math.sin(turn * tau - lag) + Math.sin(lag)) * strength * side * .052 * height ** 2;
  };
  ctx.clearRect(0, 0, side, side);
  ctx.save();
  let left = offset(0);
  // Adjacent bands share their endpoints; the ignition point stays fixed.
  for (let y = 0; y < side; y += step) {
    const right = offset(y + step);
    const shear = (right - left) / step;
    ctx.setTransform(1, 0, shear, 1, left - shear * y, 0);
    ctx.drawImage(source, 0, y, side, step, 0, y, side, step);
    left = right;
  }
  ctx.restore();
}

export function createDecorationPainter(makeCanvas) {
  const tints = new WeakMap();
  let blend, plume;
  return (ctx, size, spec, state, image, phase = 0, duration = 1) => {
    const color = state.color.toLowerCase(), strength = state.strength / 100;
    const turn = decorationMoves(state) ? part(phase * state.cycles) : 0;
    // Keep fast details in motion on long timelines without breaking the loop at its endpoint.
    const detail = part(turn * Math.max(1, Math.round(spec.cadence * duration)));
    let sheet = image;
    if (color !== spec.nativeColor) {
      if (!tints.has(image)) tints.set(image, new Map());
      const cached = tints.get(image);
      if (!cached.has(color)) {
        if (cached.size >= 16) cached.delete(cached.keys().next().value);
        cached.set(color, tintSheet(image, color, makeCanvas));
      }
      sheet = cached.get(color);
    }
    ctx.save();
    ctx.scale(size, size);
    if (spec.kind === "snow") snow(ctx, sheet, turn, detail, strength);
    else {
      if (detail === 0) frame(ctx, sheet, 0, -.5, -.5, 1);
      else {
        const time = detail * spec.frames, i = Math.floor(time), u = part(time);
        const shift = u * (.5 + u * (1.5 - u)), motion = Math.min(1, strength * 1.30);
        blend ??= makeCanvas(decorationCellSize, decorationCellSize).getContext("2d");
        blend.clearRect(0, 0, decorationCellSize, decorationCellSize);
        // Add weighted premultiplied colors so layered glow does not gain opacity.
        blend.globalCompositeOperation = "lighter";
        for (const [index, weight] of [[0, 1 - motion], [i, motion * (1 - shift)], [(i + 1) % spec.frames, motion * shift]]) {
          if (!weight) continue;
          blend.globalAlpha = weight;
          frame(blend, sheet, index, 0, 0, decorationCellSize);
        }
        if (spec.kind === "lightning") {
          charge(blend, detail, strength);
          ctx.drawImage(blend.canvas, -.5, -.5, 1, 1);
        } else {
          plume ??= makeCanvas(decorationCellSize, decorationCellSize).getContext("2d");
          curlPlume(plume, blend.canvas, detail, strength);
          ctx.drawImage(plume.canvas, -.5, -.5, 1, 1);
        }
      }
      if (spec.kind === "fire") embers(ctx, color, detail, strength);
    }
    ctx.restore();
  };
}
