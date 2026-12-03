const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const { unzipSync } = require("fflate");
const { createCanvas, loadImage } = require("@napi-rs/canvas");
const verifyWebPDownload = require("./avatar-webp.cjs");

module.exports = async function testAvatarDecorations(page) {
  const $ = (id) => page.locator(`#${id}`);
  const field = (id) => $(`avatarStudio${id}`);
  const options = (id) => $(`avatarDecoration${id}`);
  const rows = () => page.locator("[data-studio-layer]");
  const row = (id) => page.locator(`[data-studio-layer="${id}"]`);
  const selected = () => page.locator('[data-studio-layer][data-selected="true"]').getAttribute("data-studio-layer");
  const select = (id) => row(id).locator('[data-layer-action="select"]').click();
  const visible = (id) => row(id).locator('[data-layer-action="visibility"]').click();
  const asset = (id) => page.locator(`[data-studio-asset="fx-${id}"]`);
  const pose = (name) => page.locator(`[data-studio-geometry="${name}"]`);
  const preview = () => $("avatarPreview").evaluate((canvas) => canvas.toDataURL());
  const download = async (id) => {
    const event = page.waitForEvent("download");
    await $(id).click();
    return event;
  };

  await select("ring");
  await field("FxType").selectOption("none");
  await field("Duration").selectOption("1.2");
  const base = await preview();
  await field("ShowDecorations").click();
  assert.equal(await field("Filter").inputValue(), "decorations");
  assert.equal(await page.locator('[data-studio-asset]:visible').count(), 9);
  await page.waitForFunction(() => [...document.querySelectorAll('[data-studio-collection="decorations"] canvas')]
    .every((canvas) => canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data
      .some((value, i) => i % 4 === 3 && value > 130)));
  const stage = $("avatarPreview"), bounds = await stage.boundingBox();
  await asset("lightning-blue").dragTo(stage, { targetPosition: { x: bounds.width * .72, y: bounds.height * .26 } });
  const lightning = await selected();
  assert.notEqual(lightning, "ring");
  assert.equal(await pose("x").inputValue(), "72");
  assert.equal(await pose("y").inputValue(), "26");
  assert.equal(await options("Name").textContent(), "闪电");
  assert.equal(await options("Color").inputValue(), "#438fff");
  assert.equal(await options("Playing").isChecked(), true);
  assert.notEqual(await preview(), base);
  const blue = await preview();
  await options("Color").fill("#ff2658");
  await options("Strength").fill("65");
  await options("Cycles").selectOption("2");
  assert.notEqual(await preview(), blue);
  await options("Reset").click();
  assert.equal(await options("Color").inputValue(), "#438fff");
  await options("Playing").uncheck();
  assert.equal(await $("avatarPlay").isDisabled(), true, "static decoration does not force animation");
  assert.equal(await options("Cycles").isDisabled(), true);
  await options("Playing").check();
  assert.equal(await $("avatarPlay").isEnabled(), true);

  await field("ShowDecorations").click();
  await asset("fire-gold").click();
  const fire = await selected();
  await asset("snow-blue").click();
  const snow = await selected();
  assert.equal(await rows().count(), 4);
  assert.deepEqual(await rows().locator("strong").allTextContents(), ["冰蓝雪花", "金橙火焰", "苍蓝闪电", "主环"]);
  await field("Down").click();
  assert.deepEqual(await rows().locator("strong").allTextContents(), ["金橙火焰", "冰蓝雪花", "苍蓝闪电", "主环"]);
  const visibleFire = await preview();
  await visible(fire);
  assert.notEqual(await preview(), visibleFire);
  await visible(fire);
  await page.screenshot({ path: "/tmp/pm-workbench-avatar-decorations.png", fullPage: true });

  await $("avatarSize").selectOption("160");
  await field("Duration").selectOption("4");
  assert.equal(await $("avatarFPS").inputValue(), "30");
  assert.deepEqual(await $("avatarFPS").locator("option").evaluateAll((options) => options.map(({ value }) => value)), ["15", "20", "30"]);
  assert.match(await $("avatarExportInfo").textContent(), /30 FPS · 120 帧/);
  const paints = await stage.evaluate((canvas) => {
    const play = document.querySelector("#avatarPlay");
    const wasPlaying = play.textContent === "暂停预览";
    if (wasPlaying) play.click();
    const request = window.requestAnimationFrame, cancel = window.cancelAnimationFrame;
    const context = canvas.getContext("2d"), clear = context.clearRect;
    let count = 0;
    let tick;
    // Simulate the display clock instead of depending on headless Chrome refresh throttling.
    window.requestAnimationFrame = (callback) => { tick = callback; return 1; };
    window.cancelAnimationFrame = () => { tick = undefined; };
    context.clearRect = (...rect) => { count++; clear.apply(context, rect); };
    try {
      play.click();
      for (let i = 0; i < 60; i++) tick(i * 1000 / 60);
      return count;
    } finally {
      play.click();
      window.requestAnimationFrame = request;
      window.cancelAnimationFrame = cancel;
      delete context.clearRect;
      if (wasPlaying) play.click();
    }
  });
  assert.ok(paints >= 29 && paints <= 30, `preview painted ${paints} frames across 60 display ticks`);
  const file = await verifyWebPDownload(page, 160, 120, { allFrames: true });
  await file.saveAs("/tmp/pm-workbench-avatar-decorations-30fps.webp");
  const png = await download("avatarPNG");
  assert.match(png.suggestedFilename(), /\.png$/);
  const zip = unzipSync(await fs.readFile(await (await download("avatarZip")).path()));
  assert.deepEqual(Object.keys(zip), ["1-主环.png", "2-苍蓝闪电.png", "3-冰蓝雪花.png", "4-金橙火焰.png"]);
  const ctx = createCanvas(160, 160).getContext("2d");
  ctx.drawImage(await loadImage(Buffer.from(zip["2-苍蓝闪电.png"])), 0, 0);
  const { data } = ctx.getImageData(0, 0, 160, 160);
  assert.equal(data[3], 0);
  assert.ok(data.some((value, i) => i % 4 === 3 && value > 100), "sprite PNG includes visible decoration at its stage position");
  await download("avatarSVGA");
  const movie = await page.evaluate(async () => {
    const item = await new Promise((resolve, reject) => new SVGA.Parser().load(document.querySelector("#avatarDownload").href, resolve, reject));
    return { fps: item.FPS, frames: item.frames, keys: Object.keys(item.images) };
  });
  assert.equal(movie.fps, 30);
  assert.equal(movie.frames, 120);
  assert.equal(movie.keys.filter((key) => key === "layer_1_ring").length, 1);
  for (const n of [2, 3, 4]) assert.equal(movie.keys.filter((key) => key.startsWith(`layer_${n}_`) && key.includes("_frame_")).length, 120);

  await field("Duration").selectOption("1.2");
  await $("avatarFPS").selectOption("15");
  assert.match(await $("avatarExportInfo").textContent(), /15 FPS · 18 帧/);
  await verifyWebPDownload(page, 160, 18, { fps: 15, allFrames: true });
  await download("avatarSVGA");
  const lowRate = await page.evaluate(async () => {
    const item = await new Promise((resolve, reject) => new SVGA.Parser().load(document.querySelector("#avatarDownload").href, resolve, reject));
    return [item.FPS, item.frames];
  });
  assert.deepEqual(lowRate, [15, 18]);
  await $("avatarFPS").selectOption("30");

  for (const id of [fire, snow, lightning]) {
    await select(id);
    await field("Remove").click();
  }
  await select("ring");
  await field("Quick").selectOption("gold-duet");
  console.log(`PASS: effect-layer preview painted ${paints} frames across 60 display ticks; WebP and SVGA are 30 FPS / 120 frames at 4s and 15 FPS / 18 frames at 1.2s; PNG, layer ZIP, drag placement and color still work.`);
};
