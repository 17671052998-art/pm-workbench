const assert = require("node:assert/strict");
const { execFile } = require("node:child_process");
const { promisify } = require("node:util");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { createCanvas, loadImage } = require("@napi-rs/canvas");
const { unzipSync } = require("fflate");

const exec = promisify(execFile);
const paintPixels = (width, height, draw) => {
  const canvas = createCanvas(width, height);
  draw(canvas.getContext("2d"));
  return canvas.toBuffer("image/png");
};
const raw = () => paintPixels(34, 26, (ctx) => {
  ctx.fillStyle = "#e7e8ff";
  ctx.fillRect(3, 4, 28, 18);
  ctx.fillStyle = "#f00"; ctx.fillRect(3, 4, 3, 3);
  ctx.fillStyle = "#00f"; ctx.fillRect(28, 4, 3, 3);
  ctx.fillStyle = "#000";
  ctx.fillRect(9, 0, 3, 1);
  ctx.fillRect(18, 0, 5, 1);
  ctx.fillRect(0, 9, 1, 4);
  ctx.fillRect(6, 25, 22, 1);
  ctx.fillRect(33, 7, 1, 12);
});
async function decode(bytes) {
  const image = await loadImage(Buffer.from(bytes));
  const ctx = createCanvas(image.width, image.height).getContext("2d");
  ctx.drawImage(image, 0, 0);
  return {
    width: image.width, height: image.height,
    pixels: ctx.getImageData(0, 0, image.width, image.height),
    at: (x, y) => [...ctx.getImageData(x, y, 1, 1).data],
  };
}

async function compileAndroid(bytes, filename) {
  const sdk = process.env.ANDROID_SDK_ROOT || process.env.ANDROID_HOME || path.join(os.homedir(), "Library/Android/sdk");
  const dir = path.join(sdk, "build-tools");
  const versions = (await fs.readdir(dir).catch(() => [])).sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
  const candidate = process.env.AAPT2 || (versions.length ? path.join(dir, versions[0], "aapt2") : null);
  if (!candidate) return;
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "orbit-nine-patch-"));
  try {
    await fs.mkdir(path.join(tmp, "drawable"));
    const file = path.join(tmp, "drawable", filename);
    await fs.writeFile(file, bytes);
    await exec(candidate, ["compile", file, "-o", tmp]);
    const compiled = await fs.readFile(path.join(tmp, "drawable_" + filename + ".flat"));
    assert.ok(compiled.includes(Buffer.from("npTc")), "Android did not compile nine-patch metadata");
    console.log("PASS: Android aapt2 accepts the downloaded point-nine PNG and writes its compiled nine-patch chunk.");
  } finally {
    await fs.rm(tmp, { recursive: true, force: true });
  }
}

module.exports = async function verifyBubble(page) {
  const $ = (id) => page.locator("#" + id);
  const { readNinePatch } = await import("../src/chat-bubble-art.mjs");
  await $("toolTab-design").click();
  await $("bubbleToolOpen").click();
  await $("bubbleTitle").waitFor({ state: "visible" });
  assert.match(await $("bubbleFileInfo").textContent(), /模板/);
  assert.ok(await $("bubbleLong").evaluate((c) => c.width) > await $("bubbleShort").evaluate((c) => c.width));
  await page.screenshot({ path: "/tmp/pm-workbench-chat-bubble.png", fullPage: true });
  await $("bubbleTemplate").selectOption("right");
  assert.match(await $("bubbleFileInfo").textContent(), /星紫右尾/);
  const upload = (name, buffer) => $("bubbleFile").setInputFiles({ name, mimeType: "image/png", buffer });
  await upload("进口 气泡.9.png", raw());
  await page.waitForFunction(() => document.querySelector("#bubbleFileInfo").textContent.includes("已读取原拉伸"));
  assert.equal(await $("bubbleDimensions").textContent(), "32 × 24 px");
  assert.equal(await page.locator(".bubble-mark-x").count(), 2);
  const download = async (id) => {
    const pending = page.waitForEvent("download");
    await $(id).click();
    const file = await pending;
    return { name: file.suggestedFilename(), bytes: await fs.readFile(await file.path()) };
  };
  const nine = await download("bubbleNine");
  assert.equal(nine.name, "chat_bubble.9.png");
  const decoded = await decode(nine.bytes);
  assert.deepEqual([decoded.width, decoded.height], [34, 26]);
  assert.deepEqual(decoded.at(0, 0), [0, 0, 0, 0]);
  assert.deepEqual(decoded.at(9, 0), [0, 0, 0, 255]);
  assert.deepEqual(decoded.at(12, 0), [0, 0, 0, 0]);
  assert.deepEqual(decoded.at(3, 4), [255, 0, 0, 255]);
  assert.deepEqual(readNinePatch(decoded.pixels), {
    xRuns: [[8, 11], [17, 22]], yRuns: [[8, 12]], content: { x0: 5, x1: 27, y0: 6, y1: 18 },
  });
  await compileAndroid(nine.bytes, nine.name);

  await page.locator(".bubble-downloads summary").click();
  await $("bubbleManual").check();
  await $("bubbleWidth").fill("3");
  assert.equal(await $("bubblePng").isDisabled(), true);
  await $("bubbleWidth").fill("52");
  await $("bubbleHeight").fill("38");
  const plain = await download("bubblePng");
  const stretched = await decode(plain.bytes);
  assert.equal(plain.name, "chat_bubble_52x38.png");
  assert.deepEqual([stretched.width, stretched.height], [52, 38]);
  assert.deepEqual(stretched.at(2, 3), [255, 0, 0, 255]);
  assert.deepEqual(stretched.at(49, 3), [0, 0, 255, 255]);
  assert.deepEqual(stretched.at(0, 0), [0, 0, 0, 0]);
  const multiZip = unzipSync((await download("bubbleZip")).bytes);
  const config = JSON.parse(Buffer.from(multiZip["bubble.json"]).toString());
  assert.deepEqual(config.stretch.x, [[8, 11], [17, 22]]);
  assert.equal(config.capInsets, undefined);
  assert.deepEqual(config.padding, { left: 5, right: 5, top: 6, bottom: 6 });
  assert.equal((await decode(multiZip[config.image])).width, 32);

  await $("bubbleFlip").click();
  assert.deepEqual(readNinePatch((await decode((await download("bubbleNine")).bytes)).pixels).xRuns, [[10, 15], [21, 24]]);
  await $("bubbleCrop").click();
  assert.equal(await $("bubbleDimensions").textContent(), "28 × 18 px");
  await $("bubbleModeContent").click();
  const stage = await $("bubbleOverlay").boundingBox();
  await page.mouse.move(stage.x + stage.width * 4 / 28, stage.y + stage.height * 3 / 18);
  await page.mouse.down();
  await page.mouse.move(stage.x + stage.width * 23 / 28, stage.y + stage.height * 14 / 18, { steps: 8 });
  await page.mouse.up();
  await $("bubbleModeStretch").click();
  await page.locator('#bubbleWorkspace details').filter({ hasText: "按像素精确调整" }).locator("summary").click();
  await $("bubbleX0").fill("9"); await $("bubbleX1").fill("14");
  await $("bubbleY0").fill("5"); await $("bubbleY1").fill("11");
  await $("bubbleSetArea").click();
  const zip = unzipSync((await download("bubbleZip")).bytes);
  const single = JSON.parse(Buffer.from(zip["bubble.json"]).toString());
  assert.deepEqual(single.capInsets, { left: 9, right: 14, top: 5, bottom: 7 });
  assert.deepEqual(single.padding, { left: 4, right: 5, top: 3, bottom: 4 });
  await $("bubbleDark").check();
  await $("bubbleMessage").fill("这是一条很长的消息。".repeat(15));
  assert.ok(await $("bubbleLong").evaluate((c) => c.height) > await $("bubbleShort").evaluate((c) => c.height));

  await upload("fake.9.png", paintPixels(34, 26, (ctx) => { ctx.fillStyle = "red"; ctx.fillRect(0, 0, 34, 26); }));
  await page.waitForFunction(() => document.querySelector("#bubbleLoadStatus").classList.contains("is-error"));
  assert.equal(await $("bubbleDimensions").textContent(), "28 × 18 px");
  await $("bubbleBack").click();
  assert.equal(await page.evaluate(() => document.activeElement.id), "bubbleToolOpen");
  await $("bubbleToolOpen").click();
  assert.equal(await $("bubbleDimensions").textContent(), "28 × 18 px");
  await $("bubbleBack").click();
  await $("toolTab-product").click();
  console.log("PASS: bubble catalog, preview, multi-section .9.png round trip, exact transparent borders, cropped and mirrored marks, fixed corners in stretched PNG, and portable PNG delivery ZIP.");
};
