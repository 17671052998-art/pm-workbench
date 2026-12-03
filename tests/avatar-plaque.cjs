const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const { unzipSync } = require("fflate");
const { createCanvas, loadImage } = require("@napi-rs/canvas");
const verifyWebPDownload = require("./avatar-webp.cjs");

module.exports = async function testAvatarPlaque(page) {
  const $ = (id) => page.locator(`#${id}`);
  const control = (id) => $(`avatarPlaque${id}`);
  const tab = (id) => page.locator(`[data-studio-tab="${id}"]`);
  const fill = (id) => page.locator(`[data-plaque-fill="${id}"]`);
  const style = (id) => page.locator(`[data-plaque-style="plaque-${id}"]`);
  const row = (name) => page.locator("[data-studio-layer]").filter({ has: page.getByRole("button", { name: `隐藏${name}`, exact: true }).or(page.getByRole("button", { name: `显示${name}`, exact: true })) });
  const select = (name) => row(name).locator('[data-layer-action="select"]').click();
  const show = (name) => row(name).locator('[data-layer-action="visibility"]').click();
  const preview = () => $("avatarPreview").evaluate((canvas) => canvas.toDataURL());
  const download = async (id) => {
    const pending = page.waitForEvent("download");
    await $(id).click();
    return pending;
  };

  const original = await preview();
  await tab("plaque").click();
  assert.equal(await page.locator("[data-plaque-style]:visible").count(), 3);
  assert.equal(await control("Fields").isVisible(), false);
  await style("ribbon").click();
  assert.deepEqual(await page.locator("[data-studio-layer] strong").allTextContents(), ["牌匾文字", "紫晶卷带", "主环"]);
  assert.equal(await control("Text").inputValue(), "TOP 2");
  await page.waitForFunction(() => [...document.querySelectorAll('[data-plaque-fill] img, [data-plaque-style] img')].every((img) => img.complete && img.naturalWidth));
  const gold = await preview();
  assert.notEqual(gold, original);
  await page.screenshot({ path: "/tmp/pm-workbench-avatar-layers.png", fullPage: true });

  await select("紫晶卷带");
  assert.equal(await page.locator('[data-studio-geometry="scale"]').inputValue(), "50");
  await tab("plaque").click();
  await style("laurel").click();
  assert.equal(await page.locator("[data-studio-layer]").count(), 3);
  const laurel = await preview();
  assert.notEqual(laurel, gold);
  await style("diamond").click();
  assert.notEqual(await preview(), laurel);
  await style("ribbon").click();
  await select("牌匾文字");
  await control("Text").fill("荣耀之星");
  const chinese = await preview();
  await control("Text").fill("九天玄月");
  assert.notEqual(await preview(), chinese);
  await control("Text").fill("荣耀".repeat(15));
  assert.equal(Array.from(await control("Text").inputValue()).length, 18);
  await control("Text").fill("荣耀之星");
  await fill("crystal").click();
  const crystal = await preview();
  await control("Color").fill("#55ccff");
  assert.notEqual(await preview(), crystal);
  await control("Natural").click();
  assert.equal(await preview(), crystal);
  await fill("solid").click();
  await control("Color").fill("#ff374f");
  assert.notEqual(await preview(), crystal);
  await fill("pearl").click();
  await show("紫晶卷带");
  assert.notEqual(await preview(), original, "text stays visible without the plaque");
  await show("牌匾文字");
  assert.equal(await preview(), original);
  await show("紫晶卷带");
  await show("牌匾文字");
  await control("TextOnly").click();
  await control("Text").fill("此层不导出");
  await show("独立文字");
  await select("牌匾文字");

  // Light belongs to the lettering, not the plaque beneath it.
  await tab("attributes").click();
  await $("avatarStudioFxType").selectOption("sweep");
  await select("紫晶卷带");
  assert.equal(await $("avatarStudioFxType").inputValue(), "none");
  await $("avatarSize").selectOption("160");
  await $("avatarStudioDuration").selectOption("1.2");
  const pngBytes = await fs.readFile(await (await download("avatarPNG")).path());
  const layers = unzipSync(await fs.readFile(await (await download("avatarZip")).path()));
  assert.deepEqual(Object.keys(layers), ["1-主环.png", "2-紫晶卷带.png", "3-牌匾文字.png"]);
  const raster = await loadImage(Buffer.from(layers["2-紫晶卷带.png"]));
  const ctx = createCanvas(160, 160).getContext("2d");
  ctx.drawImage(raster, 0, 0);
  const { data } = ctx.getImageData(0, 0, 160, 160);
  const xs = [], ys = [];
  for (let x = 0; x < 160; x++) for (let y = 0; y < 160; y++) if (data[(y * 160 + x) * 4 + 3] > 80) { xs.push(x); ys.push(y); }
  assert.ok(Math.max(...xs) - Math.min(...xs) <= 80, "the default plaque uses at most half the square, not most of the frame");
  assert.ok(Math.max(...ys) - Math.min(...ys) < 17, "the nameplate is slim");
  const svga = await download("avatarSVGA");
  const view = await page.evaluate(async (poster) => {
    const video = await new Promise((resolve, reject) => new SVGA.Parser().load(document.querySelector("#avatarDownload").href, resolve, reject));
    const width = 160, height = 160, canvas = document.createElement("canvas");
    canvas.width = width; canvas.height = height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const decode = async (base64) => {
      const img = new Image();
      img.src = `data:image/png;base64,${base64}`;
      await img.decode();
      return img;
    };
    ctx.drawImage(await decode(poster), 0, 0);
    const target = ctx.getImageData(0, 0, width, height).data;
    ctx.clearRect(0, 0, width, height);
    const visual = video.sprites.filter((item) => item.frames[0].alpha);
    for (const item of visual) {
      const frame = item.frames[0];
      ctx.drawImage(await decode(video.images[item.imageKey]), frame.transform.tx, frame.transform.ty);
    }
    const actual = ctx.getImageData(0, 0, width, height).data;
    let differing = 0;
    for (let p = 3; p < actual.length; p += 4) {
      if (Math.abs(actual[p] - target[p]) > 2 || (actual[p] > 80 && [1, 2, 3].some((k) => Math.abs(actual[p - k] - target[p - k]) > 8))) differing++;
    }
    const host = document.createElement("canvas");
    host.width = width; host.height = height;
    document.body.append(host);
    const player = new SVGA.Player(host);
    player.setVideoItem(video);
    const playerCtx = host.getContext("2d", { willReadFrequently: true });
    const plaquePixel = (136 * width + 80) * 4;
    let playerMatches = false;
    for (let attempt = 0; attempt < 60; attempt++) {
      player.stepToFrame(0, false);
      const renderedPlaque = [...playerCtx.getImageData(80, 136, 1, 1).data];
      playerMatches = renderedPlaque.every((value, i) => Math.abs(value - target[plaquePixel + i]) < 8);
      if (playerMatches) break;
      await new Promise(requestAnimationFrame);
    }
    player.stopAnimation();
    host.remove();
    return { frames: video.frames, visible: visual.map(({ imageKey }) => imageKey), keys: Object.keys(video.images), differing,
      playerMatches,
      rendered: differing >= 12 ? canvas.toDataURL().split(",")[1] : null,
      placements: visual.map((item) => ({ layout: item.frames[0].layout, transform: item.frames[0].transform })) };
  }, pngBytes.toString("base64"));
  assert.match(svga.suggestedFilename(), /\.svga$/);
  assert.equal(view.frames, 36);
  assert.match(view.visible[0], /^layer_1_ring_frame_0$/);
  assert.match(view.visible[1], /^layer_2_layer_\d+$/);
  assert.match(view.visible[2], /^layer_3_layer_\d+_frame_0$/);
  assert.equal(view.keys.filter((key) => key.startsWith("layer_2_")).length, 1);
  assert.equal(view.keys.filter((key) => key.startsWith("layer_3_")).length, 36);
  assert.ok(view.playerMatches, "the official player paints the plaque at its exported position");
  if (view.rendered) {
    await fs.writeFile("/tmp/pm-workbench-layered-frame.png", Buffer.from(view.rendered, "base64"));
    await fs.writeFile("/tmp/pm-workbench-flattened-frame.png", pngBytes);
  }
  assert.ok(view.differing < 12, `layered frame should match the flattened poster: ${view.differing} ${JSON.stringify(view.placements)}`);
  await verifyWebPDownload(page, 160, 36);
  console.log("PASS: compact plaque styles and independent lettering, imported font fallback, lettering-only lighting, aligned PNG layers, layered SVGA placement, and WebP export.");
};
