import { deflate } from "pako";
import { packAnimatedWebP } from "./avatar-webp.js";
import { MovieEntity } from "./svga-schema.js";
import { eraseRideMatte, isRideKey, rideAvatarBox, rideLimits, rideRGB } from "./ride-art.js";
import { repairRideWatermarks, rideFrameBox, validRideWatermarks } from "./ride-compositing.js";

const init = { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0 };
let job = null;
self.onmessage = async ({ data }) => {
  try {
    if (data.type === "start") {
      const { width, height, frames, fps, format, color, strength, avatar, frame, watermarks = [] } = data;
      if (![width, height, frames, fps, strength].every(Number.isInteger)
        || Math.min(width, height, frames) < 1 || Math.max(width, height) > 720
        || !rideLimits.rates.includes(fps) || frames > rideLimits.seconds * fps
        || strength < 0 || strength > 100 || !["svga", "webp", "png"].includes(format)
        || (format === "png" && frames !== 1) || (color && !/^#[0-9a-f]{6}$/i.test(color)) || !validRideWatermarks(watermarks)
        || (avatar && (!isRideKey(avatar.key) || ![avatar.x, avatar.y].every((v) => Number.isFinite(v) && v >= 0 && v <= 1)
          || !Number.isInteger(avatar.size) || avatar.size < 8 || avatar.size > 55))) throw new Error("导出设置无效，请检查后重试。");
      if (typeof OffscreenCanvas === "undefined") throw new Error("此浏览器暂不支持导出，请使用新版 Chrome 或 Edge。");
      const canvas = new OffscreenCanvas(width, height);
      let overlay = null;
      if (frame) {
        if (format === "svga" && (!isRideKey(frame.key) || frame.key.toLowerCase() === avatar?.key.toLowerCase())) {
          throw new Error("头像框 Key 无效或与头像 Key 重复。");
        }
        const image = await createImageBitmap(frame.blob);
        overlay = { key: frame.key, image, ...rideFrameBox(rideAvatarBox(width, height, frame.anchor), image.width, image.height, frame.scale) };
      }
      job = { width, height, frames, fps, format, avatar, strength, rgb: color ? rideRGB(color) : null, canvas,
        ctx: canvas.getContext("2d"), images: [], bytes: 0, overlay, watermarks };
      self.postMessage({});
    } else if (data.type === "frame") {
      if (!job || job.images.length >= job.frames || data.pixels.width !== job.width || data.pixels.height !== job.height) {
        throw new Error("视频帧未对齐，请重新导出。");
      }
      const pixels = data.pixels;
      repairRideWatermarks(pixels, job.watermarks);
      eraseRideMatte(pixels, job.rgb, job.strength);
      job.ctx.putImageData(pixels, 0, 0);
      const overlay = job.overlay;
      if (overlay && job.format !== "svga") job.ctx.drawImage(overlay.image, overlay.x, overlay.y, overlay.width, overlay.height);
      const mime = job.format === "webp" ? "image/webp" : "image/png";
      const blob = await job.canvas.convertToBlob({ type: mime, quality: .94 });
      if (blob.type !== mime) throw new Error("当前浏览器不支持该格式，请使用新版 Chrome 或 Edge。");
      const bytes = new Uint8Array(await blob.arrayBuffer());
      job.bytes += bytes.length;
      if (job.bytes > 48 * 1024 * 1024) throw new Error("导出素材过大，请缩短片段或降低输出尺寸。");
      job.images.push(bytes);
      self.postMessage({});
    } else if (data.type === "finish") {
      if (!job || job.images.length !== job.frames) throw new Error("视频帧不完整，请重新导出。");
      const { width, height, frames, fps, format, images } = job;
      let bytes;
      if (format === "png" || (format === "webp" && frames === 1)) bytes = images[0];
      else if (format === "webp") bytes = packAnimatedWebP(images, width, height, 1000 / fps);
      else bytes = await encodeRideSVGA(job);
      job.overlay?.image.close();
      job = null;
      self.postMessage({ bytes }, [bytes.buffer]);
    }
  } catch (error) {
    job?.overlay?.image.close();
    job = null;
    self.postMessage({ error: error.message || "导出失败，请重试。" });
  }
};

async function encodeRideSVGA({ width, height, frames, fps, images, avatar, overlay }) {
  const movie = { version: "2.0", params: { viewBoxWidth: width, viewBoxHeight: height, fps, frames }, images: {}, sprites: [] };
  const pose = { alpha: 1, layout: { x: 0, y: 0, width, height }, transform: init };
  const invisible = { alpha: 0 };
  for (const [i, image] of images.entries()) {
    const key = "ride_frame_" + i;
    movie.images[key] = image;
    movie.sprites.push({ imageKey: key, frames: Array.from({ length: frames }, (_, t) => i === t ? pose : invisible) });
  }
  if (avatar) {
    const { x, y, diameter } = rideAvatarBox(width, height, avatar);
    const blank = new OffscreenCanvas(diameter, diameter);
    blank.getContext("2d");
    movie.images[avatar.key] = new Uint8Array(await (await blank.convertToBlob({ type: "image/png" })).arrayBuffer());
    const frame = { alpha: 1, layout: { x: 0, y: 0, width: diameter, height: diameter }, transform: { ...init, tx: x, ty: y } };
    const sprite = { imageKey: avatar.key, frames: Array(frames).fill(frame) };
    movie.sprites.push(sprite);
  }
  if (overlay) {
    const { key, image, x, y, width, height } = overlay;
    const canvas = new OffscreenCanvas(width, height);
    canvas.getContext("2d").drawImage(image, 0, 0, width, height);
    movie.images[key] = new Uint8Array(await (await canvas.convertToBlob({ type: "image/png" })).arrayBuffer());
    const frame = { alpha: 1, layout: { x: 0, y: 0, width, height }, transform: { ...init, tx: x, ty: y } };
    movie.sprites.push({ imageKey: key, frames: Array(frames).fill(frame) });
  }
  return deflate(MovieEntity.encode(MovieEntity.create(movie)).finish());
}
