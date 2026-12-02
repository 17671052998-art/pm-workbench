import { applyStudioProfile, createStudioRenderer, createStudioSlots, hasStudioMotion, studioAssets, studioCollections, studioDefaultDuration, studioDurations, studioEffectsFor, studioLimits, studioMotionsFor, studioProfiles, studioSlotPreset, studioSlots } from "./avatar-studio-art.js";
import { plaqueAssets } from "./avatar-plaque-art.js";
import { mountAvatarPlaque, renderAvatarPlaque } from "./avatar-plaque-tool.js";

const libraryURL = new URL("./avatar-library/", document.currentScript.src);
const assetType = "application/x-orbit-avatar-asset";
const profileType = "application/x-orbit-avatar-motion";
const tabs = [["attributes", "属性"], ["library", "素材库"], ["motion", "动效模板"], ["plaque", "文字牌"]];
const geometry = [["x", "水平位置", "%"], ["y", "垂直位置", "%"], ["scale", "零件大小", "%"], ["angle", "旋转角度", "°"]];
const channels = [["motion", "", "运动", "旋转、缩放、位移或羽尖弯动"], ["effect", "Fx", "光效", "流光、反光或宝石闪耀"]];

function renderStudioProfiles(finish) {
  return `<div class="avatar-studio-profiles">${studioProfiles.filter((profile) => Boolean(profile.finish) === finish).map(({ id, name, detail }) => `<div class="avatar-studio-profile" data-studio-profile="${id}">
    <button class="avatar-studio-profile-main" type="button" draggable="true" data-studio-preset="${id}" aria-label="将${name}应用到${finish ? "主环" : "当前槽"}"><strong>${name}</strong><span>${detail}</span></button>
    <button class="btn secondary" data-studio-apply="${id}" type="button" aria-label="将${name}一键应用到${finish ? "主环光效" : "全部槽位"}">一键应用</button>
  </div>`).join("")}</div>`;
}

export function renderAvatarStudio() {
  return `<section id="avatarStudioSettings" class="avatar-studio" aria-labelledby="avatarStudioTitle">
    <div class="avatar-studio-heading">
      <div><span class="avatar-studio-kicker">零件工作室</span><h3 id="avatarStudioTitle">搭配你的专属头像框</h3></div>
      <button id="avatarStudioShowMotion" class="btn primary" type="button">选择动效模板</button>
    </div>
    <div class="avatar-studio-help"><p class="tool-hint">完整框可直接用；左右侧饰在主环背后，可留空。</p><span id="avatarStudioCount" class="avatar-studio-count"></span></div>
    <div class="avatar-studio-slots" role="group" aria-label="头像框素材槽">
      ${studioSlots.map(({ id, name }) => `<button type="button" class="avatar-studio-slot" data-studio-slot="${id}" aria-pressed="${id === 'ring'}">
        <span class="avatar-studio-icon" aria-hidden="true"><img alt="" hidden><span>＋</span></span><strong>${name}</strong><small></small>
      </button>`).join("")}
    </div>
    <div class="avatar-studio-tabs" role="group" aria-label="右侧编辑面板">
      ${tabs.map(([id, label], i) => `<button type="button" data-studio-tab="${id}" aria-pressed="${i === 0}" aria-controls="avatarStudio-${id}">${label}</button>`).join("")}
    </div>
    <div id="avatarStudio-attributes" class="avatar-studio-pane">
      <div class="avatar-studio-selection"><strong id="avatarStudioSelected"></strong><span id="avatarStudioState" class="avatar-studio-state"></span></div>
      <p id="avatarStudioAssetName" class="tool-hint"></p>
      <div class="avatar-studio-channels">${channels.map(([, prefix, label, detail]) => `<fieldset class="avatar-studio-channel">
        <legend>${label}</legend><p class="tool-hint">${detail}</p>
        <div class="avatar-studio-fields">
          <label>${label}类型<select id="avatarStudio${prefix}Type"></select></label>
          <label>一轮内重复<select id="avatarStudio${prefix}Cycles"><option value="1">1 次</option><option value="2">2 次</option><option value="3">3 次</option></select></label>
          <label class="avatar-studio-range">${label}强度 <output id="avatarStudio${prefix}StrengthValue" for="avatarStudio${prefix}Strength"></output><input id="avatarStudio${prefix}Strength" type="range" min="0" max="100" step="1"></label>
        </div>
      </fieldset>`).join("")}</div>
      <p id="avatarStudioFlexHint" class="tool-hint" hidden></p>
      <div class="avatar-studio-actions">
        <label>套用动效<select id="avatarStudioQuick"></select></label>
        <button id="avatarStudioRemove" class="btn secondary" type="button">清空素材</button>
      </div>
      <details class="avatar-studio-placement"><summary>调整零件位置、大小和角度</summary>
        <div class="avatar-studio-fields">${geometry.map(([key, name, unit]) => `<label>${name}（${unit}）<input data-studio-geometry="${key}" type="number" min="${studioLimits[key][0]}" max="${studioLimits[key][1]}" step="1"></label>`).join("")}</div>
        <button id="avatarStudioResetPose" class="avatar-reset" type="button">恢复默认位置</button>
      </details>
    </div>
    <div id="avatarStudio-library" class="avatar-studio-pane" hidden>
      <div class="avatar-studio-selection"><strong>豪华素材库</strong><label class="avatar-studio-filter">系列 <select id="avatarStudioFilter"><option value="all">全部</option>${studioCollections.map(({ id, name }) => `<option value="${id}">${name}</option>`).join("")}</select></label></div>
      ${studioCollections.map(({ id, name, accent, complete }) => `<section class="avatar-studio-collection" data-studio-collection="${id}" style="--collection-accent:${accent}">
        <div class="avatar-studio-collection-head"><h4>${name}</h4><button class="avatar-reset" data-studio-set="${id}" type="button">${complete ? "仅使用完整框" : "使用整套素材"}</button></div>
        <div class="avatar-studio-assets">${Object.values(studioAssets).filter((asset) => asset.group === id).map((asset) => `<button class="avatar-studio-asset" data-studio-asset="${asset.id}" draggable="true" type="button" aria-label="添加${asset.name}"><span><img alt="" draggable="false"></span><strong>${asset.name.split("·")[1]}</strong></button>`).join("")}</div>
      </section>`).join("")}
    </div>
    <div id="avatarStudio-motion" class="avatar-studio-pane" hidden>
      <p class="tool-hint">下方三套只改主环光效，不影响运动。组合模板会一起设置运动和光效。</p>
      ${renderStudioProfiles(true)}
      <details class="avatar-studio-placement"><summary>组合模板：羽尖柔摆、呼吸、反光等</summary>${renderStudioProfiles(false)}</details>
    </div>
    ${renderAvatarPlaque()}
    <div class="avatar-studio-footer"><label>一轮时长 <select id="avatarStudioDuration">${studioDurations.map((seconds) => `<option value="${seconds}" ${seconds === studioDefaultDuration ? "selected" : ""}>${seconds} 秒</option>`).join("")}</select></label><button type="button" id="avatarStudioRetry" class="avatar-reset" hidden>重试加载素材</button></div>
    <p id="avatarStudioNotice" class="tool-status" role="status" hidden></p>
  </section>`;
}

export function mountAvatarStudio(root, on, changed) {
  const $ = (id) => root.querySelector(`#avatarStudio${id}`);
  const stage = root.querySelector("#avatarStage");
  const stageCanvas = root.querySelector("#avatarPreview");
  const slotsUI = [...root.querySelectorAll("[data-studio-slot]")];
  const assetUI = [...root.querySelectorAll("[data-studio-asset]")];
  const profilesUI = [...root.querySelectorAll("[data-studio-profile]")];
  const geometryUI = [...root.querySelectorAll("[data-studio-geometry]")];
  const tabsUI = [...root.querySelectorAll("[data-studio-tab]")];
  const slots = createStudioSlots();
  const images = new Map(), blobs = new Map();
  const imageIds = [...Object.keys(studioAssets), ...plaqueAssets];
  const plaque = mountAvatarPlaque(root, on, images, libraryURL, changed);
  const render = createStudioRenderer((w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h }));
  let selected = "ring", active = false, started = false, loading = null;

  const findSlot = (id = selected) => slots.find((slot) => slot.id === id);
  const findDefinition = (id = selected) => studioSlots.find((slot) => slot.id === id);
  const findProfile = (id) => studioProfiles.find((profile) => profile.id === id);
  const presetName = (preset) => preset === "custom" ? "自定义" : findProfile(preset)?.name || "未套用模板";
  const imageURL = (id) => new URL(`${id}.webp`, libraryURL).href;
  function notice(message, error = false) {
    $("Notice").hidden = !message;
    $("Notice").textContent = message;
    $("Notice").classList.toggle("is-error", error);
  }

  function sync() {
    const slot = findSlot();
    $("Count").textContent = `${slots.filter(({ asset }) => asset).length} / ${slots.length} 个零件`;
    $("Selected").textContent = findDefinition().name;
    const preset = studioSlotPreset(slot);
    $("State").textContent = presetName(preset);
    $("State").dataset.custom = String(preset === "custom");
    $("AssetName").textContent = slot.asset ? studioAssets[slot.asset].name : "槽位为空，添加素材后会应用当前动效。";
    const motionSelect = $("Type");
    if (motionSelect.dataset.slot !== slot.id) {
      motionSelect.replaceChildren(...studioMotionsFor(slot.id).map(([id, label]) => new Option(label, id)));
      $("FxType").replaceChildren(...studioEffectsFor(slot.id).map(([id, label]) => new Option(label, id)));
      $("Quick").replaceChildren(new Option("选择模板", ""), ...studioProfiles.filter(({ finish }) => !finish || slot.id === "ring").map(({ id, name }) => new Option(name, id)));
      motionSelect.dataset.slot = slot.id;
    }
    for (const [channel, prefix] of channels) {
      const values = slot[channel];
      $(`${prefix}Type`).value = values.type;
      $(`${prefix}Strength`).value = values.strength;
      $(`${prefix}StrengthValue`).value = `${values.strength}%`;
      $(`${prefix}Cycles`).value = values.cycles;
      $(`${prefix}Cycles`).disabled = $(`${prefix}Strength`).disabled = ["still", "none"].includes(values.type);
    }
    $("FlexHint").hidden = slot.motion.type !== "flutter";
    $("FlexHint").textContent = slot.asset && !studioAssets[slot.asset].featherRoot
      ? "羽尖柔摆只适用于羽饰，当前素材不会弯动，光效仍可正常使用。"
      : "羽根保持固定，弯动从内侧传到羽尖。";
    $("Quick").value = [...$("Quick").options].some(({ value }) => value === preset) ? preset : "";
    $("Remove").disabled = slot.asset === null;
    for (const field of geometryUI) field.value = slot[field.dataset.studioGeometry];
    for (const button of slotsUI) {
      const item = findSlot(button.dataset.studioSlot);
      const img = button.querySelector("img");
      button.setAttribute("aria-pressed", String(item === slot));
      button.querySelector("small").textContent = item.asset ? presetName(studioSlotPreset(item)) : "可选 · 空槽";
      img.hidden = !item.asset || !started;
      if (!img.hidden && img.src !== imageURL(item.asset)) img.src = imageURL(item.asset);
      button.querySelector(".avatar-studio-icon > span").hidden = !img.hidden;
    }
    for (const card of profilesUI) {
      const profile = findProfile(card.dataset.studioProfile);
      card.dataset.active = String(profile.finish ? findSlot("ring").effect.preset === profile.id : slots.every((slot) => studioSlotPreset(slot) === profile.id));
    }
  }

  function switchTab(id) {
    if (id === "plaque") plaque.open();
    for (const tab of tabsUI) {
      const current = tab.dataset.studioTab;
      tab.setAttribute("aria-pressed", String(current === id));
      $(`-${current}`).hidden = current !== id;
    }
  }

  function edit(message) {
    sync();
    if (message) notice(message);
    changed();
  }

  function place(assetId, slotId) {
    const asset = Object.hasOwn(studioAssets, assetId) && studioAssets[assetId];
    const definition = findDefinition(slotId);
    if (!asset || !definition) return;
    if (asset.role !== definition.role) return notice(`「${asset.name}」不能放入${definition.name}槽。请拖到同类槽，或点素材自动放入。`, true);
    findSlot(slotId).asset = assetId;
    selected = slotId;
    edit(`已替换${definition.name}，保留原有动效。`);
  }

  function autoPlace(assetId, x = null) {
    if (!Object.hasOwn(studioAssets, assetId)) return;
    const { role } = studioAssets[assetId];
    const id = role === "side" && x !== null ? (x < .5 ? "left" : "right")
      : findDefinition().role === role ? selected : studioSlots.find((slot) => slot.role === role).id;
    place(assetId, id);
  }

  function applyProfile(id, slotId) {
    const profile = findProfile(id);
    if (!profile) return;
    if (profile.finish) {
      if (slotId && slotId !== "ring") return notice(`「${profile.name}」是主环光效，请拖到主环。`, true);
      selected = "ring";
      applyStudioProfile(findSlot(), profile);
      return edit(`已套用主环光效「${profile.name}」，保留原有运动。`);
    }
    if (slotId) {
      selected = slotId;
      applyStudioProfile(findSlot(), profile);
      edit(`已为${findDefinition(slotId).name}套用「${profile.name}」。`);
    } else {
      for (const slot of slots) applyStudioProfile(slot, profile);
      edit(`已为全部五个槽位套用「${profile.name}」。`);
    }
  }

  function drag(button, type, id) {
    on(button, "dragstart", ({ dataTransfer }) => {
      dataTransfer.effectAllowed = "copy";
      dataTransfer.setData(type, id);
    });
  }
  function dropOn(element, action) {
    on(element, "dragover", (event) => {
      if (!active || !Array.from(event.dataTransfer?.types || []).some((type) => type === assetType || type === profileType)) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = "copy";
      element.dataset.dropActive = "true";
    });
    on(element, "dragleave", (event) => { if (!element.contains(event.relatedTarget)) delete element.dataset.dropActive; });
    on(element, "drop", (event) => {
      delete element.dataset.dropActive;
      if (!active) return;
      const asset = event.dataTransfer.getData(assetType), profile = event.dataTransfer.getData(profileType);
      if (!asset && !profile) return;
      event.preventDefault();
      action(asset, profile, event);
    });
  }
  for (const button of slotsUI) {
    const id = button.dataset.studioSlot;
    on(button, "click", () => { selected = id; sync(); switchTab("attributes"); });
    dropOn(button, (asset, profile) => asset ? place(asset, id) : applyProfile(profile, id));
  }
  dropOn(stage, (asset, profile, event) => {
    if (!asset) return applyProfile(profile, selected);
    const rect = stageCanvas.getBoundingClientRect();
    autoPlace(asset, (event.clientX - rect.left) / rect.width);
  });
  for (const button of tabsUI) on(button, "click", () => switchTab(button.dataset.studioTab));
  on($("ShowMotion"), "click", () => {
    switchTab("motion");
    root.querySelector('[data-studio-tab="motion"]').focus();
  });
  for (const button of assetUI) {
    const id = button.dataset.studioAsset;
    drag(button, assetType, id);
    on(button, "click", () => autoPlace(id));
  }
  for (const button of root.querySelectorAll("[data-studio-set]")) on(button, "click", () => {
    const group = studioCollections.find(({ id }) => id === button.dataset.studioSet);
    const assets = Object.values(studioAssets).filter(({ group: id }) => id === group.id);
    for (const slot of slots) slot.asset = group.complete && slot.id !== "ring" ? null : assets.find((asset) => asset.role === findDefinition(slot.id).role)?.id || null;
    edit(group.complete ? `已使用「${group.name}」完整框，清空外加装饰并保留槽位动效。` : `已使用「${group.name}」整套素材，保留各槽位的动效。`);
  });
  for (const button of root.querySelectorAll("[data-studio-preset]")) {
    const id = button.dataset.studioPreset;
    drag(button, profileType, id);
    on(button, "click", () => applyProfile(id, findProfile(id).finish ? "ring" : selected));
  }
  for (const button of root.querySelectorAll("[data-studio-apply]")) on(button, "click", () => applyProfile(button.dataset.studioApply));
  on($("Filter"), "change", (event) => {
    for (const group of root.querySelectorAll("[data-studio-collection]")) group.hidden = !["all", group.dataset.studioCollection].includes(event.target.value);
  });
  on($("Quick"), "change", (event) => applyProfile(event.target.value, selected));
  for (const [channel, prefix] of channels) {
    for (const [id, field, event] of [["Type", "type", "change"], ["Cycles", "cycles", "change"], ["Strength", "strength", "input"]]) {
      on($(`${prefix}${id}`), event, ({ target }) => {
        const value = field === "type" ? target.value : Number(target.value);
        const values = findSlot()[channel];
        if (values[field] === value) return;
        Object.assign(values, { [field]: value, preset: "custom" });
        edit();
      });
    }
  }
  for (const field of geometryUI) on(field, "change", () => {
    const key = field.dataset.studioGeometry;
    const [min, max] = studioLimits[key];
    if (Number.isFinite(field.valueAsNumber)) findSlot()[key] = Math.min(max, Math.max(min, Math.round(field.valueAsNumber)));
    edit();
  });
  on($("ResetPose"), "click", () => {
    const { x, y, scale } = findDefinition();
    Object.assign(findSlot(), { x, y, scale, angle: 0 });
    edit();
  });
  on($("Remove"), "click", () => {
    findSlot().asset = null;
    edit(`已清空${findDefinition().name}，动效设置已保留。`);
  });
  on($("Duration"), "change", changed);

  async function load() {
    if (loading || images.size === imageIds.length) return;
    $("Retry").hidden = true;
    notice("正在加载透明零件…");
    loading = Promise.allSettled(imageIds.filter((id) => !images.has(id)).map(async (id) => {
      const response = await fetch(imageURL(id));
      if (!response.ok) throw new Error("素材未加载");
      const blob = await response.blob();
      const bitmap = await createImageBitmap(blob);
      blobs.set(id, blob);
      images.set(id, bitmap);
    }));
    await loading;
    loading = null;
    const incomplete = images.size !== imageIds.length;
    $("Retry").hidden = !incomplete;
    notice(incomplete ? "部分素材未加载。可以重试，或替换未加载的零件。" : "", incomplete);
    plaque.refresh();
    changed();
  }
  on($("Retry"), "click", load);

  return {
    open() {
      active = true;
      if (!started) for (const button of assetUI) button.querySelector("img").src = imageURL(button.dataset.studioAsset);
      started = true;
      sync();
      load();
    },
    leave() {
      active = false;
      for (const node of [stage, ...slotsUI]) delete node.dataset.dropActive;
    },
    moving: () => hasStudioMotion(slots),
    duration: () => Number($("Duration").value),
    ready: () => slots.some(({ asset }) => asset) && slots.every(({ asset }) => !asset || images.has(asset)) && plaque.ready(),
    paint(ctx, size, phase) { render(ctx, size, slots, images, phase); plaque.paint(ctx, size); },
    payload: () => ({ slots, plaque: plaque.payload(), assets: Object.fromEntries([...new Set(slots.map(({ asset }) => asset).filter(Boolean))].map((id) => [id, blobs.get(id)])) }),
  };
}
