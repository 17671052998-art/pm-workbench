// Inverse-sample deformation for a raster part whose cut edge must stay pinned.
function influenceField(width, height, pins, margin, reach) {
  const distances = new Float32Array(width * height).fill(Infinity);
  for (const [x, y] of pins) distances[(y + margin) * width + x + margin] = 0;
  const diagonal = Math.SQRT2;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const i = y * width + x;
    if (x) distances[i] = Math.min(distances[i], distances[i - 1] + 1);
    if (y) {
      distances[i] = Math.min(distances[i], distances[i - width] + 1);
      if (x) distances[i] = Math.min(distances[i], distances[i - width - 1] + diagonal);
      if (x + 1 < width) distances[i] = Math.min(distances[i], distances[i - width + 1] + diagonal);
    }
  }
  for (let y = height - 1; y >= 0; y--) for (let x = width - 1; x >= 0; x--) {
    const i = y * width + x;
    if (x + 1 < width) distances[i] = Math.min(distances[i], distances[i + 1] + 1);
    if (y + 1 < height) {
      distances[i] = Math.min(distances[i], distances[i + width] + 1);
      if (x) distances[i] = Math.min(distances[i], distances[i + width - 1] + diagonal);
      if (x + 1 < width) distances[i] = Math.min(distances[i], distances[i + width + 1] + diagonal);
    }
  }
  for (let i = 0; i < distances.length; i++) {
    const t = Math.max(0, Math.min(1, (distances[i] - 1.5) / reach));
    distances[i] = t * t * (3 - 2 * t);
  }
  return distances;
}

export function makePinnedPart(layer, span, makeCanvas) {
  const { canvas, pins } = layer;
  const reach = Math.max(5, Math.min(Math.min(canvas.width, canvas.height) * .52, span * .052));
  const margin = Math.ceil(reach * .49) + 2;
  const width = canvas.width + margin * 2, height = canvas.height + margin * 2;
  const surface = makeCanvas(width, height), ctx = surface.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(canvas, margin, margin);
  const original = ctx.getImageData(0, 0, width, height).data;
  return { surface, ctx, original, frame: ctx.createImageData(width, height), weights: influenceField(width, height, pins, margin, reach), reach, margin };
}

export function samplePartPixel(source, width, height, output, at, x, y) {
  const u = Math.floor(x), v = Math.floor(y);
  if (u < 0 || v < 0 || u + 1 >= width || v + 1 >= height) {
    output[at + 3] = 0;
    return;
  }
  const row = (v * width + u) * 4, below = row + width * 4;
  const fx = x - u, fy = y - v;
  // Premultiplied sampling avoids dragging transparent RGB into the feather edge.
  const a = source[row + 3] * (1 - fx) * (1 - fy);
  const b = source[row + 7] * fx * (1 - fy);
  const c = source[below + 3] * (1 - fx) * fy;
  const d = source[below + 7] * fx * fy;
  const alpha = a + b + c + d;
  output[at + 3] = alpha;
  if (alpha) for (let k = 0; k < 3; k++) {
    output[at + k] = (source[row + k] * a + source[row + 4 + k] * b + source[below + k] * c + source[below + 4 + k] * d) / alpha;
  }
}

export function paintPinnedPart(warp, movement) {
  const { frame, original, weights, ctx } = warp;
  const { width, height, data } = frame;
  const { dx, dy, radians, scale } = movement;
  const cosine = Math.cos(radians) / scale, sine = Math.sin(radians) / scale;
  const cx = (width - 1) / 2, cy = (height - 1) / 2;
  for (let y = 0, i = 0; y < height; y++) {
    const rowX = cx + sine * (y - cy - dy) - cosine * (cx + dx);
    const rowY = cy + cosine * (y - cy - dy) + sine * (cx + dx);
    for (let x = 0; x < width; x++, i++) {
      const weight = weights[i], dest = i * 4;
      if (!weight) {
        for (let k = 0; k < 4; k++) data[dest + k] = original[dest + k];
        continue;
      }
      const sx = x + weight * (rowX + cosine * x - x), sy = y + weight * (rowY - sine * x - y);
      samplePartPixel(original, width, height, data, dest, sx, sy);
    }
  }
  ctx.putImageData(frame, 0, 0);
}
