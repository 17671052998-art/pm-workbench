import { BufferTarget, EncodedAudioPacketSource, EncodedPacket, EncodedVideoPacketSource, Mp4OutputFormat, Output } from "mediabunny";
import { eraseRideMatte, rideAvatarBox, rideRGB } from "./ride-art.js";
import { paintYYHalves, repairRideWatermarks, rideFrameBox, validRideWatermarks, yyRide } from "./ride-compositing.js";

let job;
async function start(options) {
  const { width, height, frame, avatar, watermarks, color, strength, music } = options;
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1
    || width > yyRide.colorWidth || height > yyRide.height || !validRideWatermarks(watermarks)) throw new Error("YY 画面设置有误。");
  if (typeof VideoEncoder === "undefined") throw new Error("当前浏览器不支持 H.264 编码，请使用支持 WebCodecs 的新版 Chrome 或 Edge。");
  const config = { codec: "avc1.640028", width: yyRide.width, height: yyRide.height, framerate: yyRide.fps,
    bitrate: 1650000, avc: { format: "avc" }, latencyMode: "quality" };
  if (!(await VideoEncoder.isConfigSupported(config)).supported) throw new Error("当前浏览器无法编码附件规格的 H.264 High MP4，请更换浏览器或设备。");
  const audioConfig = { codec: "mp4a.40.2", sampleRate: 48000, numberOfChannels: 2, bitrate: 128000 };
  if (music && (typeof AudioEncoder === "undefined" || !(await AudioEncoder.isConfigSupported(audioConfig)).supported)) {
    throw new Error("当前浏览器不支持 AAC 音频编码。请更换支持 AAC 的浏览器，或移除配乐后导出。");
  }

  const target = new BufferTarget();
  const output = new Output({ format: new Mp4OutputFormat({ fastStart: "in-memory" }), target });
  const video = new EncodedVideoPacketSource("avc");
  output.addVideoTrack(video, { frameRate: yyRide.fps });
  const audio = music ? new EncodedAudioPacketSource("aac") : null;
  if (audio) output.addAudioTrack(audio);
  await output.start();

  const packed = new OffscreenCanvas(yyRide.width, yyRide.height);
  const source = new OffscreenCanvas(width, height);
  const sourceCtx = source.getContext("2d", { willReadFrequently: true });
  const packedCtx = packed.getContext("2d", { alpha: false });
  const mask = packedCtx.createImageData(width, height);
  for (let i = 3; i < mask.data.length; i += 4) mask.data[i] = 255;
  let overlay = null;
  if (frame && avatar) {
    const image = await createImageBitmap(frame.blob);
    overlay = { image, ...rideFrameBox(rideAvatarBox(width, height, avatar), image.width, image.height, frame.scale) };
  }
  job = {
    output, target, source, sourceCtx, packed, packedCtx, mask, overlay, watermarks, strength,
    rgb: color ? rideRGB(color) : null, index: 0, pending: Promise.resolve(), error: null,
  };
  const current = job;
  current.videoEncoder = new VideoEncoder({
    output: (chunk, meta) => {
      current.pending = current.pending.then(() => video.add(EncodedPacket.fromEncodedChunk(chunk), meta))
        .catch((error) => { current.error = error; });
    },
    error: (error) => { current.error = error; },
  });
  current.videoEncoder.configure(config);
  if (audio) {
    current.audioWork = encodeMusic(music, audioConfig, audio)
      .catch((error) => { current.error = error; });
  }
}

async function encodeMusic(pcm, config, track) {
  const sampleCount = config.sampleRate * yyRide.seconds;
  if (!(pcm instanceof Float32Array) || pcm.length !== sampleCount * 2) throw new Error("配乐的数据长度不正确。");
  let pending = Promise.resolve(), failure;
  const encoder = new AudioEncoder({
    output: (chunk, meta) => {
      const packet = EncodedPacket.fromEncodedChunk(chunk);
      const left = yyRide.seconds - packet.timestamp;
      if (left <= 0) return;
      pending = pending.then(() => track.add(packet.clone({ duration: Math.min(left, packet.duration) }), meta))
        .catch((error) => { failure = error; });
    },
    error: (error) => { failure = error; },
  });
  try {
    encoder.configure(config);
    for (let offset = 0; offset < sampleCount; offset += 1024) {
      const count = Math.min(1024, sampleCount - offset);
      const planes = new Float32Array(count * 2);
      planes.set(pcm.subarray(offset, offset + count), 0);
      planes.set(pcm.subarray(sampleCount + offset, sampleCount + offset + count), count);
      const data = new AudioData({ format: "f32-planar", sampleRate: config.sampleRate, numberOfFrames: count,
        numberOfChannels: 2, timestamp: Math.round(offset * 1e6 / config.sampleRate), data: planes });
      try { encoder.encode(data); } finally { data.close(); }
    }
    await encoder.flush();
    await pending;
    if (failure) throw failure;
  } finally {
    if (encoder.state !== "closed") encoder.close();
  }
}

async function submitFrame(pixels) {
  const { source, sourceCtx, packed, packedCtx, mask, overlay, videoEncoder } = job;
  if (job.error) throw job.error;
  if (pixels.width !== source.width || pixels.height !== source.height || job.index >= yyRide.frames) throw new Error("YY 视频帧尺寸或数量有误。");
  repairRideWatermarks(pixels, job.watermarks);
  eraseRideMatte(pixels, job.rgb, job.strength);
  sourceCtx.putImageData(pixels, 0, 0);
  if (overlay) sourceCtx.drawImage(overlay.image, overlay.x, overlay.y, overlay.width, overlay.height);
  paintYYHalves(source, packedCtx, mask);
  const ticks = (n) => Math.round(n * 1e6 / yyRide.fps);
  const frame = new VideoFrame(packed, { timestamp: ticks(job.index), duration: ticks(job.index + 1) - ticks(job.index), alpha: "discard" });
  try { videoEncoder.encode(frame, { keyFrame: job.index % 48 === 0 }); } finally { frame.close(); }
  job.index++;
  if (videoEncoder.encodeQueueSize > 8) await videoEncoder.flush();
}

self.onmessage = async ({ data }) => {
  try {
    if (data.type === "start") {
      await start(data);
      self.postMessage({});
    } else if (data.type === "frame" && job) {
      await submitFrame(data.pixels);
      self.postMessage({});
    } else if (data.type === "finish" && job) {
      if (job.index !== yyRide.frames) throw new Error("YY 视频帧不完整。");
      await job.videoEncoder.flush();
      await job.pending;
      await job.audioWork;
      if (job.error) throw job.error;
      job.videoEncoder.close();
      job.overlay?.image.close();
      await job.output.finalize();
      const bytes = job.target.buffer;
      job = null;
      self.postMessage({ bytes }, [bytes]);
    } else throw new Error("YY 视频任务未初始化。");
  } catch (error) {
    const encoder = job?.videoEncoder;
    if (encoder && encoder.state !== "closed") encoder.close();
    job?.overlay?.image.close();
    job = null;
    self.postMessage({ error: error.message || "YY MP4 导出失败。" });
  }
};
