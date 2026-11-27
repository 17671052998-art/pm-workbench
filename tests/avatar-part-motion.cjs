const assert = require("node:assert/strict");
const { createCanvas } = require("@napi-rs/canvas");

module.exports = async function checkPartMotions() {
  const { buildMaterialLayers, drawMaterial, hasMaterialMotion, motionGroups } = await import("../src/avatar-material-art.js");
  const width = 128, height = 116, map = new Uint8Array(width * height);
  const data = new Uint8ClampedArray(width * height * 4);
  const paintRect = (idx, x, y, w, h, rgba) => {
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) {
      const p = v * width + u;
      map[p] = idx;
      data.set(rgba, p * 4);
    }
  };
  paintRect(0, 18, 74, 92, 16, [198, 120, 66, 255]);
  paintRect(1, 38, 25, 51, 49, [95, 184, 243, 255]);
  paintRect(1, 37, 26, 1, 45, [95, 184, 243, 115]);
  const parts = [{ id: 0, motion: "still", strength: 100 }, { id: 1, motion: "still", strength: 100 }];
  const scene = buildMaterialLayers({ width, height, data }, map, parts, createCanvas);
  assert.ok(scene.layers[1].pins.length >= 51);
  const view = createCanvas(240, 240).getContext("2d");
  const surface = scene.surface.getContext("2d");
  const pixels = () => Buffer.from(surface.getImageData(0, 0, scene.surface.width, scene.surface.height).data);
  const join = () => Buffer.from(surface.getImageData(39 + scene.pad, 73 + scene.pad, 49, 2).data);
  drawMaterial(view, 240, scene, parts);
  const original = pixels(), originalJoin = join();
  for (const [mode] of motionGroups[0].options) {
    parts[1].motion = mode;
    assert.equal(hasMaterialMotion(scene, parts), true);
    const results = [];
    for (const phase of [0, .09, .27, .49, .78]) {
      drawMaterial(view, 240, scene, parts, phase);
      assert.deepEqual(join(), originalJoin, "Changed pixels at the join: " + mode);
      results.push(pixels());
    }
    assert.ok(results.some((step) => !step.equals(original)), "No displacement: " + mode);
    assert.ok(results.some((step) => !step.equals(results[0])), "No animation: " + mode);
    drawMaterial(view, 240, scene, parts, 1);
    assert.deepEqual(pixels(), results[0], "Loop seam: " + mode);
  }
  drawMaterial(view, 240, scene, parts, .34, null, false);
  assert.deepEqual(pixels(), original, "Static part export must not bake deformation");
  parts[1].strength = 0;
  assert.equal(hasMaterialMotion(scene, parts), false);
  drawMaterial(view, 240, scene, parts, .34);
  assert.deepEqual(pixels(), original);
  console.log("PASS: seven looping movement presets displace visible pixels and preserve the pinned seam exactly.");
};
