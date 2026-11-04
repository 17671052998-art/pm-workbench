import { deflateSync } from "fflate";
import { materializeFigArchive, parseFigBuffer, writeFigArchive } from "@open-pencil/fig";
import { sceneNodeToKiwi, makeDocumentNodeChange, makeCanvasNodeChange, nameImagesForFigma, figImageEntries } from "@open-pencil/fig/node-change";
import { initCodec, encodeMessage, getSchemaBytes } from "@open-pencil/kiwi/fig/codec";
import { EMPTY_PNG, MAX_NODES, unpack, xdMatrix, reportMissingLayers } from "./common.mjs";
import { coveredInstanceNodes } from "./xd-components.mjs";
import { readNativeSlice, writeNativeSlice } from "./sketch-slice.mjs";

export async function readFigma(bytes, report) {
  if (bytes[0] === 0x50 && bytes[1] === 0x4b) unpack(bytes);
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  const parsed = parseFigBuffer(buffer);
  if (parsed.nodeChanges.length > MAX_NODES) throw new Error("图层超过 50,000 个，请拆分 Figma 文件。");
  const { graph } = materializeFigArchive(buffer, {
    pageIds: new Set(parsed.nodeChanges.filter((node) => node.type === "CANVAS" && node.guid).map((node) => `${node.guid.sessionID}:${node.guid.localID}`)),
    onUnsupportedResource: () => report.add("fig-resource", "部分 Figma 专属资源没有对应的目标格式。"),
    onUnsupportedVariableExpression: () => report.add("variable", "变量表达式按当前外观转换。"),
    onUnresolvedBinding: () => report.add("binding", "未能解析的变量绑定按保存值转换。"),
  });
  for (const node of graph.nodes.values()) {
    if (node.maskType === "OUTLINE") node.maskType = "VECTOR";
    for (const effect of node.effects) if (effect.type === "FOREGROUND_BLUR") effect.type = "LAYER_BLUR";
  }
  const nodesBySourceId = new Map([...graph.nodes.values()].map((node) => [node.source.id, node]));
  for (const change of parsed.nodeChanges) {
    const node = change.guid && nodesBySourceId.get(`${change.guid.sessionID}:${change.guid.localID}`);
    readNativeSlice(change, node);
    if (node?.type === "TEXT" && change.fontName?.postscript) node.fontPostscript = change.fontName.postscript;
    const inactive = node?.pluginData.find((entry) => entry.pluginId === "orbit-workbench" && entry.key === "inactive-strokes");
    if (inactive) {
      try {
        const settings = JSON.parse(inactive.value);
        if (Array.isArray(settings)) for (const setting of settings) {
          const stroke = node.strokes[setting.index];
          if (stroke && !stroke.visible && Number.isFinite(setting.weight) && ["CENTER", "INSIDE", "OUTSIDE"].includes(setting.align)) Object.assign(stroke, { weight: setting.weight, align: setting.align });
        }
      } catch { /* Ignore malformed auxiliary data, retaining native stroke values. */ }
    }
    if (change.prototypeInteractions?.length || change.reactions?.length) report.add("prototype", "原型交互暂不参与格式转换。", change.name);
  }
  return { graph, thumbnail: parsed.thumbnailPNG || EMPTY_PNG };
}

export async function writeFigma(graph, name, thumbnail = EMPTY_PNG, report) {
  await initCodec();
  const ids = new Map([[graph.rootId, { sessionID: 0, localID: 0 }]]);
  let index = 1;
  for (const node of graph.nodes.values()) if (node.id !== graph.rootId) ids.set(node.id, { sessionID: 1, localID: index++ });
  const doc = ids.get(graph.rootId);
  const changes = [makeDocumentNodeChange(doc, "srgb")];
  const blobs = [];
  const counter = { value: index };
  graph.getPages(true).forEach((page, pageIndex) => {
    const pageID = ids.get(page.id);
    changes.push({ ...makeCanvasNodeChange(pageID, doc, String.fromCharCode(33 + pageIndex), page.name), internalOnly: !!page.internalOnly });
    graph.getChildren(page.id).forEach((child, childIndex) => {
      changes.push(...sceneNodeToKiwi(child, pageID, childIndex, counter, graph, blobs, { nodeIdToGuid: ids }));
    });
  });
  const nodesByGuid = new Map([...ids].map(([id, guid]) => [`${guid.sessionID}:${guid.localID}`, graph.getNode(id)]));
  const written = new Set();
  for (const change of changes) {
    // Native FIG calls a vector mask OUTLINE; the shared graph calls it VECTOR.
    if (change.maskType === "VECTOR") change.maskType = "OUTLINE";
    const node = nodesByGuid.get(`${change.guid.sessionID}:${change.guid.localID}`);
    if (!node || node.id === graph.rootId || node.type === "CANVAS") continue;
    written.add(node.id);
    const t = xdMatrix(node);
    change.transform = { m00: t.a, m01: t.c, m02: t.tx, m10: t.b, m11: t.d, m12: t.ty };
    if (change.fontName && node.fontPostscript) change.fontName.postscript = node.fontPostscript;
    // FIG uses one width/alignment for its stroke stack; disabled Sketch borders must not select it.
    const stroke = node.strokes.find((item) => item.visible) || node.strokes[0];
    if (stroke) {
      change.strokeWeight = stroke.weight; change.strokeAlign = stroke.align;
      const inactive = node.strokes.flatMap((item, index) => !item.visible && (item.weight !== stroke.weight || item.align !== stroke.align) ? [{ index, weight: item.weight, align: item.align }] : []);
      change.pluginData = (change.pluginData || []).filter((entry) => entry.pluginID !== "orbit-workbench" || entry.key !== "inactive-strokes");
      if (inactive.length) change.pluginData.push({ pluginID: "orbit-workbench", key: "inactive-strokes", value: JSON.stringify(inactive) });
    }
    writeNativeSlice(change, node);
  }
  for (const change of changes) {
    const node = nodesByGuid.get(`${change.guid.sessionID}:${change.guid.localID}`);
    if (node?.type === "INSTANCE") for (const id of coveredInstanceNodes(graph, node, change, ids)) written.add(id);
  }
  if (report) reportMissingLayers(graph, written, report);
  const imageNames = nameImagesForFigma(changes, graph.images);
  const kiwiData = encodeMessage({ type: "NODE_CHANGES", sessionID: 0, ackID: 0, nodeChanges: changes, blobs: blobs.map((bytes) => ({ bytes })) });
  const view = thumbnail.length > 24 ? new DataView(thumbnail.buffer, thumbnail.byteOffset, thumbnail.byteLength) : null;
  const width = view?.getUint32(16) || 1, height = view?.getUint32(20) || 1;
  const metaJSON = JSON.stringify({ client_meta: { background_color: { r: 1, g: 1, b: 1, a: 1 }, thumbnail_size: { width, height }, render_coordinates: { x: 0, y: 0, width, height } }, file_name: name, developer_related_links: [], exported_at: new Date().toISOString() });
  return writeFigArchive({ schemaDeflated: deflateSync(getSchemaBytes()), kiwiData, thumbnailPNG: thumbnail, images: figImageEntries(graph.images, imageNames), metaJSON });
}
