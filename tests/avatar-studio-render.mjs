import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { makeFeatherFlex } from "../src/avatar-feather-flex.js";
import { drawContourMotion, drawSurfaceSweep } from "../src/avatar-contour-motion.js";
import { createStudioLayer, createStudioLayers, createStudioRenderer, hasStudioMotion, studioAssets, studioLayerAnimated, validStudioLayers } from "../src/avatar-studio-art.js";

for (const id of ["ruby-wing", "aurora-wing"]) {
  const image = await loadImage(fileURLToPath(new URL(`../assets/avatar-library/${id}.webp`, import.meta.url)));
  const root = studioAssets[id].featherRoot;
  const feather = makeFeatherFlex(image, root, createCanvas);
  const { width, height } = feather.surface;
  const [px, py] = feather.padding;
  const w = width / (1 + 2 * px), h = height / (1 + 2 * py);
  const rx = Math.round((root[0] + px) * w), ry = Math.round((root[1] + py) * h);
  const ctx = feather.surface.getContext("2d");
  feather.paint(.08, 1);
  const fixed = ctx.getImageData(rx - 5, ry - 5, 10, 10).data;
  const first = ctx.getImageData(0, 0, width, height).data;
  assert.ok(fixed.some((value, i) => i % 4 === 3 && value > 200));
  feather.paint(.58, 1);
  const second = ctx.getImageData(0, 0, width, height).data;
  assert.deepEqual(ctx.getImageData(rx - 5, ry - 5, 10, 10).data, fixed);
  let tips = 0;
  for (let y = 0; y < height / 2; y++) for (let x = 0; x < width / 2; x++) {
    const i = (y * width + x) * 4 + 3;
    if (Math.abs(first[i] - second[i]) > 50) tips++;
  }
  assert.ok(tips > 120, `${id} tips should visibly deform: ${tips}`);
}

const bezel = createCanvas(100, 100), ring = bezel.getContext("2d");
ring.fillStyle = "#ff0000";
ring.beginPath();
ring.arc(50, 50, 47, 0, 2 * Math.PI);
ring.moveTo(84, 50);
ring.arc(50, 50, 34, 0, 2 * Math.PI, true);
ring.fill();
const side = createCanvas(100, 100), sideCtx = side.getContext("2d");
sideCtx.fillStyle = "#00ff00";
sideCtx.beginPath();
sideCtx.arc(50, 50, 48, 0, 2 * Math.PI);
sideCtx.fill();
const [main] = createStudioLayers();
main.effect.type = "none";
const rear = createStudioLayer("left", "ruby-wing", { x: 50, y: 51 });
rear.scale = 110;
const layers = [rear, main];
const art = new Map([["sapphire-ring", bezel], ["ruby-wing", side]]);
const scene = createCanvas(200, 200).getContext("2d");
const renderer = createStudioRenderer(createCanvas);
const pixel = (x, y) => [...scene.getImageData(x, y, 1, 1).data];
assert.ok(validStudioLayers(layers));
assert.equal(hasStudioMotion(layers), false);
let pieces = renderer.draw(scene, 200, layers, art);
assert.deepEqual(pixel(163, 102), [255, 0, 0, 255], "side ornament sits under the main ring");
assert.equal(pixel(100, 102)[3], 0, "side ornament stays out of the avatar opening");
assert.deepEqual(pixel(7, 102), [0, 255, 0, 255], "side ornament outside the main ring is visible");
assert.equal(renderer.hit(pieces, 163, 102).id, "ring");
assert.equal(renderer.hit(pieces, 100, 102), null);
pieces = renderer.draw(scene, 200, [main, rear], art);
assert.equal(renderer.hit(pieces, 163, 102).id, "left");
assert.deepEqual(pixel(163, 102), [0, 255, 0, 255], "explicit z-order controls composition");
renderer.draw(scene, 200, layers, art, 0, { only: "left", animate: false, protectOpening: false });
assert.deepEqual(pixel(100, 102), [0, 255, 0, 255], "isolated PNG keeps the uncut side source");

main.motion.type = "float";
assert.equal(studioLayerAnimated(layers, rear), true, "a rear layer follows the moving opening mask");
main.motion.type = "still";
rear.effect.type = "shimmer";
assert.equal(hasStudioMotion(layers), true, "light alone is animated");
rear.hidden = true;
assert.equal(hasStudioMotion(layers), false);
assert.equal(validStudioLayers([main, { ...main }]), false, "ids must be unique");
console.log("PASS: each feather keeps its attachment pixels fixed, tips flex, rear art is occluded by the ring and kept outside the opening, and motion and light count independently.");

function sweepPeaks(frames, name) {
  return frames.map((values) => {
    const max = Math.max(...values), peak = values.indexOf(max);
    assert.ok(max > 105 && peak > 0 && peak < values.length - 1, `${name}: ${max} at ${peak}`);
    assert.ok(values.every((alpha, index) => index === 0 || (index <= peak ? alpha >= values[index - 1] - 3 : alpha <= values[index - 1] + 3)), `${name}: expected one smooth pass, got ${values}`);
    return peak;
  });
}
const palette = ["255,251,228", "255,186,62"];
const surfaceSweep = [[], [], []];
const ringSweep = [[], [], []];
for (let i = 0; i <= 80; i++) {
  const time = { turn: i / 80, intensity: .9 };
  scene.clearRect(0, 0, 200, 200);
  drawSurfaceSweep(scene, 200, 200, time, palette);
  [40, 100, 160].forEach((x, j) => surfaceSweep[j].push(pixel(x, 100)[3]));
  scene.clearRect(0, 0, 200, 200);
  scene.save();
  scene.translate(100, 100);
  drawContourMotion(scene, 200, 200, "duet", time, "sapphire-ring");
  scene.restore();
  [.48, Math.PI / 2, 2.68].forEach((angle, j) => ringSweep[j].push(pixel(Math.floor(100 + 77.8 * Math.sin(angle)), Math.floor(100 - 77.8 * Math.cos(angle)))[3]));
  assert.equal(pixel(100, 100)[3], 0, "along-rim sweep never lights the opening");
}
for (const [frames, name] of [[surfaceSweep, "diagonal sweep"], [ringSweep, "bezel sweep"]]) {
  const [leading, middle, trailing] = sweepPeaks(frames, name);
  assert.ok(leading < middle && middle < trailing, `${name}: the bright band must advance in order`);
}
console.log("PASS: surface and bezel sweeps pass three points in order with one continuous rise and fall at each point, preserving the center opening.");
