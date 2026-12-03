import { deflate } from "pako";
import { zipSync } from "fflate";
import { MovieEntity } from "./svga-schema.js";
import { packAnimatedWebP } from "./avatar-webp.js";
import { avatarDurations, avatarFrameRates, avatarMotions, avatarPresets, avatarSizes, drawAvatarFrame } from "./avatar-frame-art.js";
import { buildMaterialLayers, drawMaterial, hasMaterialMotion, maxParts, partMotions } from "./avatar-material-art.js";
import { createStudioRenderer, hasStudioMotion, studioDecorationFor, studioDurations, studioImageKey, studioLayerAnimated, studioTextAsset, validStudioLayers, visibleStudioLayer } from "./avatar-studio-art.js";
import { readLetteringRaster } from "./avatar-plaque-art.js";
import { decorationCellSize } from "./avatar-decorations.js";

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

async function readStudio({ layers, assets, glyphs }, duration) {
  if (!validStudioLayers(layers) || !assets || !glyphs) throw new Error("图层设置有误，请重新选择素材。");
  const visible = layers.filter(visibleStudioLayer);
  const images = new Map();
  for (const layer of visible) {
    const key = studioImageKey(layer);
    if (images.has(key)) continue;
    if (layer.asset === studioTextAsset) {
      images.set(key, readLetteringRaster(glyphs[key], canvasFor));
      continue;
    }
    const blob = assets[key];
    if (!(blob instanceof Blob) || blob.size > 2 * 1024 * 1024) throw new Error("图层素材未加载完成，请重试。");
    const image = await createImageBitmap(blob);
    if (Math.max(image.width, image.height) > 512) throw new Error("图层素材尺寸有误，请重新选择素材。");
    const decoration = studioDecorationFor(layer);
    if (decoration) {
      const side = decorationCellSize * (decoration.frames > 1 ? 2 : 1);
      if (image.width !== side || image.height !== side) throw new Error("特效素材尺寸有误，请刷新后重试。");
    }
    images.set(key, image);
  }
  const renderer = createStudioRenderer(canvasFor);
  return { layers: visible, draw: (ctx, size, phase, options) => renderer.draw(ctx, size, visible, images, phase, { ...options, duration }) };
}

function spriteFrame(width, height, x = 0, y = 0, alpha = 1) {
  return { alpha, layout: { x: 0, y: 0, width, height }, transform: { a: 1, b: 0, c: 0, d: 1, tx: x, ty: y } };
}

async function addStudioSprites(movie, studio, canvas, ctx, frames, progress) {
  const size = canvas.width, trim = canvasFor(1, 1);
  const trimCtx = trim.getContext("2d", { willReadFrequently: true });
  const layers = studio.layers.map((layer) => ({ layer, moving: studioLayerAnimated(studio.layers, layer) }));
  const work = layers.reduce((total, { moving }) => total + (moving ? frames : 1), 0);
  let done = 0;
  for (const [index, { layer, moving }] of layers.entries()) {
    const count = moving ? frames : 1;
    for (let i = 0; i < count; i++) {
      studio.draw(ctx, size, i / frames, { only: layer.id });
      const { data } = ctx.getImageData(0, 0, size, size);
      let left = size, right = -1, top = size, bottom = -1;
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        if (!data[(y * size + x) * 4 + 3]) continue;
        left = Math.min(left, x); right = Math.max(right, x);
        top = Math.min(top, y); bottom = Math.max(bottom, y);
      }
      if (right >= left) {
        // Tight per-layer sprite crops avoid storing transparent full canvases for every animated element.
        left = Math.max(0, left - 1); right = Math.min(size - 1, right + 1);
        top = Math.max(0, top - 1); bottom = Math.min(size - 1, bottom + 1);
        const w = right - left + 1, h = bottom - top + 1;
        if (trim.width !== w) trim.width = w;
        if (trim.height !== h) trim.height = h;
        trimCtx.clearRect(0, 0, w, h);
        trimCtx.drawImage(canvas, left, top, w, h, 0, 0, w, h);
        const key = `layer_${index + 1}_${layer.id.replace(/-/g, "_")}${moving ? `_frame_${i}` : ""}`;
        movie.images[key] = new Uint8Array(await (await trim.convertToBlob({ type: "image/png" })).arrayBuffer());
        const visible = spriteFrame(w, h, left, top);
        movie.sprites.push({ imageKey: key, frames: moving ? Array.from({ length: frames }, (_, j) => i === j ? visible : { alpha: 0 }) : Array(frames).fill(visible) });
      }
      if (done % 4 === 0 || done === work - 1) progress(done, work);
      done++;
    }
  }
  if (!movie.sprites.length) throw new Error("导出区域内没有可见图层，请检查位置和透明度。");
}

self.onmessage = async ({ data: { settings, format, material, studio } }) => {
  try {
    const { id, colors, width, motion, duration, size, fps } = settings;
    if (!avatarSizes.includes(size) || !(studio ? studioDurations : avatarDurations).includes(duration)
      || !avatarFrameRates.includes(fps)
      || !avatarPresets.some((item) => item.id === id) || !avatarMotions.some(([key]) => key === motion)
      || !Number.isInteger(width) || width < 3 || width > 9 || !Array.isArray(colors)
      || colors.length !== 2 || !colors.every((color) => /^#[0-9a-f]{6}$/i.test(color))
      || !["png", "svga", "webp", ...(material || studio ? ["zip"] : [])].includes(format)) throw new Error("导出设置有误，请重新选择。");
    if (typeof OffscreenCanvas === "undefined") throw new Error("当前浏览器不支持导出，请使用新版 Chrome 或 Edge。");
    const canvas = new OffscreenCanvas(size, size);
    const ctx = canvas.getContext("2d", { willReadFrequently: Boolean(studio) });
    const scene = material ? readMaterial(material) : null;
    const composition = studio ? await readStudio(studio, duration) : null;
    const animated = composition ? hasStudioMotion(composition.layers) : scene ? hasMaterialMotion(scene, material.parts) : motion !== "still";
    const frames = animated ? Math.round(duration * fps) : 1;
    const render = (phase, only = null) => {
      if (composition) {
        composition.draw(ctx, size, phase, only === null ? undefined : { only, animate: false, protectOpening: false });
      } else if (scene) drawMaterial(ctx, size, scene, material.parts, phase, only, only === null);
      else drawAvatarFrame(ctx, size, settings, phase);
    };
    const png = async (phase, only = null) => {
      render(phase, only);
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
      bytes = frames === 1 ? images[0] : packAnimatedWebP(images, size, size, 1000 / fps);
    } else if (format === "zip") {
      const files = {};
      const layers = composition ? composition.layers : scene.layers;
      for (const [index, layer] of layers.entries()) {
        files[`${index + 1}-${layer.name.replace(/[\\/:*?"<>|]/g, "-")}.png`] = await png(0, layer.id);
        progress(index, layers.length);
      }
      bytes = zipSync(files, { level: 0 });
    } else {
      const movie = { version: "2.0", params: { viewBoxWidth: size, viewBoxHeight: size, fps, frames }, images: {}, sprites: [] };
      if (composition) await addStudioSprites(movie, composition, canvas, ctx, frames, progress);
      else {
        const visible = spriteFrame(size, size);
        for (let i = 0; i < frames; i++) {
          const key = "frame_" + i;
          movie.images[key] = await png(i / frames);
          movie.sprites.push({ imageKey: key, frames: Array.from({ length: frames }, (_, j) => j === i ? visible : { alpha: 0 }) });
          if (i % 4 === 0 || i === frames - 1) progress(i, frames);
        }
      }
      bytes = deflate(MovieEntity.encode(MovieEntity.create(movie)).finish());
    }
    self.postMessage({ bytes }, [bytes.buffer]);
  } catch (error) {
    self.postMessage({ error: error.message || "导出失败，请重试。" });
  }
};
