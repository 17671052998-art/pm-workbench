import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { makeFeatherFlex } from "../src/avatar-feather-flex.js";
import { createStudioRenderer, createStudioSlots, hasStudioMotion, studioAssets, validStudioSlots } from "../src/avatar-studio-art.js";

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
const slots = createStudioSlots();
slots[0].effect.type = "none";
Object.assign(slots[1], { asset: "ruby-wing", x: 50, y: 51, scale: 110 });
const art = new Map([["sapphire-ring", bezel], ["ruby-wing", side]]);
const scene = createCanvas(200, 200).getContext("2d");
const draw = createStudioRenderer(createCanvas);
const pixel = (x, y) => [...scene.getImageData(x, y, 1, 1).data];
assert.ok(validStudioSlots(slots));
assert.equal(hasStudioMotion(slots), false);
draw(scene, 200, slots, art);
assert.deepEqual(pixel(163, 102), [255, 0, 0, 255], "side ornament sits under the main ring");
assert.equal(pixel(100, 102)[3], 0, "side ornament stays out of the avatar opening");
assert.deepEqual(pixel(7, 102), [0, 255, 0, 255], "side ornament outside the main ring is visible");
draw(scene, 200, slots, art, 0, "left");
assert.deepEqual(pixel(100, 102), [0, 255, 0, 255], "isolated PNG keeps the uncut side source");

slots[1].asset = "sapphire-side";
slots[1].motion.type = "flutter";
assert.equal(hasStudioMotion(slots), false, "the shell does not pretend to flap");
slots[1].effect.type = "shimmer";
assert.equal(hasStudioMotion(slots), true, "light alone is animated");
console.log("PASS: each feather keeps its attachment pixels fixed, tips flex, rear art is occluded by the ring and kept outside the opening, and motion and light count independently.");
