const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const { unzipSync } = require("fflate");
const { createCanvas } = require("@napi-rs/canvas");
const verifyWebPDownload = require("./avatar-webp.cjs");

function fixture(opaque = false) {
  const canvas = createCanvas(240, 240);
  const ctx = canvas.getContext("2d");
  if (opaque) { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, 240, 240); }
  ctx.strokeStyle = "#c38c45";
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(120, 120, 62, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = "#65c5ff";
  ctx.fillRect(108, 8, 24, 24);
  ctx.fillRect(17, 105, 14, 26);
  ctx.fillRect(209, 105, 14, 26);
  ctx.fillRect(108, 207, 24, 25);
  return canvas.toBuffer("image/png");
}

module.exports = async function testAvatarMaterial(page) {
  await require("./avatar-part-motion.cjs")();
  const $ = (id) => page.locator("#" + id);
  const input = (filename, buffer) => $("avatarMaterialFile").setInputFiles({ name: filename, mimeType: "image/png", buffer });
  const download = async (id) => {
    const event = page.waitForEvent("download");
    await $(id).click();
    const file = await event;
    return { name: file.suggestedFilename(), bytes: await fs.readFile(await file.path()) };
  };
  await page.emulateMedia({ reducedMotion: "reduce" });
  await $("toolTab-design").click();
  await $("avatarToolOpen").click();
  await $("avatarModeMaterial").click();
  assert.equal(await $("avatarSVGA").isDisabled(), true);
  await input("invalid.png", Buffer.from("bad image"));
  await page.waitForFunction(() => document.querySelector("#avatarMaterialStatus").classList.contains("is-error"));
  await input("opaque.png", fixture(true));
  await $("avatarPartSettings").waitFor({ state: "visible" });
  assert.equal(await $("avatarMatteToggle").isChecked(), true);
  const alpha = (x, y) => $("avatarPreview").evaluate((canvas, coords) => canvas.getContext("2d").getImageData(...coords, 1, 1).data[3], [x, y]);
  assert.equal(await alpha(240, 240), 0);
  await $("avatarMatteToggle").uncheck();
  await $("avatarMatteApply").click();
  assert.equal(await alpha(240, 240), 255);
  await input("transparent.png", fixture());
  await page.waitForFunction(() => document.querySelector("#avatarMaterialFileInfo").textContent.includes("transparent.png"));
  assert.equal(await $("avatarMatteToggle").isChecked(), false);
  assert.equal(await alpha(240, 240), 0);
  assert.equal(await page.locator("#avatarParts button").count(), 5);
  const choose = (id) => page.locator('#avatarParts button[data-part="' + id + '"]').click();
  await choose(1);
  await $("avatarPartSolo").check();
  assert.equal(await alpha(240, 165), 0);
  assert.ok(await alpha(240, 56) > 200);
  const floatAllowed = await $("avatarPartMotion").locator('option[value="float"]').evaluate((option) => !option.disabled);
  assert.equal(floatAllowed, true);
  await $("avatarPartMotion").selectOption("float");
  await $("avatarPartStrength").fill("77");
  await choose(3);
  await choose(1);
  assert.equal(await $("avatarPartMotion").inputValue(), "float");
  assert.equal(await $("avatarPartStrength").inputValue(), "77");

  await $("avatarPartAdd").click();
  assert.equal(await $("avatarSVGA").isDisabled(), true);
  const box = await $("avatarLasso").boundingBox();
  const point = (x, y) => [box.x + box.width * x, box.y + box.height * y];
  await page.mouse.move(...point(.59, .14));
  await page.mouse.down();
  for (const p of [[.68, .14], [.68, .4], [.59, .4], [.59, .14]]) await page.mouse.move(...point(...p), { steps: 6 });
  await page.mouse.up();
  await $("avatarLassoConfirm").click();
  assert.equal(await $("avatarPartCount").textContent(), "6 个零件");
  assert.match(await $("avatarPartHint").textContent(), /固定接缝/);
  assert.equal(await $("avatarPartMotion").locator('optgroup[label="晃动与形变"] option').count(), 7);
  await $("avatarPartMotion").selectOption("shake");
  assert.equal(await $("avatarPartMotion").inputValue(), "shake");
  await $("avatarPartRemove").click();
  assert.equal(await $("avatarPartCount").textContent(), "5 个零件");
  await $("avatarPartSolo").uncheck();
  await $("avatarMaterialDuration").selectOption("1.2");
  await $("avatarSize").selectOption("160");

  const zip = await download("avatarZip");
  assert.equal(zip.name, "头像框-素材-零件.zip");
  const files = Object.entries(unzipSync(zip.bytes));
  assert.equal(files.length, 5);
  assert.ok(files.every(([name, png]) => name.endsWith(".png") && Buffer.from(png).readUInt32BE(16) === 160));
  const png = await download("avatarPNG");
  const svga = await download("avatarSVGA");
  assert.ok(svga.bytes.length > 1000);
  const result = await page.evaluate(async (first) => {
    const item = await new Promise((resolve, reject) => new SVGA.Parser().load(document.querySelector("#avatarDownload").href, resolve, reject));
    const images = Object.values(item.images);
    return [item.FPS, item.frames, item.videoSize.width, new Set(images).size, images[0] === first];
  }, png.bytes.toString("base64"));
  assert.deepEqual([result[0], result[1], result[2], result[4]], [20, 24, 160, true]);
  assert.ok(result[3] > 15);
  await verifyWebPDownload(page, 160, 24);

  if (process.env.AVATAR_SAMPLE_FILE) {
    await input("reference-frame.png", await fs.readFile(process.env.AVATAR_SAMPLE_FILE));
    await page.waitForFunction(() => document.querySelector("#avatarMaterialFileInfo").textContent.includes("reference-frame.png"));
    assert.equal(await $("avatarMatteToggle").isChecked(), false);
    assert.equal(await alpha(240, 240), 0);
    assert.equal(await page.locator("#avatarParts button").count(), 5);
    await $("avatarBackground").selectOption("checker");
    await page.screenshot({ path: "/tmp/pm-workbench-avatar-material.png", fullPage: true });
    for (const id of [0, 1, 3, 4]) {
      await choose(id);
      await $("avatarPartMotion").selectOption("still");
    }
    await choose(2);
    await $("avatarPartMotion").selectOption("flutter");
    await $("avatarPartStrength").fill("100");
    await $("avatarPartSolo").check();
    await page.screenshot({ path: "/tmp/pm-workbench-avatar-material-part.png", fullPage: true });
    await $("avatarPartSolo").uncheck();
    const actual = await download("avatarSVGA");
    assert.ok(actual.bytes.length > 1000);
    await $("avatarSize").selectOption("240");
    await verifyWebPDownload(page, 240, 24);
  }
  await $("avatarModeTemplate").click();
  assert.equal(await $("avatarTemplateSettings").isVisible(), true);
  await $("avatarModeMaterial").click();
  assert.equal(await $("avatarPartSettings").isVisible(), true);
  await $("avatarBack").click();
  await page.locator('[data-page="dashboard"]').click();
  await page.locator('[data-page="tools"]').click();
  await page.emulateMedia({ reducedMotion: null });
  console.log("PASS: static avatar import, protected alpha, background recovery, editable parts and safe motion presets, lasso, separate PNG ZIP and animated SVGA.");
};
