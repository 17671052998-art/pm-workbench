import { deflate } from "pako";
import { MovieEntity } from "./svga-schema.js";
import { avatarDurations, avatarFPS, avatarMotions, avatarPresets, avatarSizes, drawAvatarFrame } from "./avatar-frame-art.js";

self.onmessage = async ({ data: { settings, format } }) => {
  try {
    const { id, colors, width, motion, duration, size } = settings;
    if (!avatarSizes.includes(size) || !avatarDurations.includes(duration)
      || !avatarPresets.some((item) => item.id === id) || !avatarMotions.some(([key]) => key === motion)
      || !Number.isInteger(width) || width < 3 || width > 9 || !Array.isArray(colors)
      || colors.length !== 2 || !colors.every((color) => /^#[0-9a-f]{6}$/i.test(color))
      || !["png", "svga"].includes(format)) throw new Error("导出设置有误，请重新选择。");
    if (typeof OffscreenCanvas === "undefined") throw new Error("当前浏览器不支持导出，请使用新版 Chrome 或 Edge。");
    const canvas = new OffscreenCanvas(size, size);
    const ctx = canvas.getContext("2d");
    const png = async (phase) => {
      drawAvatarFrame(ctx, size, settings, phase);
      return new Uint8Array(await (await canvas.convertToBlob({ type: "image/png" })).arrayBuffer());
    };
    let bytes;
    if (format === "png") {
      bytes = await png(0);
    } else {
      const frames = motion === "still" ? 1 : Math.round(duration * avatarFPS);
      const movie = { version: "2.0", params: { viewBoxWidth: size, viewBoxHeight: size, fps: avatarFPS, frames }, images: {}, sprites: [] };
      const visible = { alpha: 1, layout: { x: 0, y: 0, width: size, height: size }, transform: { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0 } };
      for (let i = 0; i < frames; i++) {
        const key = "frame_" + i;
        movie.images[key] = await png(i / frames);
        movie.sprites.push({ imageKey: key, frames: Array.from({ length: frames }, (_, j) => j === i ? visible : { alpha: 0 }) });
        if (i % 4 === 0 || i === frames - 1) self.postMessage({ progress: Math.round((i + 1) / frames * 95) });
      }
      bytes = deflate(MovieEntity.encode(MovieEntity.create(movie)).finish());
    }
    self.postMessage({ bytes }, [bytes.buffer]);
  } catch (error) {
    self.postMessage({ error: error.message || "导出失败，请重试。" });
  }
};
