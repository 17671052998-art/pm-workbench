const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const { createCanvas } = require("@napi-rs/canvas");

async function fixture(page) {
  const bytes = await page.evaluate(async () => {
    const c = document.createElement("canvas");
    c.width = 144;
    c.height = 96;
    const ctx = c.getContext("2d");
    function paint(i) {
      ctx.fillStyle = "#00c33a";
      ctx.fillRect(0, 0, 144, 96);
      ctx.fillStyle = "#ee346f";
      ctx.fillRect(44 + i * 2, 52, 34, 24);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(8, 8, 12, 8);
    }
    paint(0);
    const stream = c.captureStream(20);
    const recorder = new MediaRecorder(stream, { mimeType: "video/webm;codecs=vp8" });
    const blob = new Promise((resolve, reject) => {
      const chunks = [];
      recorder.ondataavailable = (event) => chunks.push(event.data);
      recorder.onerror = reject;
      recorder.onstop = () => resolve(new Blob(chunks));
    });
    recorder.start();
    for (let i = 0; i < 24; i++) {
      paint(i % 16);
      await new Promise((resolve) => setTimeout(resolve, 55));
    }
    recorder.stop();
    stream.getTracks().forEach((track) => track.stop());
    return Array.from(new Uint8Array(await (await blob).arrayBuffer()));
  });
  return Buffer.from(bytes);
}

module.exports = async function verifyRide(page) {
  const $ = (id) => page.locator("#" + id);
  const sent = [];
  const capture = (req) => { if (["POST", "PUT"].includes(req.method())) sent.push(req.url()); };
  page.on("request", capture);
  await $("toolTab-design").click();
  await $("rideToolOpen").click();
  assert.equal(await $("rideSVGA").isDisabled(), true);
  await $("rideDemoEmpty").click();
  assert.match(await $("rideSourceInfo").textContent(), /示例/);
  assert.match(await $("rideMatteHint").textContent(), /绿幕/);
  await page.screenshot({ path: "/tmp/pm-workbench-ride-studio.png", fullPage: true });
  await $("ridePlay").click();
  await page.waitForFunction(() => Number(document.querySelector("#rideTimeline").value) > .1);
  await $("ridePlay").click();
  await page.evaluate(() => {
    document.querySelector("#rideSVGA").click();
    document.querySelector("#rideCancel").click();
  });
  await page.waitForFunction(() => document.querySelector("#rideCancel").hidden);
  assert.match(await $("rideStatus").textContent(), /已取消/);

  const upload = (buffer) => $("rideFile").setInputFiles({ name: "clip.webm", mimeType: "video/webm", buffer });
  await upload(Buffer.from("bad video"));
  await page.waitForFunction(() => document.querySelector("#rideSourceStatus").classList.contains("is-error"));
  await upload(await fixture(page));
  await page.waitForFunction(() => document.querySelector("#rideSourceInfo").textContent.includes("clip.webm"));
  assert.ok(Number(await $("rideEnd").inputValue()) > .74, await $("rideSourceInfo").textContent());
  assert.match(await $("rideMatteHint").textContent(), /绿幕/);
  const getAlpha = (x, y) => $("rideCanvas").evaluate((canvas, p) => canvas.getContext("2d").getImageData(...p, 1, 1).data[3], [x, y]);
  assert.equal(await getAlpha(0, 0), 0);
  assert.equal(await getAlpha(57, 62), 255);
  await $("rideOriginal").check();
  assert.equal(await getAlpha(0, 0), 255);
  await $("rideOriginal").uncheck();
  await $("rideSample").click();
  await $("rideMediaBox").click({ position: { x: 2, y: 2 } });
  assert.equal(await $("rideMatte").inputValue(), "custom");
  assert.equal(await getAlpha(0, 0), 0);

  await $("rideKey").fill("ride_frame_0");
  assert.equal(await $("rideSVGA").isDisabled(), true);
  assert.equal(await $("ridePNG").isEnabled(), true);
  await $("rideKey").fill("user_portrait");
  const photo = createCanvas(24, 24), ctx = photo.getContext("2d");
  ctx.fillStyle = "#00ffff";
  ctx.fillRect(0, 0, 24, 24);
  await $("rideAvatarFile").setInputFiles({ name: "sample.png", mimeType: "image/png", buffer: photo.toBuffer("image/png") });
  await $("rideAvatarReset").waitFor({ state: "visible" });
  const stage = await $("rideMediaBox").boundingBox();
  const slot = await $("rideAvatarMarker").boundingBox();
  await page.mouse.move(slot.x + slot.width / 2, slot.y + slot.height / 2);
  await page.mouse.down();
  await page.mouse.move(stage.x + stage.width * .22, stage.y + stage.height * .25, { steps: 8 });
  await page.mouse.up();
  await $("rideAvatarMarker").press("ArrowRight");
  assert.ok((await $("rideAvatarMarker").boundingBox()).x < slot.x);
  const expectedCenter = await $("rideAvatarMarker").evaluate((mark) => {
    const { left, top, width } = mark.style;
    const diameter = Math.round(parseFloat(width) / 100 * 144);
    return [Math.round(parseFloat(left) / 100 * 144), Math.round(parseFloat(top) / 100 * 96)].map((v) => v + Math.floor(diameter / 2));
  });
  await $("rideTrim").locator("summary").click();
  await $("rideStart").fill("0.08");
  await $("rideEnd").fill("8.50");
  assert.equal(await $("rideSVGA").isDisabled(), true);
  await $("rideEnd").fill("0.74");
  await $("rideFps").evaluate((select) => {
    select.value = "12";
    select.dispatchEvent(new Event("change", { bubbles: true }));
  });
  assert.match(await $("rideOutputInfo").textContent(), /144 × 96 px · 0.66 秒 · 12 FPS/);

  const download = async (id, extension) => {
    const promise = page.waitForEvent("download");
    await $(id).click();
    const file = await promise;
    assert.equal(file.suggestedFilename(), "clip-直播座驾." + extension);
    return fs.readFile(await file.path());
  };
  const png = await download("ridePNG", "png");
  assert.equal(png.readUInt32BE(16), 144);
  assert.equal(png.readUInt32BE(20), 96);
  await download("rideWebP", "webp");
  const webp = await page.evaluate(async () => {
    const data = await (await fetch(document.querySelector("#rideDownload").href)).arrayBuffer();
    const decoder = new ImageDecoder({ data, type: "image/webp" });
    await decoder.tracks.ready;
    const duration = [];
    const framePixels = [];
    const frame = document.createElement("canvas");
    frame.width = 144; frame.height = 96;
    const ctx = frame.getContext("2d", { willReadFrequently: true });
    for (const i of [0, 1, 2]) {
      const { image } = await decoder.decode({ frameIndex: i });
      duration.push(image.duration);
      ctx.clearRect(0, 0, 144, 96);
      ctx.drawImage(image, 0, 0);
      framePixels.push([ctx.getImageData(0, 0, 1, 1).data[3], frame.toDataURL()]);
      image.close();
    }
    const result = { frames: decoder.tracks.selectedTrack.frameCount, duration,
      transparent: framePixels.every(([alpha]) => alpha === 0), distinct: new Set(framePixels.map(([, pixels]) => pixels)).size > 1 };
    decoder.close();
    return result;
  });
  assert.deepEqual(webp, { frames: 8, duration: [83000, 84000, 83000], transparent: true, distinct: true });

  const svga = await download("rideSVGA", "svga");
  assert.ok(svga.length > 100);
  assert.match(await $("rideHandoff").textContent(), /user_portrait/);
  const result = await page.evaluate(async () => {
    const key = "user_portrait";
    const item = await new Promise((resolve, reject) => new SVGA.Parser().load(document.querySelector("#rideDownload").href, resolve, reject));
    const pose = item.sprites.find((sprite) => sprite.imageKey === key).frames[0];
    const placeholder = new Image();
    placeholder.src = "data:image/png;base64," + item.images[key];
    await placeholder.decode();
    const square = document.createElement("canvas");
    square.width = square.height = pose.layout.width;
    const px = square.getContext("2d");
    px.drawImage(placeholder, 0, 0);
    const blank = px.getImageData(5, 5, 1, 1).data[3];
    px.fillStyle = "#00ffff";
    px.beginPath();
    px.arc(square.width / 2, square.height / 2, square.width / 2, 0, Math.PI * 2);
    px.fill();
    const replacement = square.toDataURL();
    const preload = new Image();
    preload.src = replacement;
    await preload.decode();
    const host = document.createElement("canvas");
    host.width = 144; host.height = 96;
    document.body.append(host);
    const player = new SVGA.Player(host);
    player.setVideoItem(item);
    player.setImage(replacement, key);
    const get = (x, y) => [...host.getContext("2d").getImageData(x, y, 1, 1).data];
    const center = [pose.transform.tx + Math.floor(pose.layout.width / 2), pose.transform.ty + Math.floor(pose.layout.height / 2)];
    let avatar;
    for (let i = 0; i < 60; i++) {
      player.stepToFrame(0, false);
      avatar = get(...center);
      if (avatar[1] === 255 && avatar[2] === 255) break;
      await new Promise(requestAnimationFrame);
    }
    const answer = { blank, frames: item.frames, fps: item.FPS, keys: Object.keys(item.images), center, avatar, corner: get(0, 0) };
    player.stopAnimation();
    host.remove();
    return answer;
  });
  assert.equal(result.frames, 8);
  assert.equal(result.fps, 12);
  assert.equal(result.blank, 0);
  assert.equal(result.keys.length, 9);
  assert.deepEqual(result.center, expectedCenter);
  assert.deepEqual(result.avatar, [0, 255, 255, 255]);
  assert.deepEqual(result.corner, [0, 0, 0, 0]);

  await $("rideAvatarOn").uncheck();
  await download("rideSVGA", "svga");
  assert.equal(await $("rideCopy").isVisible(), false);
  const noAvatar = await page.evaluate(async () => {
    const item = await new Promise((resolve, reject) => new SVGA.Parser().load(document.querySelector("#rideDownload").href, resolve, reject));
    return Object.keys(item.images);
  });
  assert.equal(noAvatar.length, 8);
  assert.ok(noAvatar.every((key) => /^ride_frame_/.test(key)));
  await require("./ride-yy.cjs")(page);

  await $("rideBack").click();
  assert.equal(await page.evaluate(() => document.activeElement.id), "rideToolOpen");
  assert.equal(await $("rideVideo").getAttribute("src"), null);
  assert.deepEqual(sent, []);
  page.off("request", capture);
  await $("toolTab-product").click();
  console.log("PASS: ride demo, real video import and chroma key, trim, direct portrait positioning/key validation, transparent WebP/PNG, dynamic avatar replacement in official SVGA player, opt-out and cleanup.");
};
