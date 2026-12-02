import { avatarDurations } from "./avatar-frame-art.js";
import { contourMotions, drawContourMotion, drawSpecularGlint } from "./avatar-contour-motion.js";
import { makeFeatherFlex } from "./avatar-feather-flex.js";

export const studioDefaultDuration = 4;
export const studioDurations = [...avatarDurations, studioDefaultDuration];

const parts = [["ring", "主环"], ["crown", "皇冠"], ["wing", "羽饰", "side"], ["gem", "宝石"]];
export const studioCollections = [
  { id: "sapphire", name: "鎏金蓝宝", accent: "#80a4ff", complete: true, parts: [["ring", "完整框"], ["side", "贝壳卷纹"]] },
  { id: "ruby", name: "鎏金红宝", accent: "#e4ac6c", parts },
  { id: "aurora", name: "极光冰晶", accent: "#a6dfff", parts },
];

export const studioAssets = Object.fromEntries(studioCollections.flatMap((collection) => collection.parts.map(([key, name, role = key]) => {
  const id = `${collection.id}-${key}`;
  const featherRoot = key === "wing" ? (collection.id === "ruby" ? [.84, .64] : [.84, .58]) : null;
  return [id, { id, role, name: `${collection.name}·${name}`, group: collection.id, featherRoot }];
})));

export const studioSlots = [
  { id: "ring", role: "ring", name: "主环", x: 50, y: 51, scale: 83, phase: 0 },
  { id: "left", role: "side", name: "左侧饰", x: 21, y: 53, scale: 45, phase: 0 },
  { id: "right", role: "side", name: "右侧饰", x: 79, y: 53, scale: 45, phase: 0, mirror: true },
  { id: "crown", role: "crown", name: "皇冠", x: 50, y: 17, scale: 29, phase: .08 },
  { id: "gem", role: "gem", name: "底部宝石", x: 50, y: 87, scale: 26, phase: .25 },
];
export const studioLayerOrder = ["left", "right", "ring", "crown", "gem"].map((id) => studioSlots.find((slot) => slot.id === id));

const partMotions = [
  ["still", "不移动"], ["float", "上下移动"], ["breathe", "整体缩放"], ["spin", "来回旋转"],
  ["swing", "小幅摇摆"], ["shake", "左右轻移"], ["bounce", "弹跳回落"],
];
const sideMotions = [partMotions[0], ["flutter", "羽尖柔摆"], ...partMotions.slice(1)];
const partEffects = [["none", "无光效"], ["sweep", "流动反光"], ["shimmer", "宝石闪耀"], ["aurora", "幻彩反光"]];
const ringEffects = [partEffects[0], ...contourMotions, ...partEffects.slice(1)];
const isContour = (type) => contourMotions.some(([id]) => id === type);
export const studioMotionsFor = (slotId) => slotId === "left" || slotId === "right" ? sideMotions : partMotions;
export const studioEffectsFor = (slotId) => slotId === "ring" ? ringEffects : partEffects;

function finishProfile(id, type, strength, detail) {
  const name = contourMotions.find(([key]) => key === type)[1];
  return { id, name, detail, finish: true, actions: { ring: { effect: [type, strength, 1] } } };
}

export const studioProfiles = [
  finishProfile("gold-duet", "duet", 86, "两束金光沿主环两侧流动，在底部汇合。只加光效。"),
  finishProfile("ring-comet", "comet", 78, "一束亮点带着细光尾绕框一周。只加光效。"),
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

export function applyStudioProfile(slot, profile) {
  const action = profile.actions[slot.id];
  if (profile.finish) {
    if (action?.effect) slot.effect = animation(action.effect, profile.id);
    return;
  }
  slot.motion = animation(action?.motion || ["still", 60, 1], profile.id);
  slot.effect = animation(action?.effect || ["none", 65, 1], profile.id);
}

export function studioSlotPreset(slot) {
  const { motion, effect } = slot;
  if (motion.preset === "custom" || effect.preset === "custom") return "custom";
  if (motion.type !== "still" && effect.type !== "none" && motion.preset !== effect.preset) return "custom";
  return effect.type !== "none" ? effect.preset : motion.preset || effect.preset;
}

export function createStudioSlots() {
  return studioSlots.map(({ id, x, y, scale }) => {
    const slot = { id, x, y, scale, angle: 0, asset: id === "ring" ? "sapphire-ring" : null,
      motion: animation(["still", 60, 1]), effect: animation(["none", 65, 1]) };
    applyStudioProfile(slot, studioProfiles[0]);
    return slot;
  });
}

const activeMotion = (slot) => slot.motion.type !== "still" && slot.motion.strength > 0
  && (slot.motion.type !== "flutter" || !!studioAssets[slot.asset]?.featherRoot);
const activeEffect = (slot) => slot.effect.type !== "none" && slot.effect.strength > 0;

export function hasStudioMotion(slots) {
  return slots.some((slot) => slot.asset && (activeMotion(slot) || activeEffect(slot)));
}

export const studioLimits = { x: [0, 100], y: [0, 100], scale: [5, 130], angle: [-180, 180], strength: [0, 100], cycles: [1, 3] };

export function validStudioSlots(slots) {
  const valid = (key, value) => Number.isInteger(value) && value >= studioLimits[key][0] && value <= studioLimits[key][1];
  const channel = (options, value) => options.some(([type]) => type === value?.type) && valid("strength", value.strength) && valid("cycles", value.cycles);
  return Array.isArray(slots) && slots.length === studioSlots.length && slots.some((slot) => slot?.asset) && studioSlots.every((definition, index) => {
    const slot = slots[index];
    return slot?.id === definition.id && (slot.asset === null || (Object.hasOwn(studioAssets, slot.asset) && studioAssets[slot.asset].role === definition.role))
      && ["x", "y", "scale", "angle"].every((key) => valid(key, slot[key]))
      && channel(studioMotionsFor(slot.id), slot.motion) && channel(studioEffectsFor(slot.id), slot.effect);
  });
}

function animationTime(definition, animation, phase) {
  return { turn: (phase * animation.cycles + definition.phase) % 1, intensity: animation.strength / 100 };
}

function studioPose(definition, slot, phase, draft) {
  const { turn, intensity } = animationTime(definition, slot.motion, phase);
  const wave = Math.sin(turn * Math.PI * 2);
  const direction = definition.mirror ? -1 : 1;
  const pose = { x: 0, y: 0, angle: 0, scale: 1, turn, intensity };
  if (draft || !intensity) return pose;
  switch (slot.motion.type) {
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

function position(ctx, size, { slot, definition, pose }) {
  ctx.translate(size * (slot.x / 100 + pose.x), size * (slot.y / 100 + pose.y));
  ctx.rotate(slot.angle * Math.PI / 180 + pose.angle);
  ctx.scale(pose.scale * (definition.mirror ? -1 : 1), pose.scale);
}

export function createStudioRenderer(makeCanvas) {
  const openings = new WeakMap(), feathers = new WeakMap();
  const detail = makeCanvas(1, 1);
  const light = detail.getContext("2d");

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
    const cool = slot.asset.startsWith("aurora-");
    if (slot.effect.type === "shimmer") {
      const anchor = studioAssets[slot.asset].featherRoot || (slot.asset === "sapphire-side" ? [.27, .61] : [.50, .50]);
      const pulse = ((1 - Math.cos(turn * tau)) / 2) ** 7;
      drawSpecularGlint(light, mx + anchor[0] * innerW, my + anchor[1] * innerH, span * .19, pulse * intensity,
        cool ? ["239,253,255", "139,214,255"] : ["255,251,228", "255,186,62"]);
    } else {
      const tinted = slot.effect.type === "aurora";
      const hue = tinted ? (cool ? 200 : 280) + 64 * Math.sin(turn * tau) : cool ? 201 : 42;
      const x = mx + innerW * (tinted ? .5 + .37 * Math.cos(turn * tau) : -.12 + 1.24 * turn);
      const y = my + innerH * (.48 + (tinted ? .36 : .22) * Math.sin(turn * tau));
      const radius = span * (tinted ? .46 : .32);
      const envelope = tinted ? .52 : .73 * Math.min(1, 9 * turn, 9 * (1 - turn));
      const sheen = light.createRadialGradient(x, y, 0, x, y, radius);
      sheen.addColorStop(0, `hsla(${hue},98%,${tinted ? 82 : 95}%,${intensity * envelope})`);
      sheen.addColorStop(.35, `hsla(${hue},96%,76%,${intensity * envelope * .72})`);
      sheen.addColorStop(1, `hsla(${hue},96%,68%,0)`);
      light.fillStyle = sheen;
      light.beginPath();
      light.arc(x, y, radius, 0, tau);
      light.fill();
    }
    light.globalCompositeOperation = "source-over";
    return detail;
  }

  return (ctx, size, slots, images, phase = 0, only = null) => {
    ctx.clearRect(0, 0, size, size);
    ctx.imageSmoothingQuality = "high";
    const pieces = [];
    for (const definition of studioLayerOrder) {
      if (only !== null && definition.id !== only) continue;
      const slot = slots.find(({ id }) => definition.id === id);
      const image = images.get(slot.asset);
      if (!image) continue;
      const scale = size * slot.scale / (100 * Math.max(image.width, image.height));
      pieces.push({ slot, definition, image, width: image.width * scale, height: image.height * scale,
        pose: studioPose(definition, slot, phase, only !== null) });
    }

    function drawPiece(piece) {
      const { slot, definition, pose, width, height } = piece;
      let art = piece.image, mx = 0, my = 0;
      if (only === null && slot.motion.type === "flutter" && activeMotion(slot)) {
        if (!feathers.has(art)) feathers.set(art, makeFeatherFlex(art, studioAssets[slot.asset].featherRoot, makeCanvas));
        const feather = feathers.get(art);
        feather.paint(pose.turn, pose.intensity);
        art = feather.surface;
        mx = width * feather.padding[0];
        my = height * feather.padding[1];
      }
      const glow = only === null && activeEffect(slot) ? animationTime(definition, slot.effect, phase) : null;
      const contour = glow && isContour(slot.effect.type);
      if (glow && !contour) art = litArt(art, width + mx * 2, height + my * 2, [mx, my], slot, glow);
      ctx.save();
      position(ctx, size, piece);
      ctx.drawImage(art, -width / 2 - mx, -height / 2 - my, width + mx * 2, height + my * 2);
      if (contour) drawContourMotion(ctx, width, height, slot.effect.type, glow, slot.asset);
      ctx.restore();
    }

    const rear = pieces.filter(({ definition }) => definition.role === "side");
    if (rear.length) {
      ctx.save();
      const ring = pieces.find(({ definition }) => definition.id === "ring");
      if (ring) {
        if (!openings.has(ring.image)) openings.set(ring.image, readOpening(ring.image, makeCanvas));
        const opening = openings.get(ring.image);
        if (opening) {
          ctx.beginPath();
          ctx.arc(size / 2, size / 2, size * 2, 0, Math.PI * 2);
          ctx.save();
          position(ctx, size, ring);
          for (const [index, [x, y]] of opening.entries()) {
            if (index === 0) ctx.moveTo(x * ring.width, y * ring.height);
            else ctx.lineTo(x * ring.width, y * ring.height);
          }
          ctx.closePath();
          ctx.restore();
          ctx.clip("evenodd");
        }
      }
      rear.forEach(drawPiece);
      ctx.restore();
    }
    for (const piece of pieces) if (piece.definition.role !== "side") drawPiece(piece);
  };
}
