import { addRp9Fields, readRpContainer, readRpObjects, writeRp9Container } from "./axure-format.mjs";

// Restricted to the object families exercised by the RP 11 -> RP 9 static-page migration.
const supported = new Set((`HtmlPrototypeGeneratorConfiguration Word2007SpecificationGeneratorConfiguration
  SpecGen:SpecOptions SpecGen:GeneratorSpecOptions SpecGen:AnnotationTableDefinition SpecGen:WordSpecOptions
  CsvAnnotationReportGeneratorConfiguration PrintConfig Page Diagram DiagramObject:VectorShape Style
  DiagramObject:ImageBox DiagramObject:Layer DiagramObject:Table DiagramObject:TableCell DiagramObject:TextBox
  DiagramObject:ComboBox DiagramObject:Checkbox SelectObject DiagramObject:Connector ConnectorSegment DiagramObject:RadioButton
  AnnotationTreeMap Tree RulerGuideSet PageStyle Annotation InteractionTreeMap DesignDocument StyleSheet PageStyleSheet
  GlobalVariableSet GlobalVariable AnnotationFieldSet PropertyKey PropertyKeyItem PropertyName PackageInfo SiteTreeMap Node
  MasterTreeMap DocumentSettings PrintSettings`).split(/\s+/).map((name) => `Axure:${name}`));

const rp9VersionRecord = new TextEncoder().encode(`<BreakingChanges>
  <Change Fail='True' UseMessage='False' Beta='false'>
    <Version>9.0.0.0</Version>
    <Message>This project requires Axure RP 9 or later.</Message>
    <TeamMessage>This project requires Axure RP 9 or later.</TeamMessage>
  </Change>
</BreakingChanges>`);

export function inspectAxure(bytes) {
  const project = readRpContainer(bytes), blockers = new Set(), objects = new Map();
  const stats = { pages: 0, layers: 0, textRuns: 0, imageWidgets: 0 };
  const info = { version: project.version, major: project.major, stats, blockers: [] };
  if (project.major !== 11 || project.format !== "binary") {
    info.blockers.push(project.major === 9 ? "原文件已经是 RP 9，无需降级。" : `已识别为 RP ${project.major}；当前只开放已适配的 RP 11 → RP 9。`);
    return { project, objects, info };
  }
  for (const part of project.parts) {
    if (part.names.every((name) => name === "thumbnail")) continue;
    if (part.names.some((name) => name.endsWith(".version"))) {
      if (!part.data || !new TextDecoder().decode(part.data).trimStart().startsWith("<BreakingChanges>")) blockers.add("项目版本记录无法识别。");
      continue;
    }
    if (!part.data) { blockers.add("存在未适配的资源包。"); continue; }
    const parsed = readRpObjects(part.data);
    objects.set(part.offset, parsed);
    if (![9, 10, 11].includes(parsed.version)) blockers.add(`项目内含 RP ${parsed.version} 对象包，尚未适配。`);
    for (const key of parsed.compatibility) blockers.add(`包含 RP 9 无法等价保留的属性：${key}。`);
    for (const type of parsed.embedded) if (!supported.has(type)) blockers.add(`未适配的内嵌对象：${type.slice(0, 100)}。`);
    for (const { type, body } of parsed.records) {
      if (!supported.has(type)) blockers.add(/^Axure:Inter/.test(type) ? "包含尚未适配的交互事件或动作，不会生成删减交互的文件。" : `未适配的对象：${type.slice(0, 100)}。`);
      if (type === "Axure:InteractionTreeMap" && body.entries.get("node-table")?.length) blockers.add("包含尚未适配的交互树，不会生成删减交互的文件。");
      if (type === "Axure:Page") stats.pages++;
      if (type.startsWith("Axure:DiagramObject:")) stats.layers++;
      if (type === "Axure:DiagramObject:ImageBox") stats.imageWidgets++;
    }
    stats.textRuns += parsed.textRuns;
  }
  if (!stats.pages) blockers.add("未找到可迁移的项目页面。");
  const { parts } = project.index.root;
  if (objects.get(parts.DesignDocument)?.records[0]?.type !== "Axure:DesignDocument" || objects.get(parts.DocumentSettings)?.records[0]?.type !== "Axure:DocumentSettings") blockers.add("项目主文档或设置对象缺失。");
  info.blockers = [...blockers].slice(0, 30);
  return { project, objects, info };
}

export function convertAxureToRp9(parsed) {
  if (parsed.info.blockers.length || parsed.project.major !== 11) throw new Error("此项目含未适配内容，未生成 RP 9 文件。");
  const outputs = new Map();
  for (const part of parsed.project.parts) {
    const objects = parsed.objects.get(part.offset);
    if (objects) outputs.set(part.offset, addRp9Fields(part.data, objects));
    else if (part.names.some((name) => name.endsWith(".version"))) outputs.set(part.offset, rp9VersionRecord);
  }
  return writeRp9Container(parsed.project, outputs);
}
