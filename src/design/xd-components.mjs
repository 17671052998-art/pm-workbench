import { INSTANCE_OVERRIDE_FIELDS, recordInstanceOverride, setInstanceOverride } from "@open-pencil/scene-graph";
import { nodePath } from "./common.mjs";

const children = (node) => node.children || node.artboard?.children || node.group?.children || node.shape?.children || [];
export const xdNodeKeys = (node) => [node.id, node.guid, node.syncSourceGuid].filter(Boolean);
const plain = (value) => value && typeof value === "object" && !Array.isArray(value);
function merge(base, patch) {
  const result = structuredClone(base);
  for (const [key, value] of Object.entries(patch)) Object.defineProperty(result, key, { value: plain(value) && Object.prototype.hasOwnProperty.call(result, key) && plain(result[key]) ? merge(result[key], value) : structuredClone(value), enumerable: true, writable: true, configurable: true });
  return result;
}

export function resolveXDComponent(source, instance, report) {
  const resolved = merge(source, instance);
  resolved.type = source.type;
  const state = resolved.state || resolved.meta?.ux?.state;
  const states = source.states || source.meta?.ux?.states || [];
  const defaultState = (value) => !value || ["default", "default state", "main", "默认状态"].includes(String(value.name || value).toLowerCase());
  if (!defaultState(state) || (Array.isArray(states) ? states : Object.values(states)).some((value) => !defaultState(value))) report.add("xd-component-state", "此 XD 组件包含尚未映射到 Figma 变体的状态，不能丢弃状态后导出。", instance.name || source.name);
  if (instance.overrides) {
    const targets = new Map();
    function index(node) { for (const key of xdNodeKeys(node)) targets.set(key, node); children(node).forEach(index); }
    index(resolved);
    for (const key of xdNodeKeys(source)) targets.set(key, resolved);
    const overrides = Array.isArray(instance.overrides) ? instance.overrides : [];
    if (!Array.isArray(instance.overrides)) report.add("xd-component-override", "此 XD 实例的覆盖属性结构尚未适配。", instance.name);
    for (const override of overrides) {
      const key = typeof override.target === "string" ? override.target : override.target?.id;
      const target = targets.get(key);
      const fields = Object.keys(override).filter((field) => field !== "target");
      if (!target || fields.some((field) => !["name", "style", "text", "transform", "visible", "opacity", "shape", "meta"].includes(field))) {
        report.add("xd-component-override", "此 XD 实例有无法定位或尚未支持的覆盖属性，未忽略该属性。", instance.name); continue;
      }
      Object.assign(target, merge(target, Object.fromEntries(fields.map((field) => [field, override[field]]))));
    }
  }
  return resolved;
}

export function linkXDInstance(graph, instance, master, report) {
  instance.componentId = master.id;
  function link(parent, definition) {
    const actual = graph.getChildren(parent.id), originals = graph.getChildren(definition.id), used = new Set();
    if (actual.length !== originals.length) report.add("xd-component-structure", "此 XD 实例改变了组件子图层结构，尚不能完整保留实例关联。", instance.name);
    actual.forEach((child, index) => {
      const keys = child.source.xdNodeKeys || [];
      let source = originals.find((candidate) => !used.has(candidate.id) && keys.some((key) => candidate.source.xdNodeKeys?.includes(key)));
      if (!source && actual.length === originals.length && child.type === originals[index]?.type) source = originals[index];
      if (!source || source.type !== child.type || used.has(source.id)) { report.add("xd-component-structure", "此 XD 实例的子图层无法与主组件一一对应。", child.name); return; }
      used.add(source.id);
      if (source !== originals[index]) report.add("xd-component-structure", "此 XD 实例覆盖了子图层堆叠顺序，尚不能保留原生实例中的该覆盖。", instance.name);
      if (child.type === "VECTOR" && nodePath(child) !== nodePath(source)) report.add("xd-component-geometry", "此 XD 实例覆盖了矢量路径，尚不能在不分离组件的情况下保留此覆盖。", child.name);
      if (child.type === "INSTANCE") setInstanceOverride(instance.instanceOverrides, instance.id, child.id, "sourceComponentId", source.id);
      else child.componentId = source.id;
      recordInstanceOverride(graph, child.id, INSTANCE_OVERRIDE_FIELDS.filter((key) => JSON.stringify(child[key]) !== JSON.stringify(source[key])));
      if (child.type !== "INSTANCE") link(child, source);
    });
  }
  link(instance, master);
  recordInstanceOverride(graph, instance.id, INSTANCE_OVERRIDE_FIELDS.filter((key) => !["name"].includes(key) && JSON.stringify(instance[key]) !== JSON.stringify(master[key])));
}

// The .fig serializer represents instance descendants inside derived geometry, not extra records.
export function coveredInstanceNodes(graph, node, change, ids) {
  const guid = ids.get(node.componentId);
  if (!guid || change.symbolData?.symbolID?.sessionID !== guid.sessionID || change.symbolData.symbolID.localID !== guid.localID) return [];
  const descendants = [];
  function visit(parent) { for (const child of graph.getChildren(parent.id)) { descendants.push(child); visit(child); } }
  visit(node);
  if (!Array.isArray(change.derivedSymbolData) || change.derivedSymbolData.length !== descendants.length) return [];
  if (descendants.some((child) => !child.componentId || !graph.getNode(child.componentId))) return [];
  return descendants.map((child) => child.id);
}
