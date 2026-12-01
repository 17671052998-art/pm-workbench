// Full-canvas animation packing per the WebP RIFF container specification.
// Pixel compression is handled by the browser's native WebP encoder.
const fourCC = (bytes, offset) => String.fromCharCode(...bytes.subarray(offset, offset + 4));
const putFourCC = (bytes, offset, tag) => {
  for (let i = 0; i < 4; i++) bytes[offset + i] = tag.charCodeAt(i);
};
function put24(bytes, offset, value) {
  bytes[offset] = value;
  bytes[offset + 1] = value >> 8;
  bytes[offset + 2] = value >> 16;
}

function imageChunks(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (bytes.length < 20 || fourCC(bytes, 0) !== "RIFF" || fourCC(bytes, 8) !== "WEBP"
    || view.getUint32(4, true) + 8 !== bytes.length) throw new Error("浏览器没有生成有效的 WebP 图像。");
  let alpha = null, image = null, losslessAlpha = false;
  for (let i = 12; i + 8 <= bytes.length;) {
    const tag = fourCC(bytes, i);
    const length = view.getUint32(i + 4, true);
    const end = i + 8 + length + (length & 1);
    if (end > bytes.length) throw new Error("WebP 帧数据不完整。");
    if (tag === "ALPH") alpha = bytes.subarray(i, end);
    if (tag === "VP8 " || tag === "VP8L") {
      image = bytes.subarray(i, end);
      losslessAlpha = tag === "VP8L" && length >= 5 && !!(bytes[i + 12] & 0x10);
      if (tag === "VP8L") alpha = null;
    }
    i = end;
  }
  if (!image) throw new Error("WebP 帧缺少有效的图像数据。");
  return { chunks: alpha ? [alpha, image] : [image], hasAlpha: !!alpha || losslessAlpha };
}

export function packAnimatedWebP(frames, width, height, frameMS) {
  const images = frames.map(imageChunks);
  const sizes = images.map(({ chunks }) => chunks.reduce((sum, chunk) => sum + chunk.length, 16));
  const out = new Uint8Array(44 + sizes.reduce((sum, size) => sum + size + 8, 0));
  const view = new DataView(out.buffer);
  function header(offset, tag, size) {
    putFourCC(out, offset, tag);
    view.setUint32(offset + 4, size, true);
  }
  header(0, "RIFF", out.length - 8);
  putFourCC(out, 8, "WEBP");
  header(12, "VP8X", 10);
  out[20] = 0x02 | (images.some(({ hasAlpha }) => hasAlpha) ? 0x10 : 0);
  put24(out, 24, width - 1);
  put24(out, 27, height - 1);
  header(30, "ANIM", 6); // Transparent background, unlimited loops.
  let offset = 44;
  for (const [i, { chunks }] of images.entries()) {
    header(offset, "ANMF", sizes[i]);
    put24(out, offset + 14, width - 1);
    put24(out, offset + 17, height - 1);
    put24(out, offset + 20, Math.round((i + 1) * frameMS) - Math.round(i * frameMS));
    out[offset + 23] = 0x02; // Replace the previous frame, including its alpha.
    offset += 24;
    for (const chunk of chunks) {
      out.set(chunk, offset);
      offset += chunk.length;
    }
  }
  return out;
}
