const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const { zipSync, strToU8, unzipSync, strFromU8 } = require("fflate");

function fixture() {
  const rgb = (r, g, b) => ({ mode: "RGB", value: { r, g, b }, alpha: 1 });
  const rectangle = (id, name, x, y, width, height, c) => ({ id, name, type: "shape", shape: { type: "rect", x: 0, y: 0, width, height }, transform: { a: 1, b: 0, c: 0, d: 1, tx: x, ty: y }, style: { fill: { type: "solid", color: c } } });
  const label = { id: "label", type: "text", name: "Percentage", transform: { tx: 0, ty: 14 }, style: { font: { family: "Arial", style: "Regular", size: 10 }, fill: { type: "solid", color: rgb(30, 30, 30) } }, text: { rawText: "100%", frame: { width: 36, height: 14 }, paragraphs: [{ lines: [[{ from: 0, to: 4, x: 0, y: 8 }]] }] } };
  const cap = { id: "cap-master", type: "group", name: "Cap", group: { children: [rectangle("cap-shape", "Cap shape", 0, 0, 2, 5, rgb(20, 20, 20))] } };
  const battery = { id: "battery-master", type: "group", name: "Battery", group: { children: [rectangle("border", "Border", 0, 0, 30, 12, rgb(180, 180, 180)), rectangle("charge", "Charge", 2, 2, 26, 8, rgb(30, 200, 90)), { id: "nested-cap", type: "syncRef", ref: "cap-master", name: "Cap", transform: { tx: 31, ty: 3 } }, label] } };
  const refs = Array.from({ length: 20 }, (_, i) => ({ id: `instance-${i}`, type: "syncRef", ref: "battery-master", name: `Battery ${i}`, transform: { a: 1, b: 0, c: 0, d: 1, tx: 20 + i % 5 * 70, ty: 30 + Math.floor(i / 5) * 65 }, ...(i === 0 ? { style: { opacity: .6 }, overrides: [{ target: "label", text: { rawText: "82%" } }, { target: "charge", shape: { width: 20 }, style: { fill: { color: rgb(240, 120, 20) } } }] } : {}) }));
  const json = (data) => strToU8(JSON.stringify(data));
  return zipSync({ manifest: json({ type: "application/vnd.adobe.sparkler.project+dcxucf", name: "XD Components" }), "resources/graphics/graphicContent.agc": json({ artboards: { board: { x: 0, y: 0, width: 420, height: 340, name: "Status bars" } }, resources: { symbols: [battery, cap] } }), "artwork/artboard-board/graphics/graphicContent.agc": json({ children: [{ id: "board", type: "artboard", artboard: { ref: "board", children: refs } }] }) });
}

module.exports = async function testXDImport() {
  const { readDesign, inspectDesign, convertDesign } = await import("../src/design/convert.mjs");
  const { parseFigBuffer } = await import("@open-pencil/fig");
  const { stats } = await import("../src/design/common.mjs");
  const bytes = fixture(), input = await readDesign(bytes, "xd-components.xd");
  assert.ok(input.issues.some((issue) => issue.code === "xd-component-native" && issue.severity === "info"));
  assert.equal(inspectDesign(input, "fig").some((issue) => issue.severity !== "info"), false);
  const nodes = [...input.graph.nodes.values()], first = nodes.find((node) => node.name === "Battery 0");
  assert.equal(first.type, "INSTANCE"); assert.equal(input.graph.getNode(first.componentId).type, "COMPONENT");
  assert.equal(input.graph.getChildren(first.id).find((n) => n.name === "Percentage").text, "82%");
  assert.equal(input.graph.getChildren(first.id).find((n) => n.name === "Charge").width, 20);
  const before = structuredClone([...input.graph.nodes.values()]);
  const result = await convertDesign(input, "fig");
  assert.deepEqual([...input.graph.nodes.values()], before, "conversion must not mutate component definitions or overrides");
  const output = await readDesign(result.bytes, "xd-components.fig");
  const restored = [...output.graph.nodes.values()].find((n) => n.name === "Battery 0");
  assert.equal(restored.type, "INSTANCE"); assert.equal(output.graph.getNode(restored.componentId).type, "COMPONENT");
  assert.deepEqual([restored.x, restored.y], [first.x, first.y]); assert.ok(Math.abs(restored.opacity - first.opacity) < 1e-6);
  const children = output.graph.getChildren(restored.id), charge = children.find((n) => n.name === "Charge");
  assert.equal(children.find((n) => n.name === "Percentage").text, "82%");
  assert.equal(charge.width, 20); for (const [key, value] of Object.entries({ r: 240 / 255, g: 120 / 255, b: 20 / 255, a: 1 })) assert.ok(Math.abs(charge.fills[0].color[key] - value) < 1e-6);
  const nested = children.find((n) => n.name === "Cap"); assert.equal(nested.type, "INSTANCE"); assert.equal(output.graph.getChildren(nested.id)[0].name, "Cap shape");
  assert.equal(stats(output.graph).layers, stats(input.graph).layers, "all resolved instance children must survive native FIG materialization");
  const records = parseFigBuffer(result.bytes.buffer.slice(result.bytes.byteOffset, result.bytes.byteOffset + result.bytes.byteLength)).nodeChanges;
  assert.ok(records.filter((r) => r.type === "SYMBOL").length >= 2);
  assert.ok(records.filter((r) => r.type === "INSTANCE" && r.symbolData?.symbolID).length >= 20);
  assert.ok(records.some((r) => r.symbolData?.symbolOverrides?.some((o) => o.textData?.characters === "82%")));
  const sharedArchive = unzipSync(bytes), sharedPath = "resources/graphics/graphicContent.agc";
  const sharedResources = JSON.parse(strFromU8(sharedArchive[sharedPath]));
  const sharedSources = [
    { id: "shared-rect", syncSourceGuid: "rect-guid", type: "shape", name: "Shared rectangle", shape: { type: "rect", width: 20, height: 10 }, style: { opacity: .4 } },
    { id: "shared-path", syncSourceGuid: "path-guid", type: "shape", name: "Shared path", shape: { type: "path", path: "M0 0 L12 0 L8 10 Z" } },
    { id: "shared-text", syncSourceGuid: "text-guid", type: "text", name: "Shared text", text: { rawText: "12:34", frame: { width: 40, height: 12 } }, style: { font: { family: "Arial", size: 10 } } },
  ];
  const compound = (operation) => ({ id: `boolean-${operation}`, type: "shape", name: `Boolean ${operation}`, shape: { type: "compound", operation, path: "M0 0 L20 0 L20 20 L0 20 Z", children: [{ type: "shape", name: "Operand", shape: { type: "rect", width: 20, height: 20 } }] } });
  const clip = { id: "clip-group", type: "group", name: "Clip group", meta: { ux: { clipPathResources: { children: [{ type: "shape", name: "Vector clip", shape: { type: "path", path: "M0 0 L20 0 L10 20 Z" } }] } } }, group: { children: [{ type: "shape", name: "Clipped content", shape: { type: "rect", width: 20, height: 20 } }] } };
  sharedResources.resources.symbols = sharedSources;
  sharedArchive[sharedPath] = strToU8(JSON.stringify(sharedResources));
  const sharedBoardPath = "artwork/artboard-board/graphics/graphicContent.agc";
  const sharedBoard = JSON.parse(strFromU8(sharedArchive[sharedBoardPath]));
  sharedBoard.children[0].artboard.children = [...sharedSources.map((n) => ({ type: "syncRef", syncSourceGuid: n.syncSourceGuid })), ...["add", "subtract", "intersect", "exclude"].map(compound), clip];
  sharedArchive[sharedBoardPath] = strToU8(JSON.stringify(sharedBoard));
  const shared = await readDesign(zipSync(sharedArchive), "shared-nodes.xd");
  assert.equal(shared.issues.find((i) => i.code === "xd-shared-node").count, 3);
  assert.equal(inspectDesign(shared, "fig").some((i) => i.severity !== "info"), false);
  assert.equal([...shared.graph.nodes.values()].some((n) => ["COMPONENT", "INSTANCE"].includes(n.type)), false, "shared leaf nodes are not component instances");
  const sharedResult = await convertDesign(shared, "fig"), sharedOutput = await readDesign(sharedResult.bytes, "shared-nodes.fig");
  const find = (name) => [...sharedOutput.graph.nodes.values()].find((n) => n.name === name);
  assert.equal(stats(shared.graph).layers, stats(sharedOutput.graph).layers);
  assert.equal(find("Shared rectangle").type, "RECTANGLE"); assert.ok(Math.abs(find("Shared rectangle").opacity - .4) < 1e-6);
  assert.equal(find("Shared path").type, "VECTOR"); assert.equal(find("Shared text").text, "12:34");
  for (const [operation, expected] of Object.entries({ add: "UNION", subtract: "SUBTRACT", intersect: "INTERSECT", exclude: "EXCLUDE" })) assert.equal(find(`Boolean ${operation}`).booleanOperation, expected);
  assert.equal(find("Vector clip").isMask, true); assert.equal(find("Vector clip").maskType, "VECTOR");
  const sharedRecords = parseFigBuffer(sharedResult.bytes.buffer.slice(sharedResult.bytes.byteOffset, sharedResult.bytes.byteOffset + sharedResult.bytes.byteLength)).nodeChanges;
  assert.equal(sharedRecords.find((n) => n.name === "Vector clip").maskType, "OUTLINE");
  sharedBoard.children[0].artboard.children = [compound("unsupported-operation")];
  sharedArchive[sharedBoardPath] = strToU8(JSON.stringify(sharedBoard));
  await assert.rejects(convertDesign(await readDesign(zipSync(sharedArchive), "unsupported-boolean.xd"), "fig"), (error) => error.issues?.some((i) => i.code === "xd-boolean"));
  sharedBoard.children[0].artboard.children = [{ type: "syncRef", ref: "rect-guid" }];
  sharedArchive[sharedBoardPath] = strToU8(JSON.stringify(sharedBoard));
  await assert.rejects(convertDesign(await readDesign(zipSync(sharedArchive), "leaf-component.xd"), "fig"), (error) => error.issues?.some((i) => i.code === "xd-component-root"));
  const archive = unzipSync(bytes), boardPath = "artwork/artboard-board/graphics/graphicContent.agc", data = JSON.parse(strFromU8(archive[boardPath]));
  data.children[0].artboard.children[0].state = { id: "hover", name: "Hover" }; archive[boardPath] = strToU8(JSON.stringify(data));
  const unsupported = await readDesign(zipSync(archive), "unsupported-state.xd");
  await assert.rejects(convertDesign(unsupported, "fig"), (error) => error.code === "PRESERVATION_REQUIRED" && error.issues.some((i) => i.code === "xd-component-state"));
  data.children[0].artboard.children[0].state = undefined;
  data.children[0].artboard.children[0].overrides = [{ target: "missing", text: { rawText: "lost" } }]; archive[boardPath] = strToU8(JSON.stringify(data));
  await assert.rejects(convertDesign(await readDesign(zipSync(archive), "missing-override.xd"), "fig"), (error) => error.issues?.some((i) => i.code === "xd-component-override"));
  await fs.writeFile("/tmp/pm-workbench-xd-native-components.xd", bytes);
  await fs.writeFile("/tmp/pm-workbench-xd-native-components.fig", result.bytes);
  console.log("PASS: 20 XD component instances become native FIG masters/instances with nested components, text/fill/size/opacity overrides and no missing layers; unsupported states and missing overrides remain explicit.");
  return bytes;
};
module.exports.fixture = fixture;
