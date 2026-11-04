export function sketchSlice(raw, readColor, report) {
  const options = raw.exportOptions || {}, settings = [];
  if (options.shouldTrim || options.includedLayerIds?.length) report.add("sketch-slice-options", "此切片包含尚未映射的透明裁边或指定图层导出范围。", raw.name);
  for (const format of options.exportFormats || []) {
    const imageType = { png: "PNG", jpg: "JPEG", jpeg: "JPEG", svg: "SVG", pdf: "PDF" }[String(format.fileFormat).toLowerCase()];
    const constraint = ["CONTENT_SCALE", "CONTENT_WIDTH", "CONTENT_HEIGHT"][format.visibleScaleType ?? 0];
    const value = constraint === "CONTENT_SCALE" ? format.scale ?? 1 : format.absoluteSize;
    if (!imageType || !constraint || !Number.isFinite(value) || value <= 0 || format.namingScheme && format.namingScheme !== 0) { report.add("sketch-slice-format", "此切片的格式、尺寸或文件名前缀尚不能等价导出到 Figma。", raw.name); continue; }
    settings.push({ imageType, constraint: { type: constraint, value }, suffix: format.name || "", contentsOnly: false, useAbsoluteBounds: true, backgroundType: raw.hasBackgroundColor ? "SOLID" : "TRANSPARENT" });
  }
  return { exportSettings: settings, backgroundEnabled: !!raw.hasBackgroundColor, backgroundColor: readColor(raw.backgroundColor), exportBackgroundDisabled: !raw.hasBackgroundColor, sketch: structuredClone({ exportOptions: options, hasBackgroundColor: raw.hasBackgroundColor, backgroundColor: raw.backgroundColor }) };
}

export function writeNativeSlice(change, node) {
  if (!node.source.nativeSlice) return;
  const { sketch, ...native } = node.source.nativeSlice;
  Object.assign(change, structuredClone(native), { type: "SLICE" });
  delete change.fillPaints; delete change.strokePaints; delete change.effects; delete change.resizeToFit;
  if (sketch) change.pluginData = [...(change.pluginData || []).filter((p) => p.pluginID !== "orbit-workbench" || p.key !== "sketch-slice"), { pluginID: "orbit-workbench", key: "sketch-slice", value: JSON.stringify(sketch) }];
}

export function readNativeSlice(change, node) {
  if (change.type !== "SLICE" || !node) return;
  node.type = "FRAME"; node.fills = []; node.strokes = []; node.effects = []; node.clipsContent = false;
  const value = { exportSettings: change.exportSettings || [], backgroundEnabled: !!change.backgroundEnabled, backgroundColor: change.backgroundColor, exportBackgroundDisabled: change.exportBackgroundDisabled !== false };
  const metadata = change.pluginData?.find((p) => p.pluginID === "orbit-workbench" && p.key === "sketch-slice");
  if (metadata) { try { value.sketch = JSON.parse(metadata.value); } catch { /* Native settings remain authoritative if auxiliary metadata is malformed. */ } }
  node.source.nativeSlice = value;
}
