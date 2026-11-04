import svgpath from "svgpath";
import { addNode, normalizePath, vectorProps, xdMatrix } from "./common.mjs";
import { pathKit, shapePath } from "./pathops.mjs";

function signedArea(path) {
  let total = 0, current, start;
  for (const command of normalizePath(path)) {
    if (command.type === "M") { current = start = command; continue; }
    const end = command.type === "Z" ? start : command;
    const coefficients = (axis) => {
      const a = current[axis], b = end[axis], c = command[axis + "1"], d = command[axis + "2"];
      return command.type === "C" ? [a, 3 * (c - a), 3 * (a - 2 * c + d), -a + 3 * c - 3 * d + b] : command.type === "Q" ? [a, 2 * (c - a), a - 2 * c + b] : [a, b - a];
    };
    const x = coefficients("x"), y = coefficients("y");
    for (let i = 0; i < x.length; i++) for (let j = 1; j < y.length; j++) total += (x[i] * j * y[j] - y[i] * j * x[j]) / (i + j);
    current = end;
  }
  return total;
}

export async function adaptSketchCompound(graph, root, raw, report) {
  const children = graph.getChildren(root.id), operations = (raw.layers || []).slice(1).map((child) => child.booleanOperation ?? -1);
  if (!children.length || children.length > 256) { report.add("sketch-compound", "此复合路径为空或子路径过多，尚不能安全重建。", root.name); return; }
  if (children.some((child) => !["VECTOR", "RECTANGLE", "ROUNDED_RECTANGLE", "ELLIPSE", "BOOLEAN_OPERATION"].includes(child.type))) { report.add("sketch-compound", "此复合路径含有尚不能参与矢量布尔运算的子图层。", root.name); return; }
  const none = operations.every((op) => op === -1), uniform = operations.length && operations.every((op) => op === operations[0]) && operations[0] >= 0 && operations[0] <= 3;
  if (!none && !uniform) { report.add("sketch-boolean-mixed", "此复合路径混合了尚未支持的运算组合。", root.name); return; }
  const kit = await pathKit(), paths = [];
  try {
    const hidden = children.filter((child) => !child.visible);
    const rule = (raw.windingRule ?? raw.style?.windingRule ?? 1) === 0 ? "NONZERO" : "EVENODD";
    if (hidden.length === children.length) {
      root.type = "BOOLEAN_OPERATION"; root.booleanOperation = "UNION";
      report.add("sketch-compound-native", "复合路径已保留为可编辑布尔图形；全部子路径保持隐藏。", root.name, "info"); return;
    }
    for (const child of children.filter((child) => child.visible)) {
      const matrix = xdMatrix(child), source = shapePath(child);
      if (!source) throw new Error("子路径没有可读取的矢量轮廓");
      const d = svgpath(source).matrix([matrix.a, matrix.b, matrix.c, matrix.d, matrix.tx, matrix.ty]).toString();
      const path = kit.FromSVGString(d);
      if (!path) throw new Error("无法解析子路径轮廓");
      path.setFillType((none ? rule : child.fillGeometry[0]?.windingRule) === "EVENODD" ? kit.FillType.EVENODD : kit.FillType.WINDING);
      paths.push({ node: child, path, d, area: signedArea(d), parent: -1 });
    }
    let operation = uniform ? ["UNION", "SUBTRACT", "INTERSECT", "EXCLUDE"][operations[0]] : rule === "EVENODD" ? "EXCLUDE" : "UNION";
    let nested = false;
    if (none && rule === "NONZERO" && new Set(paths.map((p) => Math.sign(p.area)).filter(Boolean)).size > 1) {
      if (paths.some((p) => normalizePath(p.d).filter((c) => c.type === "M").length !== 1)) throw new Error("混合方向的多轮廓子路径尚未适配");
      for (let i = 0; i < paths.length; i++) for (let j = i + 1; j < paths.length; j++) {
        const intersection = kit.MakeFromOp(paths[i].path, paths[j].path, kit.PathOp.INTERSECT);
        const a = kit.MakeFromOp(paths[i].path, paths[j].path, kit.PathOp.DIFFERENCE);
        const b = kit.MakeFromOp(paths[j].path, paths[i].path, kit.PathOp.DIFFERENCE);
        try {
          if (!intersection || !a || !b) throw new Error("无法核对轮廓包含关系");
          const inJ = !a.toCmds().length, inI = !b.toCmds().length;
          if (inJ && inI) throw new Error("方向相反的重合轮廓尚未适配");
          const contained = inJ ? i : inI ? j : -1, container = inJ ? j : i;
          if (contained >= 0) {
            const old = paths[contained].parent;
            if (old < 0 || Math.abs(paths[container].area) < Math.abs(paths[old].area)) paths[contained].parent = container;
          } else if (intersection.toCmds().length) throw new Error("混合方向且交叉重叠的轮廓尚未适配");
        } finally { intersection?.delete(); a?.delete(); b?.delete(); }
      }
      if (paths.some((p) => p.parent >= 0 && Math.sign(p.area) === Math.sign(paths[p.parent].area))) throw new Error("混合方向中的同向嵌套轮廓尚未适配");
      nested = true;
    }
    const combine = (items, op) => {
      const result = items[0].copy();
      try { for (const item of items.slice(1)) if (!result.op(item, { UNION: kit.PathOp.UNION, SUBTRACT: kit.PathOp.DIFFERENCE, INTERSECT: kit.PathOp.INTERSECT, EXCLUDE: kit.PathOp.XOR }[op])) throw new Error("无法生成布尔轮廓"); return result.toSVGString(); }
      finally { result.delete(); }
    };
    // Validate the complete plan before changing the graph or moving original operands.
    const plans = paths.map((entry, index) => ({ ...entry, children: paths.flatMap((p, i) => p.parent === index ? [i] : []) }));
    const outline = (index) => {
      const entry = plans[index];
      if (!nested || !entry.children.length) return entry.path.copy();
      const holes = entry.children.map(outline), result = entry.path.copy();
      try { for (const hole of holes) if (!result.op(hole, kit.PathOp.DIFFERENCE)) throw new Error("无法保留孔洞轮廓"); return result; }
      catch (error) { result.delete(); throw error; }
      finally { holes.forEach((p) => p.delete()); }
    };
    const roots = nested ? plans.flatMap((p, i) => p.parent < 0 ? [i] : []) : plans.map((_, i) => i);
    const outlines = roots.map(outline);
    let merged;
    try { merged = combine(outlines, operation); } finally { outlines.forEach((p) => p.delete()); }
    root.type = "BOOLEAN_OPERATION";
    root.booleanOperation = operation;
    Object.assign(root, vectorProps(merged, "EVENODD"));
    if (none) for (const { node } of paths) {
      // Sketch's compound style owns the effective fill rule of its uncombined contours.
      for (const geometry of node.fillGeometry) geometry.windingRule = rule;
      for (const region of node.vectorNetwork?.regions || []) region.windingRule = rule;
    }
    if (nested) {
      const branch = (index) => {
        const entry = plans[index];
        if (!entry.children.length) return entry.node;
        const helper = addNode(graph, "BOOLEAN_OPERATION", root.id, { name: `${root.name} / 孔洞 ${index + 1}`, width: root.width, height: root.height, booleanOperation: "SUBTRACT" });
        const geometry = outline(index);
        try { Object.assign(helper, vectorProps(geometry.toSVGString(), "EVENODD")); } finally { geometry.delete(); }
        graph.reparentNode(entry.node.id, helper.id);
        for (const child of entry.children) graph.reparentNode(branch(child).id, helper.id);
        return helper;
      };
      const branches = roots.map(branch);
      for (const child of branches) graph.reparentNode(child.id, root.id);
      root.childIds = [...branches, ...hidden].map((child) => child.id);
    }
    report.add("sketch-compound-native", "复合路径已重建为可编辑的原生布尔图形，保留原始子路径、孔洞和父级样式，不合成为图片。", root.name, "info");
  } catch (error) { report.add("sketch-compound", `复合路径未完成适配：${error.message}。`, root.name); }
  finally { paths.forEach((entry) => entry.path.delete()); }
}
