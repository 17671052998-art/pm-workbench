const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const { createCanvas } = require("@napi-rs/canvas");

function testMusic() {
  const n = 48000, bytes = Buffer.alloc(44 + n * 2);
  bytes.write("RIFF", 0); bytes.writeUInt32LE(bytes.length - 8, 4);
  bytes.write("WAVEfmt ", 8); bytes.writeUInt32LE(16, 16);
  bytes.writeUInt16LE(1, 20); bytes.writeUInt16LE(1, 22); bytes.writeUInt32LE(n, 24);
  bytes.writeUInt32LE(n * 2, 28); bytes.writeUInt16LE(2, 32); bytes.writeUInt16LE(16, 34);
  bytes.write("data", 36); bytes.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) bytes.writeInt16LE(Math.round(8000 * Math.sin(i * Math.PI * 2 * 440 / n)), 44 + i * 2);
  return bytes;
}

module.exports = async function verifyRideYY(page) {
  const $ = (id) => page.locator("#" + id);
  const alpha = (x, y) => $("rideCanvas").evaluate((c, p) => c.getContext("2d").getImageData(...p, 1, 1).data[3], [x, y]);
  await $("rideTimeline").fill("0");
  await page.waitForFunction(() => !document.querySelector("#rideVideo").seeking);
  assert.equal(await alpha(12, 11), 255);
  await $("rideWatermarkSettings").locator("summary").click();
  await $("rideWatermarkPick").click();
  const area = await $("rideMediaBox").boundingBox();
  await page.mouse.move(area.x + area.width * 5 / 144, area.y + area.height * 5 / 96);
  await page.mouse.down();
  await page.mouse.move(area.x + area.width * 24 / 144, area.y + area.height * 20 / 96, { steps: 10 });
  await page.mouse.up();
  assert.match(await $("rideWatermarkStatus").textContent(), /已修补 1 处/);
  assert.equal(await alpha(12, 11), 0);

  const frame = createCanvas(32, 32), draw = frame.getContext("2d");
  draw.strokeStyle = "#69f650";
  draw.lineWidth = 5;
  draw.strokeRect(2.5, 2.5, 27, 27);
  await $("rideAvatarOn").check();
  await $("rideFrameFile").setInputFiles({ name: "frame.png", mimeType: "image/png", buffer: frame.toBuffer("image/png") });
  await $("rideFramePreview").waitFor({ state: "visible" });
  await $("rideFrameKey").evaluate((field) => {
    field.value = "user_portrait";
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
  assert.equal(await $("rideSVGA").isDisabled(), true);
  await $("rideFrameKey").evaluate((field) => {
    field.value = "stream_ring";
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await $("rideMusicFile").setInputFiles({ name: "test-tune.wav", mimeType: "audio/wav", buffer: testMusic() });
  await page.waitForFunction(() => document.querySelector("#rideMusicStatus").textContent.includes("test-tune.wav"));

  const fetchDownload = async (id) => {
    const outgoing = page.waitForEvent("download", { timeout: 90000 });
    await $(id).click();
    return outgoing;
  };
  await fetchDownload("rideSVGA");
  const layers = await page.evaluate(async () => {
    const item = await new Promise((resolve, reject) => new SVGA.Parser().load(document.querySelector("#rideDownload").href, resolve, reject));
    return item.sprites.map(({ imageKey }) => imageKey);
  });
  assert.deepEqual(layers.slice(-2), ["user_portrait", "stream_ring"]);
  assert.ok(layers.slice(0, -2).every((key) => key.startsWith("ride_frame_")));

  const file = await fetchDownload("rideYY");
  assert.equal(file.suggestedFilename(), "clip-YY.mp4");
  const bytes = await fs.readFile(await file.path());
  if (process.env.RIDE_YY_SAMPLE) await fs.writeFile("/tmp/orbit-yy-export-smoke.mp4", bytes);
  const { Input, BufferSource, MP4 } = await import("mediabunny");
  const input = new Input({ source: new BufferSource(bytes), formats: [MP4] });
  const video = await input.getPrimaryVideoTrack(), audio = await input.getPrimaryAudioTrack();
  assert.deepEqual([await video.getDisplayWidth(), await video.getDisplayHeight()], [1200, 1300]);
  assert.equal((await video.getDecoderConfig()).codec.toLowerCase().slice(0, 8), "avc1.640");
  assert.equal((await video.computePacketStats()).packetCount, 120);
  assert.ok(Math.abs(await video.computeDuration() - 5) < .005);
  assert.equal((await audio.getDecoderConfig()).codec, "mp4a.40.2");
  assert.equal(await audio.getSampleRate(), 48000);
  assert.ok(Math.abs(await audio.computeDuration() - 5) < .025);
  input.dispose();
  const packed = await page.evaluate(async () => {
    const v = document.createElement("video");
    v.src = document.querySelector("#rideDownload").href;
    await new Promise((resolve, reject) => { v.onloadeddata = resolve; v.onerror = reject; });
    await new Promise((resolve) => { v.onseeked = resolve; v.currentTime = .25; });
    const c = document.createElement("canvas");
    c.width = 1200; c.height = 1300;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(v, 0, 0);
    const data = ctx.getImageData(0, 0, 1200, 1300).data;
    let grays = 0, green = 0, subject = 0;
    for (let y = 400; y < 850; y += 2) for (let x = 0; x < 600; x += 2) {
      const i = (y * 1200 + x) * 4, a = i + 2400;
      grays += data[a] > 220 && Math.abs(data[a] - data[a + 1]) < 8 && Math.abs(data[a] - data[a + 2]) < 8;
      green += data[i + 1] > 170 && data[i] < 130;
      subject += data[i] > 155 && data[i + 1] < 110 && data[a] > 200;
    }
    return { grays, green, subject, matteCorner: data[2400], png: c.toDataURL() };
  });
  if (process.env.RIDE_YY_SAMPLE) await fs.writeFile("/tmp/orbit-yy-export-frame.png", Buffer.from(packed.png.split(",")[1], "base64"));
  delete packed.png;
  assert.ok(packed.grays > 100 && packed.green > 100 && packed.subject > 100, JSON.stringify(packed));
  assert.ok(packed.matteCorner < 8);
  const audioPeak = await page.evaluate(async () => {
    const data = await (await fetch(document.querySelector("#rideDownload").href)).arrayBuffer();
    const buffer = await new OfflineAudioContext(2, 1, 48000).decodeAudioData(data);
    const firstSecond = buffer.getChannelData(0).subarray(0, 48000);
    const lastSecond = buffer.getChannelData(0).slice(-48000);
    return [firstSecond.some((value) => Math.abs(value) > .05), lastSecond.every((value) => Math.abs(value) < .001)];
  });
  assert.deepEqual(audioPeak, [true, true]);

  if (process.env.RIDE_YY_SAMPLE) {
    await $("rideMusicRemove").evaluate((button) => button.click());
    await $("rideFrameRemove").evaluate((button) => button.click());
    await $("rideFile").setInputFiles(process.env.RIDE_YY_SAMPLE);
    await page.waitForFunction(() => document.querySelector("#rideSourceInfo").textContent.includes("1200 × 1300"));
    await $("rideYYInput").evaluate((input) => input.click());
    await $("rideTimeline").fill("2");
    await page.waitForFunction(() => !document.querySelector("#rideVideo").seeking);
    const preview = await $("rideCanvas").evaluate((canvas) => {
      const pixels = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data;
      let opaque = 0, transparent = 0, semi = 0;
      for (let i = 3; i < pixels.length; i += 4) {
        opaque += pixels[i] === 255; transparent += !pixels[i]; semi += pixels[i] > 10 && pixels[i] < 245;
      }
      return { opaque, transparent, semi, aspect: canvas.width / canvas.height };
    });
    assert.ok(preview.opaque > 1000 && preview.transparent > 1000 && preview.semi > 100);
    assert.ok(Math.abs(preview.aspect - 600 / 1300) < .01);
    const roundTrip = await fetchDownload("rideYY");
    const verified = new Input({ source: new BufferSource(await fs.readFile(await roundTrip.path())), formats: [MP4] });
    const track = await verified.getPrimaryVideoTrack();
    assert.equal((await track.computePacketStats()).packetCount, 120);
    assert.equal(await verified.getPrimaryAudioTrack(), null);
    assert.ok(Math.abs(await track.computeDuration() - 5) < .005);
    verified.dispose();
  }
  console.log("PASS: multi-frame watermark repair, top keyed PNG frame above dynamic avatar and video, reference YY H.264 profile & 120 frames, composited alpha halves and AAC soundtrack.");
};
