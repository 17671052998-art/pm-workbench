const assert = require("node:assert/strict");
const fs = require("node:fs/promises");

module.exports = async function verifyWebPDownload(page, size, frames) {
  const pending = page.waitForEvent("download");
  await page.locator("#avatarWebp").click();
  const download = await pending;
  assert.ok(download.suggestedFilename().endsWith("-" + size + ".webp"));
  const data = await fs.readFile(await download.path());
  assert.equal(data.toString("ascii", 0, 4), "RIFF");
  assert.equal(data.toString("ascii", 8, 12), "WEBP");
  assert.equal(data.readUInt32LE(4) + 8, data.length);
  const parsed = await page.evaluate(async (base64) => {
    const bytes = Uint8Array.from(atob(base64), (byte) => byte.charCodeAt(0));
    const decoder = new ImageDecoder({ data: bytes, type: "image/webp" });
    try {
      await decoder.tracks.ready;
      const track = decoder.tracks.selectedTrack;
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      const images = [];
      for (const i of [0, Math.floor(track.frameCount / 2)]) {
        const { image } = await decoder.decode({ frameIndex: i });
        try {
          canvas.width = image.displayWidth;
          canvas.height = image.displayHeight;
          ctx.drawImage(image, 0, 0);
          const rgba = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
          let partialAlpha = 0, opaque = 0;
          for (let p = 3; p < rgba.length; p += 4) {
            partialAlpha += rgba[p] > 0 && rgba[p] < 255;
            opaque += rgba[p] === 255;
          }
          images.push({
            dimensions: [canvas.width, canvas.height],
            centerAlpha: rgba[(Math.floor(canvas.height / 2) * canvas.width + Math.floor(canvas.width / 2)) * 4 + 3],
            cornerAlpha: rgba[3], partialAlpha, opaque, duration: image.duration, pixels: canvas.toDataURL(),
          });
        } finally {
          image.close();
        }
      }
      return { frames: track.frameCount, loops: track.repetitionCount === Infinity, images };
    } finally {
      decoder.close();
    }
  }, data.toString("base64"));
  assert.equal(parsed.frames, frames);
  for (const frame of parsed.images) {
    assert.deepEqual(frame.dimensions, [size, size]);
    assert.equal(frame.centerAlpha, 0);
    assert.equal(frame.cornerAlpha, 0);
    assert.ok(frame.partialAlpha > 100 && frame.opaque > 100);
    if (frames > 1) assert.equal(frame.duration, 50000);
  }
  if (frames > 1) {
    assert.equal(parsed.loops, true);
    assert.notEqual(parsed.images[0].pixels, parsed.images[1].pixels);
  }
  return download;
};
