import { avatarDurations } from "./avatar-frame-art.js";
import { contourMotions, drawContourMotion } from "./avatar-contour-motion.js";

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
  return [id, { id, role, name: `${collection.name}·${name}`, group: collection.id }];
})));

// Array order is also back-to-front drawing order and ZIP numbering.
export const studioSlots = [
  { id: "ring", role: "ring", name: "主环", x: 50, y: 51, scale: 83, phase: 0 },
  { id: "left", role: "side", name: "左侧饰", x: 21, y: 53, scale: 45, phase: 0 },
  { id: "right", role: "side", name: "右侧饰", x: 79, y: 53, scale: 45, phase: 0, mirror: true },
  { id: "crown", role: "crown", name: "皇冠", x: 50, y: 17, scale: 29, phase: .08 },
  { id: "gem", role: "gem", name: "底部宝石", x: 50, y: 87, scale: 26, phase: .25 },
];

const partMotions = [
  ["still", "静止"], ["sweep", "流光扫过"], ["shimmer", "局部闪耀"], ["aurora", "极光变色"],
  ["breathe", "呼吸缩放"], ["float", "上下漂浮"], ["swing", "左右摇摆"], ["shake", "快速晃动"],
  ["flutter", "羽翼扇动"], ["bounce", "弹跳回落"],
];
export const studioMotionsFor = (slotId) => slotId === "ring" ? [...contourMotions, ...partMotions] : partMotions;

function finishProfile(id, type, strength, detail) {
  const name = contourMotions.find(([key]) => key === type)[1];
  return { id, name, detail, finish: true, actions: Object.fromEntries(studioSlots.map(({ id: slotId }) =>
    [slotId, slotId === "ring" ? [type, strength, 1] : ["still", 0, 1]])) };
}

export const studioProfiles = [
  finishProfile("gold-duet", "duet", 86, "两束金光从顶部绕两侧流动，在底部汇合。框体不动。"),
  finishProfile("ring-comet", "comet", 78, "一束亮点拖着细光尾绕框一周。框体不动。"),
  finishProfile("jewel-glints", "jewels", 86, "四处宝石依次闪出高光，不移动框体。"),
  { id: "coronation", name: "加冕流光", detail: "主环扫光 · 皇冠摇摆 · 羽饰舒展 · 宝石闪耀", actions: {
    ring: ["sweep", 66, 1], left: ["flutter", 58, 1], right: ["flutter", 58, 1], crown: ["swing", 55, 1], gem: ["shimmer", 74, 2],
  } },
  { id: "aurora", name: "极光振翼", detail: "主环变色 · 皇冠漂浮 · 快速振翼 · 宝石呼吸", actions: {
    ring: ["aurora", 68, 1], left: ["flutter", 82, 2], right: ["flutter", 82, 2], crown: ["float", 65, 1], gem: ["breathe", 58, 2],
  } },
  { id: "starlight", name: "星耀呼吸", detail: "主环轻呼吸 · 皇冠闪耀 · 羽饰摇摆 · 宝石漂浮", actions: {
    ring: ["breathe", 50, 1], left: ["swing", 48, 1], right: ["swing", 48, 1], crown: ["shimmer", 74, 2], gem: ["float", 53, 1],
  } },
  { id: "celebration", name: "登场庆典", detail: "主环连扫 · 皇冠弹跳 · 羽饰晃动 · 宝石闪耀", actions: {
    ring: ["sweep", 84, 2], left: ["shake", 60, 2], right: ["shake", 60, 2], crown: ["bounce", 75, 1], gem: ["shimmer", 86, 3],
  } },
];

export function studioPresetMotion(profile, slotId) {
  const [type, strength, cycles] = profile.actions[slotId];
  return { type, strength, cycles, preset: profile.id };
}

export function createStudioSlots() {
  return studioSlots.map(({ id, x, y, scale }) => ({ id, x, y, scale, angle: 0, asset: id === "ring" ? "sapphire-ring" : null, motion: studioPresetMotion(studioProfiles[0], id) }));
}

export function hasStudioMotion(slots) {
  return slots.some(({ asset, motion }) => asset && motion.type !== "still" && motion.strength > 0);
}

export const studioLimits = { x: [0, 100], y: [0, 100], scale: [5, 130], angle: [-180, 180], strength: [0, 100], cycles: [1, 3] };

export function validStudioSlots(slots) {
  const valid = (key, value) => Number.isInteger(value) && value >= studioLimits[key][0] && value <= studioLimits[key][1];
  return Array.isArray(slots) && slots.length === studioSlots.length && slots.some((slot) => slot?.asset) && studioSlots.every((definition, index) => {
    const slot = slots[index];
    return slot?.id === definition.id && (slot.asset === null || (Object.hasOwn(studioAssets, slot.asset) && studioAssets[slot.asset].role === definition.role))
      && ["x", "y", "scale", "angle"].every((key) => valid(key, slot[key]))
      && studioMotionsFor(slot.id).some(([type]) => type === slot.motion?.type)
      && valid("strength", slot.motion.strength) && valid("cycles", slot.motion.cycles);
  });
}

function studioPose(definition, motion, phase) {
  const turn = (phase * motion.cycles + definition.phase) % 1;
  const wave = Math.sin(turn * Math.PI * 2);
  const intensity = motion.strength / 100;
  const direction = definition.mirror ? -1 : 1;
  const pose = { x: 0, y: 0, angle: 0, scaleX: 1, scaleY: 1, turn, intensity };
  switch (motion.type) {
    case "breathe": pose.scaleX = pose.scaleY = 1 + wave * .055 * intensity; break;
    case "float": pose.y = wave * .027 * intensity; break;
    case "swing": pose.angle = wave * .22 * intensity * direction; break;
    case "shake": pose.x = Math.sin(turn * Math.PI * 6) * .018 * intensity * direction; pose.angle = wave * .12 * intensity * direction; break;
    case "flutter": pose.scaleX = 1 - (.5 - wave * .5) * .26 * intensity; pose.angle = wave * .25 * intensity * direction; break;
    case "bounce": pose.y = -(Math.sin(turn * Math.PI) ** 2) * .04 * intensity; break;
  }
  return pose;
}

export function createStudioRenderer(makeCanvas) {
  const detail = makeCanvas(1, 1);
  const light = detail.getContext("2d");
  const litArt = (image, width, height, type, { turn, intensity }) => {
    const w = Math.ceil(width), h = Math.ceil(height);
    if (detail.width !== w) detail.width = w;
    if (detail.height !== h) detail.height = h;
    light.clearRect(0, 0, w, h);
    light.imageSmoothingQuality = "high";
    light.drawImage(image, 0, 0, w, h);
    light.globalCompositeOperation = "source-atop";
    if (type === "sweep") {
      const offset = turn * 2.2 - .6;
      const beam = light.createLinearGradient((offset - .32) * w, .28 * h, (offset + .32) * w, .71 * h);
      beam.addColorStop(0, "transparent");
      beam.addColorStop(.5, `rgba(255,246,204,${.76 * intensity * Math.min(1, turn * 12, (1 - turn) * 12)})`);
      beam.addColorStop(1, "transparent");
      light.fillStyle = beam;
    } else if (type === "shimmer") {
      const flash = Math.pow((1 + Math.cos(turn * Math.PI * 2)) / 2, 7);
      light.fillStyle = `rgba(255,249,212,${.82 * flash * intensity})`;
    } else {
      const beam = light.createLinearGradient(0, 0, w, h);
      const hue = 195 + 60 * Math.sin(turn * Math.PI * 2);
      beam.addColorStop(0, `hsla(${hue},96%,73%,${.6 * intensity})`);
      beam.addColorStop(.5, "transparent");
      beam.addColorStop(1, `hsla(${hue + 85},96%,75%,${.54 * intensity})`);
      light.fillStyle = beam;
    }
    light.fillRect(0, 0, w, h);
    light.globalCompositeOperation = "source-over";
    return detail;
  };

  return (ctx, size, slots, images, phase = 0, only = null) => {
    ctx.clearRect(0, 0, size, size);
    ctx.imageSmoothingQuality = "high";
    let contour;
    for (const [index, slot] of slots.entries()) {
      if (only !== null && slot.id !== only) continue;
      const image = images.get(slot.asset);
      if (!image) continue;
      const definition = studioSlots[index];
      const view = studioPose(definition, only === null ? slot.motion : { type: "still", strength: 0, cycles: 1 }, phase);
      const sourceScale = size * slot.scale / (100 * Math.max(image.width, image.height));
      const width = image.width * sourceScale, height = image.height * sourceScale;
      if (view.intensity && slot.id === "ring" && contourMotions.some(([type]) => type === slot.motion.type)) contour = { slot, width, height, view };
      const art = view.intensity && ["sweep", "shimmer", "aurora"].includes(slot.motion.type) ? litArt(image, width, height, slot.motion.type, view) : image;
      ctx.save();
      ctx.translate(size * (slot.x / 100 + view.x), size * (slot.y / 100 + view.y));
      ctx.rotate(slot.angle * Math.PI / 180 + view.angle);
      ctx.scale(view.scaleX * (definition.mirror ? -1 : 1), view.scaleY);
      ctx.drawImage(art, -width / 2, -height / 2, width, height);
      ctx.restore();
    }
    if (contour) {
      const { slot, width, height, view } = contour;
      ctx.save();
      ctx.translate(size * slot.x / 100, size * slot.y / 100);
      ctx.rotate(slot.angle * Math.PI / 180);
      drawContourMotion(ctx, width, height, slot.motion.type, view, slot.asset);
      ctx.restore();
    }
  };
}
