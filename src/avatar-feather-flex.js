import { samplePartPixel } from "./avatar-part-warp.js";

const tau = 2 * Math.PI;

export function makeFeatherFlex(image, root, makeCanvas) {
  const scale = Math.min(1, 320 / Math.max(image.width, image.height));
  const w = Math.round(image.width * scale), h = Math.round(image.height * scale);
  const pad = Math.ceil(Math.max(w, h) * .105) + 2;
  const surface = makeCanvas(w + pad * 2, h + pad * 2);
  const { width, height } = surface;
  const ctx = surface.getContext("2d", { willReadFrequently: true });
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(image, pad, pad, w, h);
  const base = ctx.getImageData(0, 0, width, height).data;
  const frame = ctx.createImageData(width, height);
  frame.data.set(base);
  const rx = pad + w * root[0], ry = pad + h * root[1];
  const dx = pad + w * .11 - rx, dy = pad + h * .045 - ry;
  const length = Math.hypot(dx, dy), tx = dx / length, ty = dy / length;
  const nx = ty, ny = -tx;
  const cosine = new Float32Array(width * height), sine = new Float32Array(width * height);
  for (let y = 0, i = 0; y < height; y++) for (let x = 0; x < width; x++, i++) {
    const u = ((x - rx) * tx + (y - ry) * ty) / length;
    if (u <= .20) continue;
    const across = ((x - rx) * nx + (y - ry) * ny) / length;
    const arc = Math.min(1.08, (u - .20) / .80);
    const amplitude = length * .104 * arc * arc;
    const lag = 1.75 * arc + .6 * across;
    cosine[i] = amplitude * Math.cos(lag);
    sine[i] = amplitude * Math.sin(lag);
  }

  let lastTurn, lastStrength;
  function paint(turn, intensity) {
    if (lastTurn === turn && lastStrength === intensity) return;
    lastTurn = turn;
    lastStrength = intensity;
    const angle = turn * tau;
    const sn = Math.sin(angle) * intensity, cs = Math.cos(angle) * intensity;
    const { data } = frame;
    for (let y = 0, i = 0; y < height; y++) for (let x = 0; x < width; x++, i++) {
      if (cosine[i] === 0 && sine[i] === 0) continue;
      const bend = sn * cosine[i] - cs * sine[i];
      // The inner region is never moved; phase lag and curvature increase toward the tip.
      samplePartPixel(base, width, height, data, i * 4, x - nx * bend, y - ny * bend);
    }
    ctx.putImageData(frame, 0, 0);
  }
  return { surface, paint, padding: [pad / w, pad / h] };
}
