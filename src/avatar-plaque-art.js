export const plaquePixelWidth = 640;
export const plaquePixelHeight = 152;
export const plaqueMaxCharacters = 18;
export const plaqueWidthRange = [42, 82];
export const plaqueYRange = [67, 90];
export const plaqueBase = "plaque-violet";

export const plaqueFills = [
  { id: "solid", name: "纯色" },
  { id: "gold", name: "锤纹金箔", asset: "plaque-gold", color: "#ffdb77" },
  { id: "crystal", name: "紫晶切面", asset: "plaque-crystal", color: "#d3b7ff" },
  { id: "pearl", name: "银色贝母", asset: "plaque-pearl", color: "#e4f3ff" },
];
export const plaqueAssets = [plaqueBase, ...plaqueFills.flatMap(({ asset }) => asset ? [asset] : [])];
export const defaultPlaque = Object.freeze({
  enabled: false, background: true, text: "TOP 2", fill: "gold", color: "#ffdb77", tint: false,
  rim: "#401b18", font: "bold", embossed: true, width: 65, y: 85,
});

const faces = {
  bold: '900 {size}px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',
  serif: '700 {size}px Georgia, "Songti SC", "SimSun", serif',
};

export function limitPlaqueText(value) {
  return Array.from(value.replace(/\p{Cc}/gu, " ")).slice(0, plaqueMaxCharacters).join("");
}

export function visiblePlaque(settings) {
  return settings.enabled && (settings.background || Boolean(settings.text.trim()));
}

export function requiredPlaqueImages(settings) {
  if (!visiblePlaque(settings)) return [];
  const fill = settings.text.trim() && plaqueFills.find(({ id }) => id === settings.fill);
  return [...(settings.background ? [plaqueBase] : []), ...(fill?.asset ? [fill.asset] : [])];
}

export function drawAvatarPlaque(ctx, size, { image, width, y }) {
  const w = size * width / 100, h = w * plaquePixelHeight / plaquePixelWidth;
  ctx.drawImage(image, (size - w) / 2, size * y / 100 - h / 2, w, h);
}

export function readAvatarPlaque(payload, makeCanvas) {
  if (payload == null) return null;
  const { data, width, y } = payload;
  if (!(data instanceof Uint8ClampedArray) || data.length !== plaquePixelWidth * plaquePixelHeight * 4
    || !Number.isInteger(width) || width < plaqueWidthRange[0] || width > plaqueWidthRange[1]
    || !Number.isInteger(y) || y < plaqueYRange[0] || y > plaqueYRange[1]) {
    throw new Error("文字牌数据有误，请重新导出。");
  }
  const image = makeCanvas(plaquePixelWidth, plaquePixelHeight);
  const ctx = image.getContext("2d");
  const pixels = ctx.createImageData(image.width, image.height);
  pixels.data.set(data);
  ctx.putImageData(pixels, 0, 0);
  return { image, width, y };
}

function drawPlate(ctx, plate, w, h) {
  // Stretch only the middle; the gold bevel and jewels at the ends keep their proportions.
  const sw = plate.width, sh = plate.height;
  const cap = Math.round(sw * .135), end = Math.round(cap * h / sh);
  ctx.drawImage(plate, cap - 1, 0, sw - 2 * cap + 2, sh, end - 1, 0, w - 2 * end + 2, h);
  ctx.drawImage(plate, 0, 0, cap, sh, 0, 0, end, h);
  ctx.drawImage(plate, sw - cap, 0, cap, sh, w - end, 0, end, h);
}

function letterLayout(ctx, w, h, settings) {
  const text = settings.text.trim();
  const face = faces[settings.font] || faces.bold;
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "center";
  ctx.font = face.replace("{size}", 120);
  const metrics = ctx.measureText(text);
  const maxW = w * (settings.background ? .73 : .91);
  const maxH = h * (settings.background ? .54 : .69);
  const bounds = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
  const size = 120 * Math.min(maxW / Math.max(1, metrics.width), maxH / Math.max(1, bounds));
  const font = face.replace("{size}", Math.max(1, Math.round(size)));
  ctx.font = font;
  const placed = ctx.measureText(text);
  const x = (w + placed.actualBoundingBoxLeft - placed.actualBoundingBoxRight) / 2;
  const y = (h + placed.actualBoundingBoxAscent - placed.actualBoundingBoxDescent) / 2;
  const top = y - placed.actualBoundingBoxAscent;
  const high = Math.max(1, placed.actualBoundingBoxAscent + placed.actualBoundingBoxDescent);
  const textLeft = x - placed.actualBoundingBoxLeft;
  const textWide = Math.max(1, placed.actualBoundingBoxLeft + placed.actualBoundingBoxRight);
  return { text, font, x, y, top, high, textLeft, textWide };
}

export function makeAvatarPlaque(makeCanvas) {
  const w = plaquePixelWidth, h = plaquePixelHeight;
  const image = makeCanvas(w, h), mask = makeCanvas(w, h), face = makeCanvas(w, h);
  const ctx = image.getContext("2d"), ink = mask.getContext("2d"), fill = face.getContext("2d");
  for (const painter of [ctx, fill]) painter.imageSmoothingQuality = "high";

  return (settings, images) => {
    if (!visiblePlaque(settings)) return null;
    ctx.clearRect(0, 0, w, h);
    if (settings.background && images.has(plaqueBase)) drawPlate(ctx, images.get(plaqueBase), w, h);
    if (!settings.text.trim()) return { image, width: settings.width, y: settings.y };

    const { text, font, x, y, top, high, textLeft, textWide } = letterLayout(ctx, w, h, settings);
    const texture = images.get(plaqueFills.find(({ id }) => id === settings.fill)?.asset);
    ink.clearRect(0, 0, w, h);
    ink.font = font;
    ink.textAlign = "center";
    ink.textBaseline = "alphabetic";
    ink.fillText(text, x, y);

    fill.clearRect(0, 0, w, h);
    fill.save();
    fill.fillStyle = settings.color;
    fill.fillRect(0, 0, w, h);
    if (texture) {
      const scale = Math.max(textWide / texture.width, high / texture.height);
      const dw = texture.width * scale, dh = texture.height * scale;
      fill.drawImage(texture, textLeft + (textWide - dw) / 2, top + (high - dh) / 2, dw, dh);
      if (settings.tint) {
        fill.globalCompositeOperation = "color";
        fill.globalAlpha = .86;
        fill.fillRect(0, 0, w, h);
        fill.globalCompositeOperation = "source-over";
        fill.globalAlpha = 1;
      }
    }
    if (settings.embossed) {
      const gloss = fill.createLinearGradient(0, top, 0, top + high);
      gloss.addColorStop(0, "rgba(255,255,239,.5)");
      gloss.addColorStop(.18, "rgba(255,255,239,.16)");
      gloss.addColorStop(.48, "rgba(255,255,239,.07)");
      gloss.addColorStop(.78, "rgba(62,24,16,.12)");
      gloss.addColorStop(1, "rgba(62,24,16,.34)");
      fill.fillStyle = gloss;
      fill.fillRect(0, 0, w, h);
    }
    fill.globalCompositeOperation = "destination-in";
    fill.drawImage(mask, 0, 0);
    fill.restore();

    ctx.save();
    ctx.lineJoin = "round";
    ctx.strokeStyle = settings.rim;
    ctx.lineWidth = Math.max(2.5, Math.min(10, high * .096));
    if (settings.embossed) {
      ctx.shadowColor = "rgba(16,6,20,.78)";
      ctx.shadowOffsetY = ctx.lineWidth * .45;
      ctx.shadowBlur = ctx.lineWidth * .45;
    }
    ctx.strokeText(text, x, y);
    ctx.restore();
    ctx.drawImage(face, 0, 0);
    return { image, width: settings.width, y: settings.y };
  };
}
