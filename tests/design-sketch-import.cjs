const assert = require("node:assert/strict");
const { zipSync, strToU8, unzipSync, strFromU8 } = require("fflate");

function fixture() {
  const color = { red: .8, green: .1, blue: .2, alpha: .7 };
  const frame = (x, y, width, height) => ({ x, y, width, height });
  const contour = (id, x, y, size, reverse = false) => ({ _class: "shapePath", do_objectID: id, name: id, booleanOperation: -1, frame: frame(x, y, size, size), isClosed: true, style: { fills: [], windingRule: 0 }, points: (reverse ? [[0, 0], [0, 1], [1, 1], [1, 0]] : [[0, 0], [1, 0], [1, 1], [0, 1]]).map(([x, y]) => ({ point: `{${x},${y}}` })) });
  const compound = { _class: "shapeGroup", do_objectID: "compound", name: "Nested holes", frame: frame(10, 20, 100, 100), windingRule: 0, style: { windingRule: 0, fills: [{ fillType: 0, isEnabled: true, color }], contextSettings: { opacity: .6 } }, layers: [contour("outer", 0, 0, 100), contour("hole", 20, 20, 60, true), contour("island", 40, 40, 20)] };
  const evenodd = { ...structuredClone(compound), do_objectID: "evenodd", name: "Even odd overlap", windingRule: 1, layers: [contour("left", 0, 0, 60), contour("right", 40, 0, 60)] };
  const same = { ...structuredClone(compound), do_objectID: "same", name: "Same winding", layers: [contour("same-outer", 0, 0, 100), contour("same-inner", 20, 20, 60)] };
  const slice = (name, formats) => ({ _class: "slice", do_objectID: name, name, frame: frame(5, 8, 30, 40), hasBackgroundColor: true, backgroundColor: color, exportOptions: { exportFormats: formats, includedLayerIds: [], shouldTrim: false, layerOptions: 2 } });
  const layers = [compound, evenodd, same, slice("Slice", [{ fileFormat: "png", scale: 2, name: "@2x", visibleScaleType: 0 }, { fileFormat: "jpg", absoluteSize: 240, name: "-wide", visibleScaleType: 1 }, { fileFormat: "svg", absoluteSize: 72, name: "-tall", visibleScaleType: 2 }])];
  return zipSync({ "document.json": strToU8(JSON.stringify({ pages: [{ _ref: "pages/page" }] })), "pages/page.json": strToU8(JSON.stringify({ _class: "page", do_objectID: "page", name: "Sketch native", layers })) });
}

module.exports = async function testSketchImport() {
  const { readDesign, inspectDesign, convertDesign } = await import("../src/design/convert.mjs");
  const { parseFigBuffer } = await import("@open-pencil/fig");
  const { nodePath, xdMatrix } = await import("../src/design/common.mjs");
  const { pathKit, shapePath } = await import("../src/design/pathops.mjs");
  const bytes = fixture(), input = await readDesign(bytes, "native.sketch");
  assert.equal(inspectDesign(input, "fig").some((i) => i.severity !== "info"), false);
  const originals = [...input.graph.nodes.values()].filter((n) => n.source.sketchLayerId && n.type !== "CANVAS");
  const before = structuredClone([...input.graph.nodes.values()]);
  const result = await convertDesign(input, "fig"), output = await readDesign(result.bytes, "native.fig");
  assert.deepEqual([...input.graph.nodes.values()], before, "export cannot mutate the original graph");
  const records = parseFigBuffer(result.bytes.buffer.slice(result.bytes.byteOffset, result.bytes.byteOffset + result.bytes.byteLength)).nodeChanges;
  const slices = records.filter((n) => n.type === "SLICE"); assert.equal(slices.length, 1);
  assert.equal(slices[0].fillPaints, undefined, "a slice must never paint a rectangle over the artwork");
  assert.deepEqual(slices[0].exportSettings.map((s) => [s.imageType, s.suffix, s.constraint.type, s.constraint.value]), [["PNG", "@2x", "CONTENT_SCALE", 2], ["JPEG", "-wide", "CONTENT_WIDTH", 240], ["SVG", "-tall", "CONTENT_HEIGHT", 72]]);
  const find = (name) => [...output.graph.nodes.values()].find((n) => n.name === name);
  assert.equal(find("Slice").source.nativeSlice.exportSettings.length, 3);
  assert.ok(Math.abs(find("Slice").source.nativeSlice.backgroundColor.a - .7) < 1e-6);
  const restoredIds = new Set([...output.graph.nodes.values()].flatMap((n) => n.pluginData.filter((p) => p.pluginId === "orbit-workbench" && p.key === "sketch-layer-id").map((p) => p.value)));
  for (const n of originals) assert.ok(restoredIds.has(n.source.sketchLayerId), `${n.name}: original layer ID preserved`);
  assert.equal(find("Nested holes").type, "BOOLEAN_OPERATION");
  assert.equal(find("Even odd overlap").booleanOperation, "EXCLUDE");
  assert.equal(find("Same winding").booleanOperation, "UNION");
  const strokeTarget = [...input.graph.nodes.values()].find((n) => n.name === "Nested holes");
  const strokePaint = { type: "SOLID", color: { r: 0, g: 0, b: 0, a: 1 }, opacity: 1, visible: true };
  strokeTarget.strokes = [{ ...strokePaint, weight: 6, align: "CENTER", visible: false }, { ...strokePaint, weight: 1, align: "INSIDE" }];
  const stroked = await convertDesign(input, "fig"), strokeRecords = parseFigBuffer(stroked.bytes.buffer.slice(stroked.bytes.byteOffset, stroked.bytes.byteOffset + stroked.bytes.byteLength)).nodeChanges;
  assert.equal(strokeRecords.find((n) => n.name === "Nested holes").strokeWeight, 1);
  assert.equal(strokeRecords.find((n) => n.name === "Nested holes").strokeAlign, "INSIDE");
  const strokeOutput = await readDesign(stroked.bytes, "stroked.fig");
  assert.deepEqual([...strokeOutput.graph.nodes.values()].find((n) => n.name === "Nested holes").strokes.map((s) => [s.visible, s.weight, s.align]), [[false, 6, "CENTER"], [true, 1, "INSIDE"]]);
  strokeTarget.strokes[0].visible = true;
  await assert.rejects(convertDesign(input, "fig"), (e) => e.issues.some((i) => i.code === "fig-multiple-strokes"));
  strokeTarget.strokes = [];
  const kit = await pathKit();
  function evaluate(node) {
    let path;
    if (node.type === "BOOLEAN_OPERATION") {
      const children = output.graph.getChildren(node.id).map(evaluate);
      path = children[0].copy();
      try { for (const child of children.slice(1)) assert.ok(path.op(child, { UNION: kit.PathOp.UNION, SUBTRACT: kit.PathOp.DIFFERENCE, INTERSECT: kit.PathOp.INTERSECT, EXCLUDE: kit.PathOp.XOR }[node.booleanOperation])); }
      finally { children.forEach((p) => p.delete()); }
    } else {
      path = kit.FromSVGString(shapePath(node));
      path.setFillType(node.fillGeometry[0]?.windingRule === "EVENODD" ? kit.FillType.EVENODD : kit.FillType.WINDING);
    }
    const m = xdMatrix(node); path.transform(m.a, m.c, m.tx, m.b, m.d, m.ty, 0, 0, 1); return path;
  }
  for (const name of ["Nested holes", "Even odd overlap", "Same winding"]) {
    const root = find(name), actual = evaluate(root), expected = kit.FromSVGString(nodePath(root)), m = xdMatrix(root);
    expected.setFillType(kit.FillType.EVENODD); expected.transform(m.a, m.c, m.tx, m.b, m.d, m.ty, 0, 0, 1);
    try { assert.ok(actual.op(expected, kit.PathOp.XOR)); assert.equal(actual.toCmds().length, 0, `${name}: original editable operands produce the exact cached geometry, including holes`); }
    finally { actual.delete(); expected.delete(); }
  }
  const back = await convertDesign(output, "sketch"), backArchive = unzipSync(back.bytes);
  const backPage = JSON.parse(strFromU8(backArchive[Object.keys(backArchive).find((p) => p.startsWith("pages/"))]));
  assert.equal(backPage.layers.find((n) => n.name === "Slice")._class, "slice");
  assert.equal(backPage.layers.find((n) => n.name === "Slice").exportOptions.exportFormats[1].absoluteSize, 240);
  const altered = unzipSync(bytes), page = JSON.parse(strFromU8(altered["pages/page.json"]));
  page.layers[3].exportOptions.exportFormats[0].namingScheme = 1;
  altered["pages/page.json"] = strToU8(JSON.stringify(page));
  await assert.rejects(convertDesign(await readDesign(zipSync(altered), "prefix.sketch"), "fig"), (e) => e.issues.some((i) => i.code === "sketch-slice-format"));
  await assert.rejects(convertDesign(input, "xd"), (e) => e.issues.some((i) => i.code === "slice"));
  const hiddenArchive = unzipSync(bytes), hiddenPage = JSON.parse(strFromU8(hiddenArchive["pages/page.json"]));
  hiddenPage.layers[0].layers[1].isVisible = false;
  hiddenArchive["pages/page.json"] = strToU8(JSON.stringify(hiddenPage));
  const hiddenInput = await readDesign(zipSync(hiddenArchive), "hidden-contour.sketch");
  const hiddenOutput = await readDesign((await convertDesign(hiddenInput, "fig")).bytes, "hidden-contour.fig");
  assert.equal([...hiddenOutput.graph.nodes.values()].find((n) => n.name === "hole").visible, false);
  assert.equal([...hiddenOutput.graph.nodes.values()].filter((n) => n.pluginData.some((p) => p.key === "sketch-layer-id")).length, originals.length);
  console.log("PASS: native FIG slices retain export formats, scale/width/height, suffixes and background metadata; nonzero holes/islands and even-odd compound paths retain editable operands and exact Boolean geometry, with all source IDs preserved.");
  return bytes;
};
module.exports.fixture = fixture;
