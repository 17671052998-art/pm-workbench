const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const { gzipSync } = require("node:zlib");
const { zipSync, strToU8 } = require("fflate");

const words = (...values) => {
  const bytes = Buffer.alloc(values.length * 4);
  values.forEach((value, index) => bytes.writeUInt32LE(value, index * 4));
  return bytes;
};
const sourceText = "超级测试 · العربية · Tiếng Việt · 中文😀\n第二行";

function objectPackage(records) {
  const strings = [];
  const intern = (value) => {
    if (!strings.includes(value)) strings.push(value);
    return strings.indexOf(value) + 1;
  };
  const payload = records.map(([type, fields], i) => Buffer.concat([
    words(9, i + 1, intern(type), 1, fields.length),
    ...fields.flatMap(([key, value]) => [words(8, intern(key)), typeof value === "string" ? words(8, intern(value)) : value]),
  ]));
  return Buffer.concat([
    words(27, 11, 0, 0, 0, 50001, 31, strings.length),
    ...strings.flatMap((s) => { const data = Buffer.from(s); return [words(data.length), data]; }),
    words(30, records.length), Buffer.alloc(records.length * 16), words(26, 15, 1, 18, 1), ...payload, words(28),
  ]);
}

function fixture(extra = [], fields = []) {
  const design = objectPackage([["Axure:DesignDocument", []], ["Axure:PackageInfo", [["package-name", "测试页"]]]]);
  const page = objectPackage([["Axure:Page", []], ["Axure:DiagramObject:VectorShape", [["Text", sourceText], ...fields]], ["Axure:DiagramObject:Layer", []], ["Axure:DiagramObject:ImageBox", [["image", Buffer.concat([words(4, 6), Buffer.from([0xff, 0xd8, 1, 2, 0xff, 0xd9])])]]], ...extra]);
  const settings = objectPackage([["Axure:DocumentSettings", []]]);
  const data = [gzipSync(design), gzipSync(page), gzipSync(settings), gzipSync("<BreakingChanges></BreakingChanges>")];
  const offsets = data.map((_, i) => data.slice(0, i).reduce((n, b) => n + b.length + 8, 0));
  const directory = Buffer.from(JSON.stringify({ root: { parts: { DesignDocument: offsets[0], DocumentSettings: offsets[2], "11.0.0.4137.version": offsets[3] }, children: { page: { parts: { package: offsets[1] } } } } }));
  const flags = [0];
  for (let size = directory.length;; size >>>= 7) { flags.push(size >= 128 ? (size & 127) | 128 : size); if (size < 128) break; }
  const index = Buffer.concat([Buffer.from(flags), directory]);
  return Buffer.concat([Buffer.from([0xac, 0xef, 11, 0]), words(index.length), index, ...data.flatMap((b) => [words(0, b.length), b])]);
}

module.exports = async function testAxure(page) {
  const { inspectAxure, convertAxureToRp9 } = await import("../src/axure-convert.mjs");
  const { readRpContainer, readRpObjects } = await import("../src/axure-format.mjs");
  const bytes = fixture(), original = Buffer.from(bytes), input = inspectAxure(bytes);
  assert.deepEqual(input.info.stats, { pages: 1, layers: 3, textRuns: 1, imageWidgets: 1 });
  assert.deepEqual(input.info.blockers, []);
  const converted = convertAxureToRp9(input), output = readRpContainer(converted);
  assert.equal(output.major, 9); assert.equal(output.parts.length, 4);
  const obj = output.parts.filter((p) => p.names.some((n) => !n.endsWith(".version"))).map((p) => readRpObjects(p.data));
  assert.ok(obj.every((p) => p.version === 9));
  assert.equal(obj[0].records[1].body.entries.get("root-panel-infos").length, 0);
  assert.equal(obj[1].records[1].body.entries.get("Text").scalar, sourceText);
  assert.deepEqual(Buffer.from(output.parts[1].data.subarray(20)), Buffer.from(input.project.parts[1].data.subarray(20)), "all original page bytes, including the UTF-8 table and image bytes, are unchanged");
  assert.deepEqual(bytes, original, "source bytes remain immutable");
  assert.match(inspectAxure(converted).info.blockers[0], /已经是 RP 9/);
  assert.match(inspectAxure(zipSync({ "8.0.0.3300.version": strToU8("legacy") })).info.blockers[0], /RP 8/);
  const interaction = fixture([["Axure:InteractionEvent", []]]), unsupported = inspectAxure(interaction);
  assert.match(unsupported.info.blockers[0], /交互/);
  assert.throws(() => convertAxureToRp9(unsupported), /未生成/);
  assert.match(inspectAxure(fixture([], [["Radius", words(5, 24)]])).info.blockers[0], /Radius/);
  assert.throws(() => inspectAxure(bytes.subarray(0, -1)), /结构/);
  assert.throws(() => inspectAxure(Buffer.from("not an rp file")), /不是/);
  const incorrectVersion = Buffer.from(bytes); incorrectVersion[2] = 9;
  assert.throws(() => inspectAxure(incorrectVersion), /不一致/);

  if (!page) return;
  const uploads = [];
  const track = (request) => { if (["POST", "PUT", "PATCH"].includes(request.method())) uploads.push(request.url()); };
  page.on("request", track);
  try {
    await page.locator("#axureToolOpen").click();
    assert.equal(await page.locator("#axureWorkspace").isVisible(), true);
    assert.equal(await page.locator("#axureConvert").isDisabled(), true);
    const select = (buffer) => page.locator("#axureFile").setInputFiles({ name: "测试工程.rp", mimeType: "application/octet-stream", buffer });
    await select(interaction);
    await page.locator("#axureReport").waitFor({ state: "visible" });
    assert.match(await page.locator("#axureIssues").textContent(), /交互/);
    assert.equal(await page.locator("#axureConvert").isDisabled(), true);
    await select(bytes);
    await page.waitForFunction(() => !document.querySelector("#axureConvert").disabled);
    assert.match(await page.locator("#axureMetadata").textContent(), /RP 11\.0\.0\.4137.*3 个图层对象/);
    await page.locator("#axureConvert").click();
    await page.locator("#axureResult").waitFor({ state: "visible" });
    const event = page.waitForEvent("download"); await page.locator("#axureDownload").click();
    const download = await event;
    assert.equal(download.suggestedFilename(), "测试工程-RP9.rp");
    assert.equal(readRpContainer(await fs.readFile(await download.path())).major, 9);
    if (process.env.ORBIT_AXURE_RP_TEST) {
      const sample = await fs.readFile(process.env.ORBIT_AXURE_RP_TEST);
      const expected = convertAxureToRp9(inspectAxure(sample));
      await select(sample);
      await page.waitForFunction(() => !document.querySelector("#axureConvert").disabled);
      await page.locator("#axureConvert").click();
      await page.locator("#axureResult").waitFor({ state: "visible" });
      const completed = page.waitForEvent("download"); await page.locator("#axureDownload").click();
      assert.deepEqual(await fs.readFile(await (await completed).path()), Buffer.from(expected));
      console.log("PASS: the real Axure project downloads the same checked RP 9 bytes in the browser.");
    }
    assert.deepEqual(uploads, []);
    await page.locator("#axureBack").click();
    assert.equal(await page.evaluate(() => document.activeElement.id), "axureToolOpen");
    assert.equal(await page.locator("#axureDownload").getAttribute("href"), null);
    assert.equal(await page.locator("#axureFile").inputValue(), "");
    console.log("PASS: local Axure worker detects versions, blocks unsupported actions, preserves Unicode and binary resources, and downloads a structurally verified RP 9 copy.");
  } finally { page.off("request", track); }
};
