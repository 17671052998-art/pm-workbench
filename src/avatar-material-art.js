import { makePinnedPart, paintPinnedPart } from "./avatar-part-warp.js";

export const motionGroups = [
  { label: "晃动与形变", options: [
    ["swing", "左右摆荡"], ["wobble", "轻晃回弹"], ["shake", "快速抖动"],
    ["flutter", "羽翼颤动"], ["float", "上下浮动"], ["bounce", "俏皮弹跳"], ["pop", "弹性缩放"],
  ] },
  { label: "光效与静止", options: [
    ["sweep", "流光扫过"], ["breathe", "呼吸明暗"], ["twinkle", "星芒闪烁"],
    ["aurora", "彩光渐变"], ["still", "保持静止"],
  ] },
];
export const partMotions = motionGroups.flatMap(({ options }) => options);
const baseParts = [
  ["主环 / 其余", "sweep"], ["顶部饰件", "twinkle"], ["左侧饰件", "aurora"],
  ["右侧饰件", "aurora"], ["底部饰件", "breathe"],
];
export const maxParts = 8;
const motionAngle = Math.PI * 2;
const isMovingPart = (motion) => motionGroups[0].options.some(([key]) => key === motion);

function colorAt(data, p) {
  return Array.from(data.subarray(p * 4, p * 4 + 3));
}
const colorDistance = (a, b) => Math.max(...a.map((value, i) => Math.abs(value - b[i])));
export function inspectMaterial({ data, width, height }) {
  let transparent = 0;
  for (let i = 3; i < data.length; i += 4) transparent += data[i] < 8;
  const samples = [0, width - 1, width * (height - 1), width * height - 1].map((p) => colorAt(data, p));
  const corner = samples.reduce((best, rgb) => {
    const score = (color) => samples.filter((other) => colorDistance(color, other) <= 14).length;
    return score(rgb) > score(best) ? rgb : best;
  });
  return { transparent: transparent > data.length / 4 * .005, color: "#" + corner.map((v) => v.toString(16).padStart(2, "0")).join("") };
}

export function removeMaterialBackground(source, color, tolerance) {
  const { width, height, data } = source;
  const rgb = color.slice(1).match(/../g).map((v) => parseInt(v, 16));
  const bytes = new Uint8ClampedArray(data);
  const seen = new Uint8Array(width * height);
  const queue = new Int32Array(seen.length);
  const distance = (k) => Math.max(Math.abs(data[k] - rgb[0]), Math.abs(data[k + 1] - rgb[1]), Math.abs(data[k + 2] - rgb[2]));
  let head = 0, tail = 0;
  const visit = (p) => {
    if (seen[p]) return;
    seen[p] = 1;
    if (data[p * 4 + 3] === 0 || distance(p * 4) <= tolerance) queue[tail++] = p;
  };
  for (let x = 0; x < width; x++) { visit(x); visit((height - 1) * width + x); }
  for (let y = 0; y < height; y++) { visit(y * width); visit(y * width + width - 1); }
  visit(Math.floor(height / 2) * width + Math.floor(width / 2));
  while (head < tail) {
    const p = queue[head++], x = p % width;
    bytes.fill(0, p * 4, p * 4 + 4);
    if (x > 0) visit(p - 1);
    if (x + 1 < width) visit(p + 1);
    if (p >= width) visit(p - width);
    if (p + width < seen.length) visit(p + width);
  }
  // Blend only the immediate, background-colored fringe; do not erode the subject.
  const fadeWidth = 18;
  for (let i = 0; i < tail; i++) {
    const p = queue[i], x = p % width;
    for (const neighbor of [x ? p - 1 : -1, x + 1 < width ? p + 1 : -1, p - width, p + width]) {
      const k = neighbor * 4;
      if (neighbor < 0 || neighbor >= seen.length || !bytes[k + 3] || bytes[k + 3] !== data[k + 3]) continue;
      const delta = distance(k);
      if (delta > tolerance && delta < tolerance + fadeWidth) {
        const alpha = (delta - tolerance) / fadeWidth;
        for (let c = 0; c < 3; c++) bytes[k + c] = rgb[c] + (data[k + c] - rgb[c]) / alpha;
        bytes[k + 3] = Math.round(data[k + 3] * alpha);
      }
    }
  }
  return { width, height, data: bytes };
}

export function materialBounds({ width, height, data }) {
  let left = width, top = height, right = -1, bottom = -1, count = 0;
  for (let p = 0; p < width * height; p++) {
    if (data[4 * p + 3] < 8) continue;
    const x = p % width, y = Math.floor(p / width);
    left = Math.min(left, x); right = Math.max(right, x);
    top = Math.min(top, y); bottom = Math.max(bottom, y);
    count++;
  }
  return count ? { left, top, right, bottom, count } : null;
}

export function autoMaterialParts(source) {
  const { width, height, data } = source;
  const map = new Uint8Array(width * height);
  const bounds = materialBounds(source);
  if (!bounds) throw new Error("没有检测到可用的头像框。试试降低去底容差，或更换素材。");
  const { left, top, right, bottom } = bounds;
  const w = right - left + 1, h = bottom - top + 1;
  const leftSeam = wingBoundary(source, bounds, false);
  const rightSeam = wingBoundary(source, bounds, true);
  for (let p = 0; p < map.length; p++) {
    if (!data[p * 4 + 3]) continue;
    const x = (p % width - left + .5) / w;
    const row = Math.floor(p / width) - top;
    const y = (row + .5) / h;
    const center = Math.abs(x - .5);
    // These guides are spatial suggestions, not semantic object detection.
    if (y < .185 && center < .19 && y + center * .36 < .215) map[p] = 1;
    else if (y > .785 && center < .24 && y - center * .42 > .77) map[p] = 4;
    else if (y > .12 && y < .91 && ((p % width) < leftSeam[row] || (p % width) > rightSeam[row])) map[p] = x < .5 ? 2 : 3;
  }
  const parts = baseParts.map(([name, motion], id) => ({ id, name, motion, strength: id === 0 ? 42 : 62 }));
  return { map, parts };
}

function wingBoundary({ width, data }, { left, top, right, bottom }, flip) {
  const w = right - left + 1, h = bottom - top + 1;
  const track = new Int32Array(h);
  const radius = Math.max(1, Math.round(w * .052));
  const span = radius * 2 + 1;
  const links = new Int16Array(h * span);
  const guides = new Int32Array(h);
  let previous = new Float32Array(span), current = new Float32Array(span);
  for (let row = 0; row < h; row++) {
    const y = (row + .5) / h;
    const guide = .15 + .17 * Math.max(0, (y - .46) / .47) ** 1.6 + .025 * Math.max(0, (.42 - y) / .42);
    guides[row] = Math.round(flip ? right - w * guide : left + w * guide);
    for (let i = 0; i < span; i++) {
      const x = Math.max(left, Math.min(right, guides[row] + i - radius));
      const offset = ((top + row) * width + x) * 4;
      const pixelCost = data[offset + 3] / 255;
      const distance = (i - radius) / radius;
      let best = 0;
      let score = 0;
      if (row) {
        score = Infinity;
        const prior = Math.max(0, Math.min(span - 1, i + guides[row] - guides[row - 1]));
        for (let j = Math.max(0, prior - 3); j <= Math.min(span - 1, prior + 3); j++) {
          const candidate = previous[j] + Math.abs(j - prior) * .28;
          if (candidate < score) { best = j; score = candidate; }
        }
      }
      current[i] = score + pixelCost * 1.7 + distance ** 2 * 1.9;
      links[row * span + i] = best;
    }
    [previous, current] = [current, previous];
  }
  let end = previous.indexOf(Math.min(...previous));
  for (let row = h - 1; row >= 0; row--) {
    track[row] = Math.max(left, Math.min(right, guides[row] + end - radius));
    end = links[row * span + end];
  }
  return track;
}

export function assignMaterialPart(source, map, polygon, id, replace) {
  const { width, height, data } = source;
  const next = map.slice();
  if (replace) for (let p = 0; p < next.length; p++) if (next[p] === id) next[p] = 0;
  // Intersections are calculated once per row, keeping freehand edits fast on large images.
  let hits = 0;
  for (let y = 0; y < height; y++) {
    const cuts = [], scanY = (y + .5) / height;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const a = polygon[j], b = polygon[i];
      if ((a[1] > scanY) !== (b[1] > scanY)) cuts.push(a[0] + (scanY - a[1]) * (b[0] - a[0]) / (b[1] - a[1]));
    }
    cuts.sort((a, b) => a - b);
    for (let i = 0; i + 1 < cuts.length; i += 2) {
      const begin = Math.max(0, Math.ceil(cuts[i] * width - .5));
      const end = Math.min(width, Math.ceil(cuts[i + 1] * width - .5));
      for (let x = begin; x < end; x++) {
        const p = y * width + x;
        if (data[p * 4 + 3]) { next[p] = id; hits++; }
      }
    }
  }
  return hits ? next : null;
}

export function buildMaterialLayers(source, map, parts, makeCanvas) {
  const { width, height, data } = source;
  const boxes = parts.map((part) => ({ ...part, left: width, top: height, right: -1, bottom: -1, pins: [] }));
  const joins = new Uint8Array(map.length);
  const owners = new Map(boxes.map((part) => [part.id, part]));
  for (let p = 0; p < map.length; p++) {
    if (!data[p * 4 + 3]) continue;
    const box = owners.get(map[p]);
    const x = p % width, y = Math.floor(p / width);
    box.left = Math.min(box.left, x); box.right = Math.max(box.right, x);
    box.top = Math.min(box.top, y); box.bottom = Math.max(box.bottom, y);
    const below = p + width < map.length;
    for (const q of [x + 1 < width ? p + 1 : -1, below ? p + width : -1,
      below && x > 0 ? p + width - 1 : -1, below && x + 1 < width ? p + width + 1 : -1]) {
      if (q >= 0 && data[q * 4 + 3] && map[q] !== map[p]) joins[p] = joins[q] = 1;
    }
  }
  const layers = boxes.filter((box) => box.right >= 0);
  for (const layer of layers) {
    layer.canvas = makeCanvas(layer.right - layer.left + 1, layer.bottom - layer.top + 1);
    layer.effect = makeCanvas(layer.canvas.width, layer.canvas.height);
    layer.ctx = layer.effect.getContext("2d");
    const ctx = layer.canvas.getContext("2d");
    const tile = ctx.createImageData(layer.canvas.width, layer.canvas.height);
    for (let y = layer.top; y <= layer.bottom; y++) {
      for (let x = layer.left; x <= layer.right; x++) {
        const p = y * width + x;
        if (map[p] !== layer.id || !data[p * 4 + 3]) continue;
        if (joins[p]) layer.pins.push([x - layer.left, y - layer.top]);
        const i = ((y - layer.top) * layer.canvas.width + x - layer.left) * 4;
        tile.data.set(data.subarray(p * 4, p * 4 + 4), i);
      }
    }
    ctx.putImageData(tile, 0, 0);
  }
  const pad = Math.ceil(Math.max(width, height) * .045);
  return { width, height, layers, pad, makeCanvas, surface: makeCanvas(width + pad * 2, height + pad * 2) };
}

export function materialPlacement(size, width, height) {
  const scale = size * .91 / Math.max(width, height);
  return { scale, x: (size - width * scale) / 2, y: (size - height * scale) / 2 };
}

function lightLayer(layer, mode, phase, strength) {
  const { ctx, canvas, effect } = layer;
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(canvas, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = "source-atop";
  const angle = motionAngle * phase;
  if (mode === "sweep") {
    const x = (phase * 1.8 - .4) * w;
    const spread = Math.max(1, .28 * w);
    const gradient = ctx.createLinearGradient(x - spread, 0, x + spread, h * .20);
    gradient.addColorStop(0, "#fff0");
    gradient.addColorStop(.5, "rgba(255,251,222," + strength * .82 + ")");
    gradient.addColorStop(1, "#fff0");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
  } else if (mode === "breathe") {
    const op = Math.cos(angle);
    ctx.fillStyle = op < 0 ? "#121832" : "#fff6d3";
    ctx.globalAlpha = Math.abs(op) * strength * .31;
    ctx.fillRect(0, 0, w, h);
  } else if (mode === "aurora") {
    const hue = phase * 360;
    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, "hsla(" + hue + ",100%,80%," + strength * .50 + ")");
    gradient.addColorStop(1, "hsla(" + (hue + 135) + ",100%,74%," + strength * .5 + ")");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
  } else if (mode === "twinkle") {
    // Anchor small highlights on real foreground pixels, not the empty area of the crop.
    layer.sparks ??= getSparks(canvas);
    for (const [i, [x, y]] of layer.sparks.entries()) {
      const wave = (.5 + .5 * Math.cos(angle + i * 2.399)) ** 6;
      const radius = Math.max(1, Math.min(w, h) * .16);
      const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
      glow.addColorStop(0, "rgba(255,252,219," + wave * strength + ")");
      glow.addColorStop(1, "#fff0");
      ctx.fillStyle = glow;
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }
  }
  ctx.restore();
  return effect;
}

function getSparks(canvas) {
  const { width, height } = canvas;
  const data = canvas.getContext("2d").getImageData(0, 0, width, height).data;
  const candidates = [];
  const stride = Math.max(1, Math.floor(Math.min(width, height) / 18));
  for (let y = 0; y < height; y += stride) for (let x = 0; x < width; x += stride) {
    if (data[4 * (y * width + x) + 3] > 185) candidates.push([x, y]);
  }
  return Array.from({ length: Math.min(7, candidates.length) }, (_, i) => candidates[Math.floor(candidates.length * (i + .5) / Math.min(7, candidates.length))]);
}

function drawPartMovement(out, scene, layer, mode, phase, amount) {
  const { left, top, canvas } = layer;
  const span = Math.max(scene.width, scene.height);
  const angle = motionAngle * phase, wave = Math.sin(angle);
  let dx = 0, dy = 0, radians = 0, grow = 0;
  switch (mode) {
    case "float": dy = wave * span * .033; break;
    case "swing": dx = wave * span * .018; radians = wave * .24; break;
    case "wobble": radians = .18 * wave + .13 * Math.sin(2 * angle); dy = -span * .012 * Math.cos(angle); break;
    case "shake": dx = span * .022 * Math.sin(4 * angle); dy = span * .009 * Math.sin(7 * angle); break;
    case "flutter": radians = .24 * Math.sin(3 * angle); grow = .05 * wave; break;
    case "bounce": dy = -span * .049 * Math.max(0, wave) ** 2; break;
    case "pop": grow = .14 * wave; break;
  }
  if (layer.pins.length && !layer.warp) layer.warp = makePinnedPart(layer, span, scene.makeCanvas);
  const reach = layer.warp?.reach;
  const limit = reach ? reach * .46 : scene.pad - .5;
  const radius = Math.hypot(canvas.width, canvas.height) / 2;
  const maxOffset = Math.hypot(dx, dy) + radius * (Math.abs(radians) + Math.abs(grow));
  const gain = amount * Math.min(1, limit / Math.max(maxOffset, .001));
  const movement = { dx: dx * gain, dy: dy * gain, radians: radians * gain, scale: 1 + grow * gain };
  if (layer.warp) {
    paintPinnedPart(layer.warp, movement);
    out.drawImage(layer.warp.surface, left - layer.warp.margin, top - layer.warp.margin);
  } else {
    const cx = canvas.width / 2, cy = canvas.height / 2;
    out.save();
    out.translate(left + cx + movement.dx, top + cy + movement.dy);
    out.rotate(movement.radians);
    out.scale(movement.scale, movement.scale);
    out.drawImage(canvas, -cx, -cy);
    out.restore();
  }
}

export function drawMaterial(ctx, size, scene, parts, progress = 0, only = null, animate = true) {
  ctx.clearRect(0, 0, size, size);
  if (!scene) return;
  const { width, height, surface, layers, pad } = scene;
  const out = surface.getContext("2d");
  out.clearRect(0, 0, surface.width, surface.height);
  out.save();
  out.translate(pad, pad);
  for (const layer of layers) {
    if (only !== null && layer.id !== only) continue;
    const { motion, strength } = parts.find(({ id }) => id === layer.id);
    const mode = animate ? motion : "still";
    const amount = strength / 100;
    const phase = (progress + layer.id * .173) % 1;
    if (mode === "still" || !amount) out.drawImage(layer.canvas, layer.left, layer.top);
    else if (isMovingPart(mode)) drawPartMovement(out, scene, layer, mode, phase, amount);
    else out.drawImage(lightLayer(layer, mode, phase, amount), layer.left, layer.top);
  }
  out.restore();
  const { x, y, scale } = materialPlacement(size, width, height);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(surface, x - pad * scale, y - pad * scale, surface.width * scale, surface.height * scale);
}

export function hasMaterialMotion(scene, parts) {
  return scene?.layers.some((layer) => parts.some((part) => part.id === layer.id && part.strength > 0
    && part.motion !== "still")) ?? false;
}
