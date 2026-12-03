import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { decorationCellSize, studioDecorationAssets } from "../src/avatar-decorations.js";
import { createStudioLayer, createStudioRenderer, hasStudioMotion, studioLayerAnimated, validStudioLayers } from "../src/avatar-studio-art.js";

const size = 100, canvas = createCanvas(size, size), ctx = canvas.getContext("2d");
const images = new Map(), render = createStudioRenderer(createCanvas);
const snapshot = () => ctx.getImageData(0, 0, size, size).data;

assert.equal(new Set(studioDecorationAssets.map(({ decoration }) => decoration.kind)).size, 3);
assert.equal(studioDecorationAssets.length, 9);
for (const { id, decoration } of studioDecorationAssets) {
  if (!images.has(decoration.sheet)) {
    const image = await loadImage(fileURLToPath(new URL(`../assets/avatar-library/${decoration.sheet}.webp`, import.meta.url)));
    const side = decorationCellSize * (decoration.frames === 1 ? 1 : 2);
    assert.equal(image.width, side);
    assert.equal(image.height, side);
    images.set(decoration.sheet, image);
  }
  const layer = createStudioLayer("layer-1", id, { x: 50, y: 50 });
  Object.assign(layer, { scale: 100 });
  const stack = [layer];
  assert.equal(validStudioLayers(stack), true);
  assert.equal(hasStudioMotion(stack), true);
  assert.equal(studioLayerAnimated(stack, layer), true);
  const pieces = render.draw(ctx, size, stack, images, 0);
  const image = snapshot();
  let visible = 0, soft = 0, first = null;
  for (let i = 0; i < size * size; i++) {
    const alpha = image[i * 4 + 3];
    if (alpha > 130) { visible++; first ??= i; }
    if (alpha > 5 && alpha < 130) soft++;
  }
  assert.ok(visible > 65 && visible < size * size * .58, `${id}: use a visible, localized shape`);
  assert.ok(soft > 40, `${id}: preserve soft semi-transparent edges`);
  for (let p = 0; p < size; p++) {
    for (const point of [p, size * p, size * p + size - 1, size * (size - 1) + p]) {
      assert.equal(image[point * 4 + 3], 0, `${id}: no rectangular fringe`);
    }
  }
  assert.equal(render.hit(pieces, first % size, Math.floor(first / size))?.id, layer.id);
  assert.equal(render.hit(pieces, 1, 1), null);

  render.draw(ctx, size, stack, images, .375);
  assert.notDeepEqual(snapshot(), image, `${id}: nontrivial frame motion`);
  if (decoration.color === decoration.nativeColor) {
    // A typical 160 px export places a decoration in about 42 pixels.
    layer.scale = 42;
    const duration = 4;
    for (const fps of [15, 30]) {
      for (let second = 0; second < duration; second++) {
        const samples = new Set();
        for (let i = 0; i < fps; i++) {
          render.draw(ctx, size, stack, images, (second + i / fps) / duration, { duration });
          samples.add(Buffer.from(snapshot()).toString("base64"));
        }
        assert.equal(samples.size, fps, `${id}: real motion in each of ${fps} frames per second`);
      }
    }
    layer.scale = 100;
  }
  layer.decoration.cycles = 3;
  render.draw(ctx, size, stack, images, 1);
  assert.deepEqual(snapshot(), image, `${id}: seam loops back exactly`);
  layer.decoration.playing = false;
  assert.equal(hasStudioMotion(stack), false);
  assert.equal(studioLayerAnimated(stack, layer), false);
  render.draw(ctx, size, stack, images, .56);
  assert.deepEqual(snapshot(), image, `${id}: stable still mode`);
  layer.decoration.color = "#26ff42";
  render.draw(ctx, size, stack, images, .56);
  const recolored = snapshot();
  assert.notDeepEqual(recolored, image, `${id}: authored coloring reaches the artwork`);
  assert.ok(recolored.some((value, i) => i % 4 === 1 && recolored[i + 2] > 130 && value > recolored[i - 1] + 60), `${id}: recoloring tints more than the glow`);

  layer.decoration.strength = 0;
  layer.decoration.playing = true;
  assert.equal(hasStudioMotion(stack), false);
  layer.decoration.color = "invalid";
  assert.equal(validStudioLayers(stack), false);
}
assert.equal(images.size, 3, "color variants share one atlas per family");
console.log("PASS: nine transparent decorations, real 15/30 FPS motion at small export size over 4 seconds, canvas hit testing, custom color, exact loops and still mode.");
