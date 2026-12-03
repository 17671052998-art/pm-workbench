import { avatarDurations } from "./avatar-frame-art.js";
import { contourMotions, drawContourMotion, drawSpecularGlint, drawSurfaceSweep } from "./avatar-contour-motion.js";
import { makeFeatherFlex } from "./avatar-feather-flex.js";
import { defaultLettering, plaquePose, plaqueStyles } from "./avatar-plaque-art.js";
import { createDecorationPainter, decorationMoves, newDecoration, studioDecorationAssets, validDecoration } from "./avatar-decorations.js";

export const studioDefaultDuration = 4;
export const studioDurations = [...avatarDurations, studioDefaultDuration];
export const studioMaxLayers = 24;
export const studioTextAsset = "studio-text";
export const studioImportAsset = "studio-import";

const parts = [["ring", "主环"], ["crown", "皇冠"], ["wing", "羽饰", "side"], ["gem", "宝石"]];
export const studioCollections = [
  { id: "sapphire", name: "鎏金蓝宝", accent: "#80a4ff", complete: true, parts: [["ring", "完整框"], ["side", "贝壳卷纹"]] },
  { id: "ruby", name: "鎏金红宝", accent: "#e4ac6c", parts },
  { id: "aurora", name: "极光冰晶", accent: "#a6dfff", parts },
  { id: "insignia", name: "豪华底板", accent: "#d3a8f0" },
  { id: "decorations", name: "特效装饰", accent: "#90b8ff" },
];

export const studioAssets = Object.fromEntries([...studioCollections.flatMap((collection) => (collection.parts || []).map(([key, name, role = key]) => {
  const id = `${collection.id}-${key}`;
  const featherRoot = key === "wing" ? (collection.id === "ruby" ? [.84, .64] : [.84, .58]) : null;
  return [id, { id, role, name, group: collection.id, series: collection.name, cool: collection.id === "aurora", featherRoot }];
})), ...plaqueStyles.map((style) => [style.id, { ...style, role: "plaque", group: "insignia", series: "豪华底板" }]),
...studioDecorationAssets.map((item) => [item.id, item])]);

export const studioAnchors = [
  { id: "ring", role: "ring", name: "主环", x: 50, y: 51, scale: 83, phase: 0 },
  { id: "left", role: "side", name: "左侧饰", x: 21, y: 53, scale: 45, phase: 0 },
  { id: "right", role: "side", name: "右侧饰", x: 79, y: 53, scale: 45, phase: 0, mirror: true },
  { id: "crown", role: "crown", name: "皇冠", x: 50, y: 17, scale: 29, phase: .08 },
  { id: "gem", role: "gem", name: "底部宝石", x: 50, y: 87, scale: 26, phase: .25 },
];
export const studioKitOrder = ["left", "right", "ring", "crown", "gem"];
const defaultPose = { x: 50, y: 50, scale: 34, angle: 0 };

export function studioAsset(asset) {
  if (Object.hasOwn(studioAssets, asset)) return studioAssets[asset];
  if (asset === studioTextAsset) return { name: "文字", role: "text" };
  if (asset === studioImportAsset) return { name: "导入图片", role: "image" };
  return null;
}

export const studioDecorationFor = (layer) => studioAsset(layer?.asset)?.decoration;
export const studioImageKey = (layer) => studioDecorationFor(layer)?.sheet || (Object.hasOwn(studioAssets, layer.asset) ? layer.asset : `layer:${layer.id}`);

function studioAnchor(asset, x) {
  const role = studioAsset(asset)?.role;
  return role === "side" ? (x > 50 ? "right" : "left") : studioKitOrder.includes(role) ? role : null;
}

export function defaultLayerPose(layer) {
  const pose = studioAnchors.find(({ id }) => id === layer.anchor);
  if (pose) return { x: pose.x, y: pose.y, scale: pose.scale, angle: 0, mirror: Boolean(pose.mirror) };
  const spec = studioAsset(layer.asset);
  return { ...(spec?.decoration?.pose || (layer.asset === studioTextAsset || spec?.role === "plaque" ? plaquePose : defaultPose)), mirror: false };
}

const partMotions = [
  ["still", "不移动"], ["float", "上下移动"], ["breathe", "整体缩放"], ["spin", "来回旋转"],
  ["swing", "小幅摇摆"], ["shake", "左右轻移"], ["bounce", "弹跳回落"],
];
const sideMotions = [partMotions[0], ["flutter", "羽尖柔摆"], ...partMotions.slice(1)];
const partEffects = [["none", "无光效"], ["sweep", "连续扫光"], ["shimmer", "宝石闪耀"], ["aurora", "幻彩反光"]];
const ringEffects = [partEffects[0], ...contourMotions, ...partEffects.slice(1)];
const noExtraEffects = [partEffects[0]];
const isContour = (type) => contourMotions.some(([id]) => id === type);
export const studioMotionsFor = (layer) => studioAsset(layer.asset)?.featherRoot ? sideMotions : partMotions;
export const studioEffectsFor = (layer) => studioDecorationFor(layer) ? noExtraEffects : studioAsset(layer.asset)?.role === "ring" ? ringEffects : partEffects;

function finishProfile(id, type, strength, detail) {
  const name = contourMotions.find(([key]) => key === type)[1];
  return { id, name, detail, finish: true, actions: { ring: { effect: [type, strength, 1] } } };
}

export const studioProfiles = [
  finishProfile("gold-duet", "duet", 86, "两道柔边光带沿主环两侧匀速扫过。只加光效。"),
  finishProfile("ring-comet", "comet", 78, "一道连续光带平滑绕框，不加闪点。只加光效。"),
  finishProfile("jewel-glints", "jewels", 86, "四处宝石依次闪出高光。只加光效。"),
  { id: "coronation", name: "加冕流光", detail: "主环流光 · 羽尖柔摆 · 皇冠轻晃 · 底部点亮", actions: {
    ring: { effect: ["duet", 76, 1] }, left: { motion: ["flutter", 70, 1] }, right: { motion: ["flutter", 70, 1] },
    crown: { motion: ["swing", 45, 1] }, gem: { effect: ["shimmer", 74, 2] },
  } },
  { id: "aurora", name: "极光振翼", detail: "主环幻彩 · 羽尖柔摆加反光 · 皇冠轻浮 · 宝石缩放", actions: {
    ring: { effect: ["aurora", 68, 1] }, left: { motion: ["flutter", 82, 2], effect: ["aurora", 54, 1] }, right: { motion: ["flutter", 82, 2], effect: ["aurora", 54, 1] },
    crown: { motion: ["float", 52, 1] }, gem: { motion: ["breathe", 58, 2] },
  } },
  { id: "starlight", name: "星耀呼吸", detail: "主环轻呼吸 · 皇冠闪耀 · 羽尖舒展 · 宝石漂浮", actions: {
    ring: { motion: ["breathe", 38, 1] }, left: { motion: ["flutter", 48, 1] }, right: { motion: ["flutter", 48, 1] },
    crown: { effect: ["shimmer", 74, 2] }, gem: { motion: ["float", 48, 1] },
  } },
  { id: "celebration", name: "登场庆典", detail: "主环巡光 · 皇冠弹跳 · 羽尖轻振 · 宝石闪耀", actions: {
    ring: { effect: ["comet", 84, 1] }, left: { motion: ["flutter", 64, 2] }, right: { motion: ["flutter", 64, 2] },
    crown: { motion: ["bounce", 75, 1] }, gem: { effect: ["shimmer", 86, 3] },
  } },
];

function animation([type, strength, cycles], preset = null) {
  return { type, strength, cycles, preset };
}

export function applyStudioProfile(layer, profile) {
  const action = profile.actions[layer.anchor];
  if (!action) return false;
  if (profile.finish) {
    layer.effect = animation(action.effect, profile.id);
  } else {
    const move = action.motion;
    layer.motion = animation(move && (move[0] !== "flutter" || studioAsset(layer.asset).featherRoot) ? move : ["still", 60, 1], profile.id);
    layer.effect = animation(action.effect || ["none", 65, 1], profile.id);
  }
  return true;
}

export function studioSlotPreset(slot) {
  const { motion, effect } = slot;
  if (motion.preset === "custom" || effect.preset === "custom") return "custom";
  if (motion.type !== "still" && effect.type !== "none" && motion.preset !== effect.preset) return "custom";
  return effect.type !== "none" ? effect.preset : motion.preset || effect.preset;
}

export function createStudioLayer(id, asset, { anchor = studioAnchor(asset, 0), name, x, y } = {}) {
  const spec = studioAsset(asset);
  const layer = { id, asset, anchor, name: name || spec.name, ...defaultLayerPose({ asset, anchor }), opacity: 100, hidden: false,
    motion: animation(["still", 60, 1]), effect: animation(["none", 65, 1]) };
  if (x != null) layer.x = x;
  if (y != null) layer.y = y;
  if (asset === studioTextAsset) layer.lettering = { ...defaultLettering };
  if (spec.decoration) layer.decoration = newDecoration(spec.decoration);
  return layer;
}

export function createStudioLayers() {
  const ring = createStudioLayer("ring", "sapphire-ring", { name: "主环" });
  applyStudioProfile(ring, studioProfiles[0]);
  return [ring];
}

const activeMotion = (layer) => layer.motion.type !== "still" && layer.motion.strength > 0;
const activeEffect = (layer) => layer.effect.type !== "none" && layer.effect.strength > 0;
const activeDecoration = (layer) => !!studioDecorationFor(layer) && decorationMoves(layer.decoration);
export const visibleStudioLayer = (layer) => !layer.hidden && layer.opacity > 0 && (layer.asset !== studioTextAsset || !!layer.lettering?.text.trim());

export function studioForegroundRing(layers, layer) {
  if (studioAsset(layer.asset)?.role !== "side") return null;
  return layers.slice(layers.indexOf(layer) + 1).find((candidate) => visibleStudioLayer(candidate) && studioAsset(candidate.asset)?.role === "ring") || null;
}

export function studioLayerAnimated(layers, layer) {
  if (!visibleStudioLayer(layer)) return false;
  const ring = studioForegroundRing(layers, layer);
  return activeMotion(layer) || activeEffect(layer) || activeDecoration(layer) || (ring !== null && activeMotion(ring));
}

export function hasStudioMotion(layers) {
  return layers.some((layer) => visibleStudioLayer(layer) && (activeMotion(layer) || activeEffect(layer) || activeDecoration(layer)));
}

export const studioLimits = { x: [0, 100], y: [0, 100], scale: [5, 130], angle: [-180, 180], opacity: [0, 100], strength: [0, 100], cycles: [1, 3] };

export function validStudioLayers(layers) {
  const valid = (key, value) => Number.isInteger(value) && value >= studioLimits[key][0] && value <= studioLimits[key][1];
  const channel = (options, value) => options.some(([type]) => type === value?.type) && valid("strength", value.strength) && valid("cycles", value.cycles);
  if (!Array.isArray(layers) || !layers.length || layers.length > studioMaxLayers) return false;
  return layers.every((layer) => typeof layer?.id === "string" && /^[a-z][a-z0-9-]{0,25}$/.test(layer.id) && studioAsset(layer.asset)
    && (layer.anchor === null || studioAnchors.some(({ id, role }) => id === layer.anchor && role === studioAsset(layer.asset).role))
    && typeof layer.name === "string" && layer.name.length > 0 && layer.name.length < 90 && typeof layer.hidden === "boolean" && typeof layer.mirror === "boolean"
    && (layer.asset !== studioTextAsset || (typeof layer.lettering?.text === "string" && Array.from(layer.lettering.text).length <= 18))
    && (!studioDecorationFor(layer) || validDecoration(layer.decoration))
    && ["x", "y", "scale", "angle", "opacity"].every((key) => valid(key, layer[key]))
    && channel(studioMotionsFor(layer), layer.motion) && channel(studioEffectsFor(layer), layer.effect))
    && new Set(layers.map(({ id }) => id)).size === layers.length && layers.some(visibleStudioLayer);
}

function animationTime(layer, animation, phase) {
  const offset = studioAnchors.find(({ id }) => id === layer.anchor)?.phase || 0;
  return { turn: (phase * animation.cycles + offset) % 1, intensity: animation.strength / 100 };
}

function studioPose(layer, phase, draft) {
  const { turn, intensity } = animationTime(layer, layer.motion, phase);
  const wave = Math.sin(turn * Math.PI * 2);
  const direction = layer.mirror ? -1 : 1;
  const pose = { x: 0, y: 0, angle: 0, scale: 1, turn, intensity };
  if (draft || !intensity) return pose;
  switch (layer.motion.type) {
    case "breathe": pose.scale = 1 + wave * .055 * intensity; break;
    case "float": pose.y = wave * .027 * intensity; break;
    case "spin": pose.angle = wave * Math.PI * intensity * direction; break;
    case "swing": pose.angle = wave * .18 * intensity * direction; break;
    case "shake": pose.x = Math.sin(turn * Math.PI * 6) * .018 * intensity * direction; break;
    case "bounce": pose.y = -(Math.sin(turn * Math.PI) ** 2) * .04 * intensity; break;
  }
  return pose;
}

function readOpening(image, makeCanvas) {
  const factor = 160 / Math.max(image.width, image.height);
  const w = Math.round(image.width * factor), h = Math.round(image.height * factor);
  const ctx = makeCanvas(w, h).getContext("2d", { willReadFrequently: true });
  ctx.drawImage(image, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);
  const span = Math.min(w, h);
  const points = [];
  // Follow the actual inner rim so side pieces cannot poke into the avatar opening.
  for (let i = 0; i < 96; i++) {
    const angle = i * 2 * Math.PI / 96;
    const dx = Math.cos(angle), dy = Math.sin(angle);
    let found = false;
    for (let r = span * .18; r < span * .49; r += .5) {
      const x = Math.floor(w / 2 + r * dx), y = Math.floor(h / 2 + r * dy);
      if (data[(y * w + x) * 4 + 3] < 74) continue;
      const edge = r + .45;
      points.push([edge * dx / w, edge * dy / h]);
      found = true;
      break;
    }
    if (!found) return null;
  }
  return points;
}

function position(ctx, { layer, pose, cx, cy, angle }) {
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.scale(pose.scale * (layer.mirror ? -1 : 1), pose.scale);
}

export function createStudioRenderer(makeCanvas) {
  const openings = new WeakMap(), feathers = new WeakMap(), hitMasks = new WeakMap();
  const paintDecoration = createDecorationPainter(makeCanvas);
  const detail = makeCanvas(1, 1);
  const light = detail.getContext("2d");
  let decorationHit;

  function litArt(image, width, height, inset, slot, { turn, intensity }) {
    const w = Math.ceil(width), h = Math.ceil(height);
    if (detail.width !== w) detail.width = w;
    if (detail.height !== h) detail.height = h;
    light.clearRect(0, 0, w, h);
    light.imageSmoothingQuality = "high";
    light.drawImage(image, 0, 0, w, h);
    light.globalCompositeOperation = "source-atop";
    const [mx, my] = inset;
    const innerW = w - mx * 2, innerH = h - my * 2;
    const tau = Math.PI * 2;
    const span = Math.min(innerW, innerH);
    const spec = studioAsset(slot.asset);
    const cool = spec.cool;
    const palette = cool ? ["239,253,255", "139,214,255"] : ["255,251,228", "255,186,62"];
    if (slot.effect.type === "sweep") {
      drawSurfaceSweep(light, w, h, { turn, intensity }, palette);
    } else if (slot.effect.type === "shimmer") {
      const anchor = spec.featherRoot || (slot.asset === "sapphire-side" ? [.27, .61] : [.50, .50]);
      const pulse = ((1 - Math.cos(turn * tau)) / 2) ** 7;
      drawSpecularGlint(light, mx + anchor[0] * innerW, my + anchor[1] * innerH, span * .19, pulse * intensity, palette);
    } else {
      const hue = (cool ? 200 : 280) + 64 * Math.sin(turn * tau);
      const x = mx + innerW * (.5 + .37 * Math.cos(turn * tau));
      const y = my + innerH * (.48 + .36 * Math.sin(turn * tau));
      const radius = span * .46;
      const sheen = light.createRadialGradient(x, y, 0, x, y, radius);
      sheen.addColorStop(0, `hsla(${hue},98%,82%,${intensity * .52})`);
      sheen.addColorStop(.35, `hsla(${hue},96%,76%,${intensity * .3744})`);
      sheen.addColorStop(1, `hsla(${hue},96%,68%,0)`);
      light.fillStyle = sheen;
      light.beginPath();
      light.arc(x, y, radius, 0, tau);
      light.fill();
    }
    light.globalCompositeOperation = "source-over";
    return detail;
  }

  function draw(ctx, size, layers, images, phase = 0, { only = null, animate = true, protectOpening = true, duration = studioDefaultDuration } = {}) {
    ctx.clearRect(0, 0, size, size);
    ctx.imageSmoothingQuality = "high";
    const pieces = [];
    for (const layer of layers) {
      if (!visibleStudioLayer(layer)) continue;
      const decoration = studioDecorationFor(layer), image = images.get(studioImageKey(layer));
      if (!image) continue;
      const unit = size * layer.scale / 100;
      const scale = unit / Math.max(image.width, image.height);
      const pose = studioPose(layer, phase, !animate);
      pieces.push({ layer, image, decoration, time: animate ? phase : 0, duration, width: decoration ? unit : image.width * scale, height: decoration ? unit : image.height * scale, pose,
        cx: size * (layer.x / 100 + pose.x), cy: size * (layer.y / 100 + pose.y), angle: layer.angle * Math.PI / 180 + pose.angle });
    }
    const plan = new Map(pieces.map((piece) => [piece.layer.id, piece]));
    for (const piece of pieces) {
      const { layer, pose, width, height } = piece;
      if (only !== null && layer.id !== only) continue;
      let art = piece.image, mx = 0, my = 0;
      if (animate && layer.motion.type === "flutter" && activeMotion(layer)) {
        if (!feathers.has(art)) feathers.set(art, makeFeatherFlex(art, studioAsset(layer.asset).featherRoot, makeCanvas));
        const feather = feathers.get(art);
        feather.paint(pose.turn, pose.intensity);
        art = feather.surface;
        mx = width * feather.padding[0];
        my = height * feather.padding[1];
      }
      const glow = animate && activeEffect(layer) ? animationTime(layer, layer.effect, phase) : null;
      const contour = glow && isContour(layer.effect.type);
      if (glow && !contour) art = litArt(art, width + mx * 2, height + my * 2, [mx, my], layer, glow);
      ctx.save();
      const ring = protectOpening ? plan.get(studioForegroundRing(layers, layer)?.id) : null;
      if (ring) {
        if (!openings.has(ring.image)) openings.set(ring.image, readOpening(ring.image, makeCanvas));
        const opening = openings.get(ring.image);
        if (opening) {
          piece.mask = { ring, opening };
          ctx.beginPath();
          ctx.arc(size / 2, size / 2, size * 2, 0, Math.PI * 2);
          ctx.save();
          position(ctx, ring);
          for (const [index, [x, y]] of opening.entries()) {
            if (index === 0) ctx.moveTo(x * ring.width, y * ring.height);
            else ctx.lineTo(x * ring.width, y * ring.height);
          }
          ctx.closePath();
          ctx.restore();
          ctx.clip("evenodd");
        }
      }
      ctx.globalAlpha = layer.opacity / 100;
      position(ctx, piece);
      if (piece.decoration) paintDecoration(ctx, width, piece.decoration, layer.decoration, piece.image, piece.time, piece.duration);
      else ctx.drawImage(art, -width / 2 - mx, -height / 2 - my, width + mx * 2, height + my * 2);
      if (contour) drawContourMotion(ctx, width, height, layer.effect.type, glow, layer.asset);
      ctx.restore();
    }
    return pieces;
  }

  function relative(piece, x, y) {
    const dx = x - piece.cx, dy = y - piece.cy;
    const c = Math.cos(piece.angle), s = Math.sin(piece.angle), { scale } = piece.pose;
    return [(dx * c + dy * s) / (piece.width * scale) * (piece.layer.mirror ? -1 : 1), (-dx * s + dy * c) / (piece.height * scale)];
  }

  function inOpening({ ring, opening }, x, y) {
    const [px, py] = relative(ring, x, y);
    let inside = false;
    for (let i = 0, j = opening.length - 1; i < opening.length; j = i++) {
      const [ax, ay] = opening[i], [bx, by] = opening[j];
      if ((ay > py) !== (by > py) && px < (bx - ax) * (py - ay) / (by - ay) + ax) inside = !inside;
    }
    return inside;
  }

  function hit(pieces, x, y) {
    for (let i = pieces.length - 1; i >= 0; i--) {
      const piece = pieces[i];
      const [u, v] = relative(piece, x, y);
      if (u < -.5 || u >= .5 || v < -.5 || v >= .5 || (piece.mask && inOpening(piece.mask, x, y))) continue;
      if (piece.decoration) {
        const size = 80;
        decorationHit ??= makeCanvas(size, size).getContext("2d", { willReadFrequently: true });
        const ctx = decorationHit;
        ctx.clearRect(0, 0, size, size);
        ctx.save();
        ctx.translate(size / 2, size / 2);
        paintDecoration(ctx, size, piece.decoration, piece.layer.decoration, piece.image, piece.time, piece.duration);
        ctx.restore();
        const { data } = ctx.getImageData(Math.floor((u + .5) * size) - 2, Math.floor((v + .5) * size) - 2, 5, 5);
        if (data.some((value, i) => i % 4 === 3 && value > 55)) return piece.layer;
        continue;
      }
      const { image } = piece;
      if (!hitMasks.has(image)) {
        const ratio = 128 / Math.max(image.width, image.height);
        const w = Math.max(1, Math.round(image.width * ratio)), h = Math.max(1, Math.round(image.height * ratio));
        const painter = makeCanvas(w, h).getContext("2d", { willReadFrequently: true });
        painter.drawImage(image, 0, 0, w, h);
        hitMasks.set(image, painter.getImageData(0, 0, w, h));
      }
      const { data, width, height } = hitMasks.get(image);
      if (data[(Math.floor((v + .5) * height) * width + Math.floor((u + .5) * width)) * 4 + 3] > 40) return piece.layer;
    }
    return null;
  }
  return { draw, hit, paintDecoration };
}
