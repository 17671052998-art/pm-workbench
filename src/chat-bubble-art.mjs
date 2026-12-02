const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

export function bubbleTemplate(canvas, side) {
  canvas.width = 188;
  canvas.height = 78;
  const ctx = canvas.getContext("2d");
  ctx.save();
  if (side === "right") { ctx.translate(188, 0); ctx.scale(-1, 1); }
  ctx.beginPath();
  ctx.moveTo(33, 5);
  ctx.lineTo(156, 5);
  ctx.quadraticCurveTo(181, 5, 181, 29);
  ctx.lineTo(181, 46);
  ctx.quadraticCurveTo(181, 70, 156, 70);
  ctx.lineTo(34, 70);
  ctx.quadraticCurveTo(26, 70, 20, 66);
  if (side !== "plain") ctx.quadraticCurveTo(15, 71, 5, 70);
  ctx.quadraticCurveTo(14, 65, 13, 55);
  ctx.quadraticCurveTo(10, 49, 10, 38);
  ctx.lineTo(10, 29);
  ctx.quadraticCurveTo(10, 5, 33, 5);
  ctx.closePath();
  ctx.fillStyle = side === "right" ? "#efe7ff" : side === "plain" ? "#e8f0fb" : "#dff6f1";
  ctx.strokeStyle = side === "right" ? "#c0a3f1" : side === "plain" ? "#acc2e2" : "#8bcbbb";
  ctx.lineWidth = 2;
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function edgeDistance(data, a, b) {
  const pa = data[a + 3] / 255, pb = data[b + 3] / 255;
  return Math.abs(data[a + 3] - data[b + 3])
    + Math.abs(data[a] * pa - data[b] * pb) + Math.abs(data[a + 1] * pa - data[b + 1] * pb)
    + Math.abs(data[a + 2] * pa - data[b + 2] * pb);
}

export function recommendBubble({ width, height, data }) {
  function axis(horizontal) {
    const length = horizontal ? width : height, other = horizontal ? height : width;
    const band = Math.max(2, Math.floor(length * .16));
    const lo = Math.max(1, Math.floor(length * .27)), hi = Math.min(length - band, Math.ceil(length * .73) - band);
    const costs = new Float64Array(length);
    for (let p = lo; p < hi + band; p++) {
      for (let q = 0; q < other; q += Math.max(1, Math.floor(other / 100))) {
        const offset = (horizontal ? q * width + p : p * width + q) * 4;
        costs[p] += edgeDistance(data, offset, offset - (horizontal ? 4 : width * 4));
      }
    }
    let best = lo, min = Infinity;
    for (let p = lo; p <= hi; p++) {
      let score = Math.abs((p + band / 2) / length - .5);
      for (let i = p; i < p + band; i++) score += costs[i];
      if (score < min) { min = score; best = p; }
    }
    return [[best, best + band]];
  }

  const inset = (length, margin) => {
    const safe = Math.min(Math.floor((length - 2) / 2), Math.round(length * margin));
    return [safe, length - safe];
  };
  const [x0, x1] = inset(width, .18), [y0, y1] = inset(height, .23);
  return { xRuns: axis(true), yRuns: axis(false), content: { x0, x1, y0, y1 } };
}

export function readNinePatch({ width, height, data }) {
  const fail = () => { throw new Error("无法读取点 9 标记，请使用带 1 px 标记边的 .9.png 源文件。"); };
  const color = (x, y) => {
    const i = (y * width + x) * 4;
    if (data[i + 3] === 0) return false;
    if (data[i + 3] !== 255) return fail();
    if (data[i] === 0 && data[i + 1] === 0 && data[i + 2] === 0) return true;
    if (data[i] === 255 && data[i + 1] === 255 && data[i + 2] === 255) return false;
    return fail();
  };
  if ([[0, 0], [width - 1, 0], [0, height - 1], [width - 1, height - 1]].some(([x, y]) => color(x, y))) fail();
  function scan(size, marked) {
    const runs = [];
    let start = -1;
    for (let i = 0; i <= size; i++) {
      if (i < size && marked(i + 1)) {
        if (start < 0) start = i;
      } else if (start >= 0) {
        runs.push([start, i]);
        start = -1;
      }
    }
    return runs;
  }
  const xRuns = scan(width - 2, (i) => color(i, 0)), yRuns = scan(height - 2, (i) => color(0, i));
  const xPad = scan(width - 2, (i) => color(i, height - 1)), yPad = scan(height - 2, (i) => color(width - 1, i));
  if (!xRuns.length || !yRuns.length || xPad.length > 1 || yPad.length > 1) fail();
  const [x0, x1] = xPad[0] ?? [xRuns[0][0], xRuns.at(-1)[1]];
  const [y0, y1] = yPad[0] ?? [yRuns[0][0], yRuns.at(-1)[1]];
  return { xRuns, yRuns, content: { x0, x1, y0, y1 } };
}

export function writeNinePatch(result, source, rules) {
  const { width, height } = source, { xRuns, yRuns, content: { x0, x1, y0, y1 } } = rules;
  result.width = width + 2; result.height = height + 2;
  const ctx = result.getContext("2d");
  ctx.drawImage(source, 1, 1);
  ctx.fillStyle = "#000";
  for (const [from, to] of xRuns) ctx.fillRect(from + 1, 0, to - from, 1);
  for (const [from, to] of yRuns) ctx.fillRect(0, from + 1, 1, to - from);
  ctx.fillRect(x0 + 1, height + 1, x1 - x0, 1);
  ctx.fillRect(width + 1, y0 + 1, 1, y1 - y0);
}

function stretchTotal(runs) {
  return runs.reduce((sum, [from, to]) => sum + to - from, 0);
}
export function minBubbleSize(source, rules) {
  const { x0, y0, x1, y1 } = rules.content;
  return {
    width: Math.max(source.width - stretchTotal(rules.xRuns) + rules.xRuns.length, x0 + source.width - x1 + 1),
    height: Math.max(source.height - stretchTotal(rules.yRuns) + rules.yRuns.length, y0 + source.height - y1 + 1),
  };
}

export function sliceBubbleAxis(original, target, runs) {
  const total = stretchTotal(runs), budget = target - original + total;
  if (budget < runs.length) throw new Error("目标尺寸太小，无法保留边角。");
  const segments = [];
  let cursor = 0, out = 0, spent = 0, sampled = 0;
  const push = (from, to, length) => {
    if (to <= from) return;
    segments.push({ from, source: to - from, out, length });
    out += length;
  };
  for (const [i, [from, to]] of runs.entries()) {
    push(cursor, from, from - cursor);
    sampled += to - from;
    const next = clamp(Math.round(sampled * budget / total), spent + 1, budget - (runs.length - i - 1));
    push(from, to, next - spent);
    spent = next;
    cursor = to;
  }
  push(cursor, original, original - cursor);
  return segments;
}

export function drawBubble(result, source, rules, width, height) {
  const columns = sliceBubbleAxis(source.width, width, rules.xRuns), rows = sliceBubbleAxis(source.height, height, rules.yRuns);
  result.width = width; result.height = height;
  const ctx = result.getContext("2d");
  for (const x of columns) for (const y of rows) {
    ctx.drawImage(source, x.from, y.from, x.source, y.source, x.out, y.out, x.length, y.length);
  }
  return ctx;
}

export function bubblePadding(source, rules) {
  const { x0, y0, x1, y1 } = rules.content;
  return { left: x0, right: source.width - x1, top: y0, bottom: source.height - y1 };
}

export function bubbleConfig(source, rules, filename) {
  const { width, height } = source, { xRuns, yRuns } = rules;
  const config = { version: 1, image: filename, unit: "px", width, height,
    stretch: { x: xRuns, y: yRuns }, padding: bubblePadding(source, rules) };
  if (xRuns.length === 1 && yRuns.length === 1) config.capInsets = {
    left: xRuns[0][0], right: width - xRuns[0][1], top: yRuns[0][0], bottom: height - yRuns[0][1],
  };
  return config;
}

export function scanBubbleBounds({ width, height, data }) {
  let x0 = width, y0 = height, x1 = 0, y1 = 0;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    if (!data[(y * width + x) * 4 + 3]) continue;
    x0 = Math.min(x0, x); y0 = Math.min(y0, y);
    x1 = Math.max(x1, x + 1); y1 = Math.max(y1, y + 1);
  }
  return { x0, y0, x1, y1 };
}
