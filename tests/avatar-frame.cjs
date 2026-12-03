const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const verifyWebPDownload = require("./avatar-webp.cjs");

module.exports = async function testAvatarFrame(page) {
  const $ = (id) => page.locator("#" + id);
  const download = async (id) => {
    const event = page.waitForEvent("download");
    await $(id).click();
    return await event;
  };
  await page.emulateMedia({ reducedMotion: "reduce" });
  await $("toolTab-design").click();
  await $("avatarToolOpen").click();
  assert.equal(await $("avatarTitle").isVisible(), true);
  await $("avatarModeTemplate").click();
  assert.equal(await page.locator("[data-avatar-preset]").count(), 6);
  assert.equal(await $("avatarPlay").textContent(), "播放预览");
  const preview = () => $("avatarPreview").evaluate((canvas) => canvas.toDataURL());
  const orbit = await preview();
  await page.locator('[data-avatar-preset="crown"]').click();
  assert.notEqual(await preview(), orbit);
  assert.equal(await $("avatarMotion").inputValue(), "shine");
  await $("avatarBaseColor").fill("#ff0000");
  await $("avatarWidth").fill("9");
  assert.equal(await $("avatarWidthValue").textContent(), "9");
  await $("avatarReset").click();
  assert.equal(await $("avatarBaseColor").inputValue(), "#c67426");
  await page.screenshot({ path: "/tmp/pm-workbench-avatar-frame.png", fullPage: true });
  await $("avatarPlay").click();
  const before = await preview();
  await page.waitForFunction((data) => document.querySelector("#avatarPreview").toDataURL() !== data, before);
  await $("avatarPlay").click();
  await $("avatarBackground").selectOption("checker");
  assert.equal(await $("avatarStage").getAttribute("data-bg"), "checker");
  await $("avatarOnly").check();
  assert.equal(await $("avatarPortrait").isVisible(), false);

  const photo = await page.evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 20; canvas.height = 10;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ff00ff";
    ctx.fillRect(0, 0, 20, 10);
    return canvas.toDataURL().split(",")[1];
  });
  await $("avatarFile").setInputFiles({ name: "invalid.png", mimeType: "image/png", buffer: Buffer.from("invalid") });
  await page.waitForFunction(() => document.querySelector("#avatarPhotoStatus").classList.contains("is-error"));
  await $("avatarFile").setInputFiles({ name: "sample.png", mimeType: "image/png", buffer: Buffer.from(photo, "base64") });
  await $("avatarRemove").waitFor({ state: "visible" });
  assert.equal(await $("avatarOnly").isChecked(), false);
  assert.deepEqual(await $("avatarPortrait").evaluate((canvas) => Array.from(canvas.getContext("2d").getImageData(240, 240, 1, 1).data)), [255, 0, 255, 255]);
  await $("avatarSize").selectOption("160");
  await $("avatarDuration").selectOption("1.2");
  assert.match(await $("avatarExportInfo").textContent(), /30 FPS · 36 帧/);

  const png = await download("avatarPNG");
  assert.match(png.suggestedFilename(), /-160\.png$/);
  const pngBytes = await fs.readFile(await png.path());
  assert.equal(pngBytes.readUInt32BE(16), 160);
  assert.equal(pngBytes.readUInt32BE(20), 160);
  const svga = await download("avatarSVGA");
  assert.match(svga.suggestedFilename(), /-160\.svga$/);
  assert.ok((await fs.stat(await svga.path())).size > 1000);
  await page.addScriptTag({ path: path.join(__dirname, "../node_modules/svgaplayerweb/build/svga.min.js") });
  const movie = await page.evaluate(async (pngBase64) => {
    const item = await new Promise((resolve, reject) => new SVGA.Parser().load(document.querySelector("#avatarDownload").href, resolve, reject));
    const images = Object.values(item.images);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 160;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const pixels = [];
    for (const encoded of images) {
      const image = new Image();
      image.src = "data:image/png;base64," + encoded;
      await image.decode();
      ctx.clearRect(0, 0, 160, 160);
      ctx.drawImage(image, 0, 0);
      pixels.push([ctx.getImageData(80, 80, 1, 1).data[3], ctx.getImageData(0, 0, 1, 1).data[3], ctx.getImageData(80, 140, 1, 1).data[3]]);
    }
    return {
      size: [item.videoSize.width, item.videoSize.height], fps: item.FPS, frames: item.frames,
      unique: new Set(images).size, matchesFirst: images[0] === pngBase64, pixels,
      visibleFrames: item.sprites.map((sprite) => sprite.frames.flatMap((frame, i) => frame.alpha ? [i] : [])),
    };
  }, pngBytes.toString("base64"));
  assert.deepEqual(movie.size, [160, 160]);
  assert.equal(movie.fps, 30);
  assert.equal(movie.frames, 36);
  assert.ok(movie.matchesFirst);
  assert.ok(movie.unique > 10);
  assert.equal(movie.pixels.length, 36);
  assert.ok(movie.pixels.every(([center, corner, ring]) => center === 0 && corner === 0 && ring > 200));
  assert.deepEqual(movie.visibleFrames, Array.from({ length: 36 }, (_, i) => [i]));
  await verifyWebPDownload(page, 160, 36);
  await $("avatarMotion").selectOption("still");
  assert.equal(await $("avatarDuration").isDisabled(), true);
  assert.equal(await $("avatarFPS").isDisabled(), true);
  assert.equal(await $("avatarDownload").isVisible(), false);
  await download("avatarSVGA");
  const stillFrames = await page.evaluate(async () => (await new Promise((resolve, reject) => new SVGA.Parser().load(document.querySelector("#avatarDownload").href, resolve, reject))).frames);
  assert.equal(stillFrames, 1);
  await verifyWebPDownload(page, 160, 1);
  await $("avatarRemove").click();
  assert.equal(await $("avatarRemove").isVisible(), false);
  await $("avatarBack").click();
  assert.equal(await page.evaluate(() => document.activeElement.id), "avatarToolOpen");
  assert.equal(await $("toolTab-design").getAttribute("aria-selected"), "true");
  await $("avatarToolOpen").click();
  assert.equal(await $("avatarMotion").inputValue(), "still");
  await page.locator('[data-page="dashboard"]').click();
  assert.equal(await $("avatarWorkspace").count(), 0);
  await page.locator('[data-page="tools"]').click();
  await page.emulateMedia({ reducedMotion: null });
  console.log("PASS: avatar templates, custom appearance, local photo preview, exact transparent PNG and 30 FPS animation in native WebP and SVGA players, static mode and navigation.");
};
