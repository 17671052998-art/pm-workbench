export const yyRide = { width: 1200, height: 1300, colorWidth: 600, fps: 24, frames: 120, seconds: 5 };
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

// The YY reference's RGB half is premultiplied against black.
export function decodeYYHalves(context, video, width, height, packed) {
  if (packed.width !== width * 2 || packed.height !== height) {
    packed.width = width * 2;
    packed.height = height;
  }
  const pctx = packed.getContext("2d", { willReadFrequently: true });
  pctx.drawImage(video, 0, 0, packed.width, height);
  const frame = pctx.getImageData(0, 0, packed.width, height).data;
  const pixels = context.createImageData(width, height);
  for (let y = 0, dst = 0; y < height; y++) for (let x = 0; x < width; x++, dst += 4) {
    const rgb = (y * packed.width + x) * 4, mask = rgb + width * 4;
    const value = (frame[mask] + frame[mask + 1] + frame[mask + 2]) / 3;
    const a = value < 4 ? 0 : value > 251 ? 255 : value;
    if (!a) continue;
    pixels.data[dst + 3] = a;
    for (let c = 0; c < 3; c++) pixels.data[dst + c] = frame[rgb + c] * 255 / a;
  }
  context.putImageData(pixels, 0, 0);
}

export function rideFrameBox(avatarBox, imageWidth, imageHeight, scale) {
  const fit = avatarBox.diameter * scale / 100 / Math.max(imageWidth, imageHeight);
  const width = Math.max(1, Math.round(imageWidth * fit)), height = Math.max(1, Math.round(imageHeight * fit));
  return {
    x: Math.round(avatarBox.x + (avatarBox.diameter - width) / 2),
    y: Math.round(avatarBox.y + (avatarBox.diameter - height) / 2), width, height,
  };
}

export function validRideWatermarks(boxes) {
  return Array.isArray(boxes) && boxes.length <= 3 && boxes.every(({ x, y, w, h }) => [x, y, w, h].every(Number.isFinite)
    && x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= 1.000001 && y + h <= 1.000001 && w * h <= .28);
}

// A small stationary mark can be replaced with spatially interpolated nearby pixels.
// Do this before color keying, or interpolate native alpha when the source already has it.
export function repairRideWatermarks({ width, height, data }, boxes) {
  if (!boxes.length) return;
  for (const box of boxes) {
    const x0 = clamp(Math.floor(box.x * width), 0, width - 1);
    const y0 = clamp(Math.floor(box.y * height), 0, height - 1);
    const x1 = clamp(Math.ceil((box.x + box.w) * width), x0 + 1, width);
    const y1 = clamp(Math.ceil((box.y + box.h) * height), y0 + 1, height);
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      let r = 0, g = 0, b = 0, a = 0, weight = 0;
      const add = (p, distance) => {
        const k = 1 / distance ** 2, alpha = data[p + 3] * k;
        r += data[p] * alpha; g += data[p + 1] * alpha; b += data[p + 2] * alpha;
        a += alpha; weight += k;
      };
      if (x0 > 0) add((y * width + x0 - 1) * 4, x - x0 + 1);
      if (x1 < width) add((y * width + x1) * 4, x1 - x);
      if (y0 > 0) add(((y0 - 1) * width + x) * 4, y - y0 + 1);
      if (y1 < height) add((y1 * width + x) * 4, y1 - y);
      const p = (y * width + x) * 4;
      data[p] = a ? r / a : 0;
      data[p + 1] = a ? g / a : 0;
      data[p + 2] = a ? b / a : 0;
      data[p + 3] = weight ? a / weight : 0;
    }
  }
}

export function paintYYHalves(source, packedContext, mask) {
  const left = yyRide.colorWidth, { width, height } = yyRide;
  const x = Math.floor((left - source.width) / 2), y = Math.floor((height - source.height) / 2);
  packedContext.fillStyle = "#000";
  packedContext.fillRect(0, 0, width, height);
  packedContext.drawImage(source, x, y);
  const src = source.getContext("2d").getImageData(0, 0, source.width, source.height).data;
  for (let i = 0; i < src.length; i += 4) {
    mask.data[i] = mask.data[i + 1] = mask.data[i + 2] = src[i + 3];
  }
  packedContext.putImageData(mask, left + x, y);
}
