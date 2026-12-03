import assert from "node:assert/strict";
import { createCanvas } from "@napi-rs/canvas";
import { studioDecorationAssets } from "../src/avatar-decorations.js";
import { createStudioLayer, createStudioRenderer, hasStudioMotion, studioLayerAnimated, validStudioLayers } from "../src/avatar-studio-art.js";

const size = 100, canvas = createCanvas(size, size), ctx = canvas.getContext("2d");
const images = new Map(), render = createStudioRenderer(createCanvas);
const snapshot = () => ctx.getImageData(0, 0, size, size).data;

assert.equal(new Set(studioDecorationAssets.map(({ decoration }) => decoration.kind)).size, 3);
assert.equal(studioDecorationAssets.length, 9);
for (const { id } of studioDecorationAssets) {
  const layer = createStudioLayer("layer-1", id, { x: 50, y: 50 });
  Object.assign(layer, { scale: 100 });
  const stack = [layer];
  assert.equal(validStudioLayers(stack), true);
  assert.equal(hasStudioMotion(stack), true);
  assert.equal(studioLayerAnimated(stack, layer), true);
  const pieces = render.draw(ctx, size, stack, images, 0);
  const image = snapshot();
  let visible = 0, first = null;
  for (let i = 0; i < size * size; i++) if (image[i * 4 + 3] > 130) { visible++; first ??= i; }
  assert.ok(visible > 65 && visible < size * size * .58, `${id}: use a visible, localized shape`);
  for (const point of [0, size - 1, size * (size - 1), size * size - 1]) assert.equal(image[point * 4 + 3], 0, `${id}: transparent corners`);
  assert.equal(render.hit(pieces, first % size, Math.floor(first / size))?.id, layer.id);
  assert.equal(render.hit(pieces, 1, 1), null);

  render.draw(ctx, size, stack, images, .375);
  assert.notDeepEqual(snapshot(), image, `${id}: nontrivial frame motion`);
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
  assert.notDeepEqual(snapshot(), image, `${id}: authored coloring reaches the artwork`);

  layer.decoration.strength = 0;
  layer.decoration.playing = true;
  assert.equal(hasStudioMotion(stack), false);
  layer.decoration.color = "invalid";
  assert.equal(validStudioLayers(stack), false);
}
console.log("PASS: nine transparent decorations, canvas hit testing, color customization, deterministic animation loops, and still mode.");
