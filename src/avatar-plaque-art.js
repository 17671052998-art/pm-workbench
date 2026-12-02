export const plaquePixelWidth = 640;
export const plaquePixelHeight = 128;
export const plaqueMaxCharacters = 18;
export const plaquePose = Object.freeze({ x: 50, y: 84, scale: 50, angle: 0 });
export const plaqueStyles = [
  { id: "plaque-ribbon", name: "紫晶卷带" },
  { id: "plaque-laurel", name: "赤金桂冠" },
  { id: "plaque-diamond", name: "冰蓝银钻", cool: true },
];

export const plaqueFills = [
  { id: "solid", name: "纯色" },
  { id: "gold", name: "锤纹金箔", asset: "plaque-gold", color: "#ffdb77" },
  { id: "crystal", name: "紫晶切面", asset: "plaque-crystal", color: "#d3b7ff" },
  { id: "pearl", name: "银色贝母", asset: "plaque-pearl", color: "#e4f3ff" },
];
export const plaqueTextures = plaqueFills.flatMap(({ asset }) => asset ? [asset] : []);
export const defaultLettering = Object.freeze({
  text: "TOP 2", fill: "gold", color: "#ffdb77", tint: false, rim: "#401b18", font: "bold", embossed: true,
});

const faces = {
  bold: '900 {size}px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',
  serif: '700 {size}px Georgia, "Songti SC", "SimSun", serif',
};

export function limitPlaqueText(value) {
  return Array.from(value.replace(/\p{Cc}/gu, " ")).slice(0, plaqueMaxCharacters).join("");
}

export function letteringTexture(settings) {
  return plaqueFills.find(({ id }) => id === settings.fill)?.asset;
}

export function readLetteringRaster(data, makeCanvas) {
  if (!(data instanceof Uint8ClampedArray) || data.length !== plaquePixelWidth * plaquePixelHeight * 4) {
    throw new Error("文字牌数据有误，请重新导出。");
  }
  const image = makeCanvas(plaquePixelWidth, plaquePixelHeight);
  const ctx = image.getContext("2d");
  const pixels = ctx.createImageData(image.width, image.height);
  pixels.data.set(data);
  ctx.putImageData(pixels, 0, 0);
  return image;
}

function letterLayout(ctx, w, h, settings) {
  const text = settings.text.trim();
  const face = faces[settings.font] || faces.bold;
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "center";
  ctx.font = face.replace("{size}", 120);
  const metrics = ctx.measureText(text);
  const maxW = w * .74;
  const maxH = h * .58;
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

export function createLetteringRenderer(makeCanvas) {
  const w = plaquePixelWidth, h = plaquePixelHeight;
  const mask = makeCanvas(w, h), face = makeCanvas(w, h);
  const ink = mask.getContext("2d"), fill = face.getContext("2d");
  fill.imageSmoothingQuality = "high";

  return (settings, images) => {
    if (!settings.text.trim()) return null;
    const image = makeCanvas(w, h), ctx = image.getContext("2d");
    ctx.imageSmoothingQuality = "high";

    const { text, font, x, y, top, high, textLeft, textWide } = letterLayout(ctx, w, h, settings);
    const texture = images.get(letteringTexture(settings));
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
    return image;
  };
}
