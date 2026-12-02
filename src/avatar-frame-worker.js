import { deflate } from "pako";
import { zipSync } from "fflate";
import { MovieEntity } from "./svga-schema.js";
import { packAnimatedWebP } from "./avatar-webp.js";
import { avatarDurations, avatarFPS, avatarMotions, avatarPresets, avatarSizes, drawAvatarFrame } from "./avatar-frame-art.js";
import { buildMaterialLayers, drawMaterial, hasMaterialMotion, maxParts, partMotions } from "./avatar-material-art.js";
import { createStudioRenderer, hasStudioMotion, studioDurations, studioLayerOrder, validStudioSlots } from "./avatar-studio-art.js";
import { drawAvatarPlaque, readAvatarPlaque } from "./avatar-plaque-art.js";

const canvasFor = (w, h) => new OffscreenCanvas(w, h);

function readMaterial({ source, map, parts }) {
  const { width, height, data } = source;
  if (!Number.isInteger(width) || !Number.isInteger(height) || Math.min(width, height) < 1 || Math.max(width, height) > 768
    || !(data instanceof Uint8ClampedArray) || data.length !== width * height * 4
    || !(map instanceof Uint8Array) || map.length !== width * height
    || !Array.isArray(parts) || !parts.length || parts.length > maxParts
    || parts.some(({ id, motion, strength }) => !Number.isInteger(id) || id < 0 || id >= maxParts
      || !partMotions.some(([key]) => key === motion) || !Number.isInteger(strength) || strength < 0 || strength > 100)
    || new Set(parts.map(({ id }) => id)).size !== parts.length) throw new Error("素材零件数据有误，请重新导入。");
  const ids = new Set(parts.map(({ id }) => id));
  for (let p = 0; p < map.length; p++) if (data[p * 4 + 3] && !ids.has(map[p])) throw new Error("素材分区未对齐，请恢复自动分区后重试。");
  return buildMaterialLayers(source, map, parts, canvasFor);
}

async function readStudio({ slots, assets }) {
  if (!validStudioSlots(slots) || !assets) throw new Error("零件设置有误，请重新选择素材。");
  const images = new Map();
  for (const asset of new Set(slots.map((slot) => slot.asset).filter(Boolean))) {
    const blob = assets[asset];
    if (!(blob instanceof Blob) || blob.size > 1024 * 1024) throw new Error("零件未加载完成，请重试。");
    const image = await createImageBitmap(blob);
    if (Math.max(image.width, image.height) > 512) throw new Error("零件尺寸有误，请重新选择素材。");
    images.set(asset, image);
  }
  const draw = createStudioRenderer(canvasFor);
  return (ctx, size, phase, only) => draw(ctx, size, slots, images, phase, only);
}

self.onmessage = async ({ data: { settings, format, material, studio } }) => {
  try {
    const { id, colors, width, motion, duration, size } = settings;
    if (!avatarSizes.includes(size) || !(studio ? studioDurations : avatarDurations).includes(duration)
      || !avatarPresets.some((item) => item.id === id) || !avatarMotions.some(([key]) => key === motion)
      || !Number.isInteger(width) || width < 3 || width > 9 || !Array.isArray(colors)
      || colors.length !== 2 || !colors.every((color) => /^#[0-9a-f]{6}$/i.test(color))
      || !["png", "svga", "webp", ...(material || studio ? ["zip"] : [])].includes(format)) throw new Error("导出设置有误，请重新选择。");
    if (typeof OffscreenCanvas === "undefined") throw new Error("当前浏览器不支持导出，请使用新版 Chrome 或 Edge。");
    const canvas = new OffscreenCanvas(size, size);
    const ctx = canvas.getContext("2d");
    const scene = material ? readMaterial(material) : null;
    const drawStudio = studio ? await readStudio(studio) : null;
    const plaque = readAvatarPlaque(studio?.plaque, canvasFor);
    const animated = drawStudio ? hasStudioMotion(studio.slots) : scene ? hasMaterialMotion(scene, material.parts) : motion !== "still";
    const frames = animated ? Math.round(duration * avatarFPS) : 1;
    const render = (phase, only = null, includePlaque = true) => {
      if (drawStudio) {
        drawStudio(ctx, size, phase, only);
        if (plaque && includePlaque && (only === null || only === "plaque")) drawAvatarPlaque(ctx, size, plaque);
      } else if (scene) drawMaterial(ctx, size, scene, material.parts, phase, only, only === null);
      else drawAvatarFrame(ctx, size, settings, phase);
    };
    const png = async (phase, only = null, includePlaque = true) => {
      render(phase, only, includePlaque);
      return new Uint8Array(await (await canvas.convertToBlob({ type: "image/png" })).arrayBuffer());
    };
    const progress = (i, total) => self.postMessage({ progress: Math.round((i + 1) / total * 95) });
    let bytes;
    if (format === "png") {
      bytes = await png(0);
    } else if (format === "webp") {
      const images = [];
      for (let i = 0; i < frames; i++) {
        render(i / frames);
        const blob = await canvas.convertToBlob({ type: "image/webp", quality: .95 });
        if (blob.type !== "image/webp") throw new Error("当前浏览器不支持 WebP 编码，请使用新版 Chrome 或 Edge。");
        images.push(new Uint8Array(await blob.arrayBuffer()));
        if (i % 4 === 0 || i === frames - 1) progress(i, frames);
      }
      bytes = frames === 1 ? images[0] : packAnimatedWebP(images, size, size, 1000 / avatarFPS);
    } else if (format === "zip") {
      const files = {};
      const layers = studio ? studioLayerOrder.filter(({ id }) => studio.slots.some((slot) => slot.id === id && slot.asset)) : scene.layers;
      if (plaque) layers.push({ id: "plaque", name: "底部文字牌" });
      for (const [index, layer] of layers.entries()) {
        files[`${index + 1}-${layer.name.replace(/[\\/:*?"<>|]/g, "-")}.png`] = await png(0, layer.id);
        progress(index, layers.length);
      }
      bytes = zipSync(files, { level: 0 });
    } else {
      const movie = { version: "2.0", params: { viewBoxWidth: size, viewBoxHeight: size, fps: avatarFPS, frames }, images: {}, sprites: [] };
      const visible = { alpha: 1, layout: { x: 0, y: 0, width: size, height: size }, transform: { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0 } };
      for (let i = 0; i < frames; i++) {
        const key = "frame_" + i;
        movie.images[key] = await png(i / frames, null, !plaque);
        movie.sprites.push({ imageKey: key, frames: Array.from({ length: frames }, (_, j) => j === i ? visible : { alpha: 0 }) });
        if (i % 4 === 0 || i === frames - 1) progress(i, frames);
      }
      if (plaque) {
        movie.images.plaque = await png(0, "plaque");
        movie.sprites.push({ imageKey: "plaque", frames: Array(frames).fill(visible) });
      }
      bytes = deflate(MovieEntity.encode(MovieEntity.create(movie)).finish());
    }
    self.postMessage({ bytes }, [bytes.buffer]);
  } catch (error) {
    self.postMessage({ error: error.message || "导出失败，请重试。" });
  }
};
