import { applyStudioProfile, createStudioLayer, createStudioLayers, createStudioRenderer, defaultLayerPose, hasStudioMotion, studioAsset, studioAssets, studioCollections, studioDecorationFor, studioDefaultDuration, studioDurations, studioEffectsFor, studioImageKey, studioImportAsset, studioKitOrder, studioLimits, studioMaxLayers, studioMotionsFor, studioProfiles, studioSlotPreset, studioTextAsset, visibleStudioLayer } from "./avatar-studio-art.js";
import { createLetteringRenderer, letteringTexture, plaqueTextures } from "./avatar-plaque-art.js";
import { mountAvatarPlaque, renderAvatarPlaque } from "./avatar-plaque-tool.js";
import { decorationMoves } from "./avatar-decorations.js";
import { mountDecorationControls, paintDecorationThumb, renderDecorationControls, renderEffectAssets } from "./avatar-decoration-tool.js";

const libraryURL = new URL("./avatar-library/", document.currentScript.src);
const assetType = "application/x-orbit-avatar-asset";
const profileType = "application/x-orbit-avatar-motion";
const layerType = "application/x-orbit-avatar-layer";
const tabs = [["attributes", "属性"], ["library", "素材库"], ["motion", "动效模板"], ["plaque", "文字牌"]];
const fields = [["x", "水平位置", "%"], ["y", "垂直位置", "%"], ["scale", "宽度／大小", "%"], ["angle", "旋转", "°"], ["opacity", "不透明度", "%"]];
const channels = [["motion", "", "运动"], ["effect", "Fx", "光效"]];
const kitNames = { left: "左侧饰", right: "右侧饰", ring: "主环", crown: "皇冠", gem: "底部宝石" };
const eye = (hidden) => `<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 10s2.7-5 8-5 8 5 8 5-2.7 5-8 5-8-5-8-5Z"/><circle cx="10" cy="10" r="2"/>${hidden ? '<path d="m3 3 14 14" stroke-linecap="round"/>' : ''}</svg>`;
const makeCanvas = (width, height) => Object.assign(document.createElement("canvas"), { width, height });

function renderStudioProfiles(finish) {
  return `<div class="avatar-studio-profiles">${studioProfiles.filter((profile) => Boolean(profile.finish) === finish).map(({ id, name, detail }) => `<div class="avatar-studio-profile" data-studio-profile="${id}">
    <button class="avatar-studio-profile-main" type="button" draggable="true" data-studio-preset="${id}" aria-label="将${name}应用到${finish ? "主环" : "当前图层"}"><strong>${name}</strong><span>${detail}</span></button>
    <button class="btn secondary" data-studio-apply="${id}" type="button">一键应用</button>
  </div>`).join("")}</div>`;
}

export function renderAvatarStudio() {
  return `<section id="avatarStudioSettings" class="avatar-studio" aria-labelledby="avatarStudioTitle">
    <div class="avatar-studio-heading">
      <div><span class="avatar-studio-kicker">头像框工作室</span><h3 id="avatarStudioTitle">图层编辑</h3></div>
      <button id="avatarStudioShowLibrary" class="btn primary" type="button">＋ 添加素材</button>
    </div>
    <div class="avatar-studio-help"><p class="tool-hint">上方图层在前。可拖动列表排序，也可在画板上拖动元素。</p><span id="avatarStudioCount" class="avatar-studio-count"></span></div>
    <div class="avatar-layer-panel">
      <div class="avatar-layer-tools" role="group" aria-label="图层操作">
        <button id="avatarStudioUp" type="button" aria-label="上移一层">↑ 上移</button><button id="avatarStudioDown" type="button" aria-label="下移一层">↓ 下移</button>
        <button id="avatarStudioDuplicate" type="button">复制</button><button id="avatarStudioRemove" type="button">删除</button>
        <button id="avatarStudioImport" type="button">导入图片</button>
        <button id="avatarStudioShowDecorations" type="button">＋ 特效装饰</button>
        <input id="avatarStudioFile" type="file" class="tool-file-input" accept="image/png,image/webp,image/jpeg" tabindex="-1" aria-label="导入图层图片">
      </div>
      <ul id="avatarStudioLayers" class="avatar-layer-list" aria-label="头像框图层，由前到后"></ul>
      <p id="avatarStudioEmptyLayers" class="tool-hint" hidden>画板还没有图层。点击「添加素材」或「文字牌」开始制作。</p>
    </div>
    <div class="avatar-studio-tabs" role="group" aria-label="右侧编辑面板">
      ${tabs.map(([id, label], i) => `<button type="button" data-studio-tab="${id}" aria-pressed="${i === 0}" aria-controls="avatarStudio-${id}">${label}</button>`).join("")}
    </div>
    <div id="avatarStudio-attributes" class="avatar-studio-pane">
      <p id="avatarStudioEmptySelection" class="tool-hint" hidden>选中一个图层后可调整位置、运动和光效。</p>
      <div id="avatarStudioInspector">
        <div class="avatar-studio-selection"><strong id="avatarStudioSelected"></strong><span id="avatarStudioState" class="avatar-studio-state"></span></div>
        <div class="avatar-layer-meta"><label>图层名称 <input id="avatarStudioName" type="text" maxlength="40" autocomplete="off"></label><button id="avatarStudioEditText" class="avatar-reset" type="button" hidden>编辑文字和材质</button></div>
        <div class="avatar-studio-channels">${renderDecorationControls()}${channels.map(([, prefix, label]) => `<fieldset class="avatar-studio-channel" data-studio-channel="${prefix || "motion"}">
          <legend>${label}</legend>
          <div class="avatar-studio-fields">
            <label>${label}类型<select id="avatarStudio${prefix}Type"></select></label>
            <label>一轮内重复<select id="avatarStudio${prefix}Cycles"><option value="1">1 次</option><option value="2">2 次</option><option value="3">3 次</option></select></label>
            <label class="avatar-studio-range">${label}强度 <output id="avatarStudio${prefix}StrengthValue" for="avatarStudio${prefix}Strength"></output><input id="avatarStudio${prefix}Strength" type="range" min="0" max="100" step="1"></label>
          </div>
        </fieldset>`).join("")}</div>
        <div class="avatar-studio-actions"><label>套用模板<select id="avatarStudioQuick"></select></label><button id="avatarStudioShowMotion" class="avatar-reset" type="button">浏览动效模板</button></div>
        <details class="avatar-studio-placement"><summary>位置、大小、旋转和不透明度</summary>
          <div class="avatar-studio-fields">${fields.map(([key, name, unit]) => `<label>${name}（${unit}）<input data-studio-geometry="${key}" type="number" min="${studioLimits[key][0]}" max="${studioLimits[key][1]}" step="1"></label>`).join("")}</div>
          <div class="avatar-studio-actions"><label><input id="avatarStudioMirror" type="checkbox"> 水平镜像</label><button id="avatarStudioResetPose" class="avatar-reset" type="button">恢复位置</button></div>
        </details>
      </div>
    </div>
    <div id="avatarStudio-library" class="avatar-studio-pane" hidden>
      <div class="avatar-studio-selection"><strong>豪华素材库</strong><label class="avatar-studio-filter">系列 <select id="avatarStudioFilter"><option value="all">全部</option>${studioCollections.map(({ id, name }) => `<option value="${id}">${name}</option>`).join("")}</select></label></div>
      <p class="tool-hint">点击素材添加新图层，或拖到画板上指定位置。可以重复添加同一素材。</p>
      ${studioCollections.map(({ id, name, accent, complete, parts }) => `<section class="avatar-studio-collection" data-studio-collection="${id}" style="--collection-accent:${accent}">
        <div class="avatar-studio-collection-head"><h4>${name}</h4>${parts ? `<button class="avatar-reset" data-studio-set="${id}" type="button">${complete ? "换成完整框" : "应用整套"}</button>` : ''}</div>
        ${id === "decorations" ? renderEffectAssets() : `<div class="avatar-studio-assets">${Object.values(studioAssets).filter((asset) => asset.group === id).map((asset) => `<button class="avatar-studio-asset" data-studio-asset="${asset.id}" draggable="true" type="button" aria-label="添加${asset.series}${asset.name}"><span><img alt="" draggable="false"></span><strong>${asset.name}</strong></button>`).join("")}</div>`}
      </section>`).join("")}
    </div>
    <div id="avatarStudio-motion" class="avatar-studio-pane" hidden>
      <p class="tool-hint">流光模板只改主环光效，组合模板可应用于框体和饰件。也可拖到对应图层。</p>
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
  const canvas = root.querySelector("#avatarPreview"), stage = root.querySelector("#avatarStage"), outline = $("Outline");
  const board = stage.closest(".avatar-preview-col");
  const list = $("Layers"), rows = new Map();
  const assetUI = [...root.querySelectorAll("[data-studio-asset]")];
  const profilesUI = [...root.querySelectorAll("[data-studio-profile]")];
  const geometry = [...root.querySelectorAll("[data-studio-geometry]")];
  const tabsUI = [...root.querySelectorAll("[data-studio-tab]")];
  const images = new Map(), blobs = new Map();
  const libraryArt = new Set(Object.values(studioAssets).map(({ id, decoration }) => decoration?.sheet || id));
  const imageIds = [...libraryArt, ...plaqueTextures];
  const render = createStudioRenderer(makeCanvas), createText = createLetteringRenderer(makeCanvas);
  const layers = createStudioLayers();
  let selected = "ring", nextId = 0, active = false, loading, loadedThumbs = false, showOutline = false;
  let lastPieces = [], pointer = null, importer = 0;
  const find = (id = selected) => layers.find((layer) => layer.id === id);
  const idFor = () => `layer-${++nextId}`;
  const findProfile = (id) => studioProfiles.find((profile) => profile.id === id);
  const duration = () => Number($("Duration").value);
  const presetName = (preset) => preset === "custom" ? "自定义" : findProfile(preset)?.name || "未套用模板";
  const imageURL = (id) => new URL(`${id}.webp`, libraryURL).href;
  const paintThumb = (tile, spec, state) => paintDecorationThumb(tile, render.paintDecoration, images.get(spec.sheet), spec, state);
  const syncDecoration = mountDecorationControls(root, on, find, studioDecorationFor, () => edit());
  const plaque = mountAvatarPlaque(root, on, libraryURL, {
    selectedLayer: find, selectStyle: choosePlaque, addText, canAlign: (layer) => Boolean(findPlate(layer)), align: alignText,
    changed(layer) { refreshText(layer); edit(); },
  });

  function notice(message, error = false) {
    $("Notice").hidden = !message;
    $("Notice").textContent = message;
    $("Notice").classList.toggle("is-error", error);
  }

  function canAdd(count = 1) {
    if (layers.length + count <= studioMaxLayers) return true;
    notice(`最多 ${studioMaxLayers} 层，请先删除不用的图层。`, true);
    return false;
  }

  function refreshText(layer) {
    const image = createText(layer.lettering, images);
    if (image) images.set(studioImageKey(layer), image);
    else images.delete(studioImageKey(layer));
  }

  function syncRows() {
    for (const [id, row] of rows) if (!find(id)) { row.remove(); rows.delete(id); }
    for (let i = 0; i < layers.length; i++) {
      const layer = layers[layers.length - 1 - i], id = layer.id, decoration = studioDecorationFor(layer);
      let row = rows.get(id);
      if (!row) {
        row = document.createElement("li");
        row.className = "avatar-layer-row";
        row.dataset.studioLayer = id;
        row.innerHTML = `<span class="avatar-layer-grip" draggable="true" aria-hidden="true">⠿</span><button class="avatar-layer-pick" data-layer-action="select" type="button" aria-pressed="false"><span class="avatar-layer-icon" aria-hidden="true"><img alt="" hidden><canvas width="60" height="60" hidden></canvas><b></b></span><span><strong></strong><small></small></span></button><button class="avatar-layer-eye" data-layer-action="visibility" type="button"></button>`;
        rows.set(id, row);
      }
      if (list.children[i] !== row) list.insertBefore(row, list.children[i] || null);
      row.dataset.selected = String(id === selected);
      row.dataset.hidden = String(layer.hidden);
      row.querySelector(".avatar-layer-pick").setAttribute("aria-pressed", String(id === selected));
      row.querySelector("strong").textContent = layer.name;
      row.querySelector("small").textContent = layer.hidden ? "已隐藏" : layer.lettering ? (layer.lettering.text.trim() || "空文字")
        : decoration ? `${decoration.label} · ${decorationMoves(layer.decoration) ? "循环" : "静态"}` : presetName(studioSlotPreset(layer));
      const icon = row.querySelector("img"), custom = !!decoration || !Object.hasOwn(studioAssets, layer.asset);
      icon.hidden = custom || !loadedThumbs;
      if (!icon.hidden && icon.src !== imageURL(layer.asset)) icon.src = imageURL(layer.asset);
      const tile = row.querySelector("canvas");
      tile.hidden = !decoration;
      if (decoration) paintThumb(tile, decoration, layer.decoration);
      row.querySelector(".avatar-layer-icon b").hidden = !tile.hidden || !icon.hidden;
      row.querySelector(".avatar-layer-icon b").textContent = layer.lettering ? "T" : "图";
      const toggle = row.querySelector(".avatar-layer-eye");
      toggle.setAttribute("aria-label", `${layer.hidden ? "显示" : "隐藏"}${layer.name}`);
      if (toggle.dataset.hidden !== String(layer.hidden)) {
        toggle.dataset.hidden = String(layer.hidden);
        toggle.innerHTML = eye(layer.hidden);
      }
    }
    $("EmptyLayers").hidden = layers.length > 0;
    $("Count").textContent = `${layers.length} 层`;
  }

  function syncGeometry(layer) {
    for (const input of geometry) input.value = layer[input.dataset.studioGeometry];
    $("Mirror").checked = layer.mirror;
  }

  function updateOutline() {
    const piece = showOutline && active && lastPieces.find(({ layer }) => layer.id === selected && visibleStudioLayer(layer));
    outline.hidden = !piece;
    if (!piece) return;
    const size = canvas.width;
    outline.style.left = `${piece.cx / size * 100}%`;
    outline.style.top = `${piece.cy / size * 100}%`;
    outline.style.width = `${piece.width * piece.pose.scale / size * 100}%`;
    outline.style.height = `${piece.height * piece.pose.scale / size * 100}%`;
    outline.style.transform = `translate(-50%, -50%) rotate(${piece.angle}rad)`;
  }

  function sync() {
    syncRows();
    const layer = find(), index = layers.indexOf(layer);
    $("Up").disabled = !layer || index === layers.length - 1;
    $("Down").disabled = !layer || index <= 0;
    $("Duplicate").disabled = $("Remove").disabled = !layer;
    $("Inspector").hidden = !layer;
    $("EmptySelection").hidden = !!layer;
    plaque.sync();
    updateOutline();
    for (const card of profilesUI) {
      const profile = findProfile(card.dataset.studioProfile);
      const targets = layers.filter((item) => profile.actions[item.anchor]);
      card.dataset.active = String(targets.length > 0 && targets.every((item) => (profile.finish ? item.effect.preset : studioSlotPreset(item)) === profile.id));
    }
    if (!layer) return;
    const decoration = studioDecorationFor(layer);
    syncDecoration(layer);
    root.querySelector('[data-studio-channel="Fx"]').hidden = Boolean(decoration);
    $("Name").value = layer.name;
    $("Selected").textContent = layer.name;
    $("EditText").hidden = !layer.lettering;
    const preset = studioSlotPreset(layer);
    $("State").textContent = decoration ? "特效图层" : presetName(preset);
    $("State").dataset.custom = String(preset === "custom");
    const select = $("Type"), source = `${layer.asset}/${layer.anchor}`;
    if (select.dataset.source !== source) {
      select.replaceChildren(...studioMotionsFor(layer).map(([id, label]) => new Option(label, id)));
      $("FxType").replaceChildren(...studioEffectsFor(layer).map(([id, label]) => new Option(label, id)));
      $("Quick").replaceChildren(new Option("选择模板", ""), ...studioProfiles.filter((profile) => profile.actions[layer.anchor]).map(({ id, name }) => new Option(name, id)));
      select.dataset.source = source;
    }
    for (const [channel, prefix] of channels) {
      const state = layer[channel];
      $(`${prefix}Type`).value = state.type;
      $(`${prefix}Strength`).value = state.strength;
      $(`${prefix}StrengthValue`).value = `${state.strength}%`;
      $(`${prefix}Cycles`).value = state.cycles;
      $(`${prefix}Cycles`).disabled = $(`${prefix}Strength`).disabled = ["still", "none"].includes(state.type);
    }
    $("Quick").disabled = $("Quick").options.length === 1;
    $("Quick").closest(".avatar-studio-actions").hidden = Boolean(decoration);
    $("Quick").value = [...$("Quick").options].some(({ value }) => value === preset) ? preset : "";
    syncGeometry(layer);
  }

  function switchTab(id, focus = false) {
    if (id === "plaque") plaque.open();
    for (const tab of tabsUI) {
      const current = tab.dataset.studioTab;
      tab.setAttribute("aria-pressed", String(current === id));
      $(`-${current}`).hidden = current !== id;
      if (focus && current === id) tab.focus();
    }
  }

  function edit(message) {
    sync();
    if (message) notice(message);
    changed();
  }

  function selectLayer(layer, inspect = true) {
    selected = layer.id;
    showOutline = true;
    if (inspect) switchTab(layer.lettering ? "plaque" : "attributes");
    sync();
  }

  function addAsset(assetId, point = null, above = null) {
    if (!Object.hasOwn(studioAssets, assetId) || !canAdd()) return;
    const asset = studioAssets[assetId];
    const options = { ...point };
    if (asset.role === "side") options.anchor = (point ? point.x > 50 : layers.some((layer) => layer.anchor === "left") && !layers.some((layer) => layer.anchor === "right")) ? "right" : "left";
    const layer = createStudioLayer(idFor(), assetId, options);
    if (!point) {
      while (layer.x < 96 && layers.some((item) => item.asset === assetId && item.x === layer.x && item.y === layer.y)) {
        layer.x += 4;
        layer.y = Math.min(100, layer.y + 2);
      }
    }
    const ringIndex = asset.role === "side" ? layers.findIndex((item) => studioAsset(item.asset).role === "ring") : -1;
    const index = above ? layers.indexOf(above) + 1 : ringIndex < 0 ? layers.length : ringIndex;
    layers.splice(index, 0, layer);
    selected = layer.id;
    showOutline = Boolean(point || above);
    if (point || above) switchTab("attributes");
    edit(`已添加「${layer.name}」图层。`);
  }

  function findPlate(layer) {
    return find(layer.attachedTo || "") || [...layers].reverse().find((item) => studioAsset(item.asset).role === "plaque");
  }

  function fitTextToPlate(layer, plate) {
    layer.attachedTo = plate.id;
    for (const key of ["x", "y", "scale", "angle"]) layer[key] = plate[key];
  }

  function makeText(plate) {
    const text = createStudioLayer(idFor(), studioTextAsset, { name: plate ? "牌匾文字" : "独立文字" });
    if (plate) {
      fitTextToPlate(text, plate);
      if (studioAsset(plate.asset).cool) Object.assign(text.lettering, { fill: "pearl", color: "#e4f3ff", rim: "#141b43" });
    }
    refreshText(text);
    return text;
  }

  function choosePlaque(assetId) {
    const current = find(), spec = studioAsset(assetId);
    if (current && studioAsset(current.asset).role === "plaque") {
      current.asset = assetId;
      current.name = spec.name;
      return edit(`已换成「${spec.name}」，保留位置和动效。`);
    }
    if (!canAdd(2)) return;
    const base = createStudioLayer(idFor(), assetId);
    const title = makeText(base);
    layers.push(base, title);
    selected = title.id;
    showOutline = false;
    edit(`已添加「${spec.name}」和独立文字图层。`);
    root.querySelector("#avatarPlaqueText").focus();
  }

  function addText() {
    if (!canAdd()) return;
    const current = find();
    const text = makeText(studioAsset(current?.asset)?.role === "plaque" ? current : null);
    layers.push(text);
    selected = text.id;
    showOutline = false;
    switchTab("plaque");
    edit("已添加文字图层。");
    root.querySelector("#avatarPlaqueText").focus();
  }

  function alignText() {
    const text = find(), plate = text?.lettering && findPlate(text);
    if (!plate) return;
    fitTextToPlate(text, plate);
    edit(`文字已对齐到「${plate.name}」。`);
  }

  function applyKit(group) {
    const desired = new Map(studioKitOrder.flatMap((id) => {
      const role = ["left", "right"].includes(id) ? "side" : id;
      const asset = (!group.complete || id === "ring") && Object.values(studioAssets).find((item) => item.group === group.id && item.role === role);
      return asset ? [[id, asset.id]] : [];
    }));
    if (layers.filter(({ id }) => !studioKitOrder.includes(id)).length + desired.size > studioMaxLayers) return notice(`切换套装会超过 ${studioMaxLayers} 层。请先删除不用的图层。`, true);
    for (let i = layers.length - 1; i >= 0; i--) if (studioKitOrder.includes(layers[i].id) && !desired.has(layers[i].id)) layers.splice(i, 1);
    for (const [id, asset] of desired) {
      const layer = find(id);
      if (layer) {
        layer.asset = asset;
        if (!studioMotionsFor(layer).some(([type]) => type === layer.motion.type)) layer.motion.type = "still";
      } else {
        const next = layers.findIndex((item) => studioKitOrder.indexOf(item.id) > studioKitOrder.indexOf(id));
        let previous = layers.length - 1;
        while (previous >= 0 && !studioKitOrder.includes(layers[previous].id)) previous--;
        layers.splice(next !== -1 ? next : previous + 1, 0, createStudioLayer(id, asset, { name: kitNames[id], anchor: id }));
      }
    }
    selected = "ring";
    showOutline = false;
    edit(`已换成「${group.name}」套装，自加图层保持不变。`);
  }

  function applyProfile(id, layer = null, all = false) {
    const profile = findProfile(id);
    if (!profile) return;
    const targets = all ? layers : [layer || (profile.finish ? layers.find((item) => item.anchor === "ring") : find())];
    const count = targets.filter((item) => item && applyStudioProfile(item, profile)).length;
    if (!count) return notice(profile.finish ? "请对主环图层使用这套光效。" : "此组合用于主框和饰件。可在属性中单独为当前图层选择光效。", true);
    if (layer) selected = layer.id;
    edit(`已为 ${count} 个图层套用「${profile.name}」。`);
  }

  function shiftLayer(amount) {
    const index = layers.findIndex(({ id }) => id === selected), to = index + amount;
    if (index < 0 || to < 0 || to >= layers.length) return;
    [layers[index], layers[to]] = [layers[to], layers[index]];
    edit();
  }

  function duplicate() {
    const layer = find();
    if (!layer || !canAdd()) return;
    const copy = structuredClone(layer);
    copy.id = idFor();
    copy.name = `${layer.name.slice(0, 34)} 副本`;
    copy.x = Math.min(100, layer.x + 4);
    copy.y = Math.min(100, layer.y + 3);
    if (copy.lettering) refreshText(copy);
    if (layer.asset === studioImportAsset) {
      images.set(studioImageKey(copy), images.get(studioImageKey(layer)));
      blobs.set(studioImageKey(copy), blobs.get(studioImageKey(layer)));
    }
    layers.splice(layers.indexOf(layer) + 1, 0, copy);
    selected = copy.id;
    edit(`已复制「${layer.name}」。`);
  }

  function remove() {
    const layer = find();
    if (!layer) return;
    const index = layers.indexOf(layer);
    if (layer.lettering || layer.asset === studioImportAsset) {
      images.delete(studioImageKey(layer));
      blobs.delete(studioImageKey(layer));
    }
    layers.splice(index, 1);
    selected = (layers[index] || layers[index - 1])?.id;
    edit(`已删除「${layer.name}」。`);
  }

  async function importImage(file, point) {
    if (!file || !canAdd()) return;
    if (!/\.(png|webp|jpe?g)$/i.test(file.name) || file.size > 10 * 1024 * 1024) return notice("请选择不超过 10 MB 的 PNG、WebP 或 JPG。", true);
    let bitmap;
    const version = importer;
    try {
      bitmap = await createImageBitmap(file);
      if (bitmap.width * bitmap.height > 32_000_000) {
        if (active && importer === version) notice("图片超过 3200 万像素，请缩小后再添加。", true);
        return;
      }
      const ratio = Math.min(1, 512 / Math.max(bitmap.width, bitmap.height));
      const image = makeCanvas(Math.max(1, Math.round(bitmap.width * ratio)), Math.max(1, Math.round(bitmap.height * ratio)));
      const context = image.getContext("2d");
      context.imageSmoothingQuality = "high";
      context.drawImage(bitmap, 0, 0, image.width, image.height);
      const blob = await new Promise((resolve) => image.toBlob(resolve, "image/png"));
      if (!active || importer !== version || !canAdd()) return;
      if (!blob) throw new Error();
      const layer = createStudioLayer(idFor(), studioImportAsset, { ...point, name: file.name.replace(/\.[^.]+$/, "").slice(0, 40).trim() || "导入图片" });
      images.set(studioImageKey(layer), image);
      blobs.set(studioImageKey(layer), blob);
      layers.push(layer);
      selected = layer.id;
      showOutline = true;
      switchTab("attributes");
      edit("图片已添加为独立图层。");
    } catch {
      if (active && importer === version) notice("无法读取此图片，请换成静态 PNG、WebP 或 JPG。", true);
    } finally { bitmap?.close(); }
  }

  function rowFrom(event) { return event.target.closest("[data-studio-layer]"); }
  function drag(button, type, id) {
    on(button, "dragstart", ({ dataTransfer }) => {
      dataTransfer.effectAllowed = "copy";
      dataTransfer.setData(type, id);
    });
  }

  on(list, "click", (event) => {
    const row = rowFrom(event), action = event.target.closest("[data-layer-action]")?.dataset.layerAction;
    const layer = row && find(row.dataset.studioLayer);
    if (!layer || !action) return;
    if (action === "select") selectLayer(layer);
    else {
      layer.hidden = !layer.hidden;
      edit();
    }
  });
  on(list, "dragstart", (event) => {
    if (!event.target.closest(".avatar-layer-grip")) return;
    const row = rowFrom(event);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData(layerType, row.dataset.studioLayer);
  });
  on(list, "dragover", (event) => {
    const row = rowFrom(event);
    if (!row) return;
    const types = Array.from(event.dataTransfer.types);
    if (!types.some((type) => [assetType, profileType, layerType].includes(type))) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = types.includes(layerType) ? "move" : "copy";
    for (const item of rows.values()) if (item !== row) delete item.dataset.dropActive;
    row.dataset.dropActive = "true";
  });
  function clearDrop() { for (const row of rows.values()) delete row.dataset.dropActive; delete stage.dataset.dropActive; }
  on(list, "dragleave", (event) => { if (!list.contains(event.relatedTarget)) clearDrop(); });
  on(list, "dragend", clearDrop);
  on(list, "drop", (event) => {
    clearDrop();
    const row = rowFrom(event), target = row && find(row.dataset.studioLayer);
    if (!target) return;
    const source = find(event.dataTransfer.getData(layerType) || "");
    const asset = event.dataTransfer.getData(assetType), profile = event.dataTransfer.getData(profileType);
    if (!source && !asset && !profile) return;
    event.preventDefault();
    if (asset) return addAsset(asset, null, target);
    if (profile) return applyProfile(profile, target);
    if (source === target) return;
    const rect = row.getBoundingClientRect();
    layers.splice(layers.indexOf(source), 1);
    layers.splice(layers.indexOf(target) + (event.clientY < rect.top + rect.height / 2 ? 1 : 0), 0, source);
    selected = source.id;
    edit();
  });

  function pointInCanvas(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) / rect.width * 100, y: (event.clientY - rect.top) / rect.height * 100 };
  }
  const clamp = (value) => Math.round(Math.max(0, Math.min(100, value)));
  on(stage, "dragover", (event) => {
    if (!active || !Array.from(event.dataTransfer.types).some((type) => [assetType, profileType, "Files"].includes(type))) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
    stage.dataset.dropActive = "true";
  });
  on(stage, "dragleave", (event) => { if (!stage.contains(event.relatedTarget)) clearDrop(); });
  on(stage, "drop", (event) => {
    clearDrop();
    if (!active) return;
    const asset = event.dataTransfer.getData(assetType), profile = event.dataTransfer.getData(profileType), file = event.dataTransfer.files[0];
    if (!asset && !profile && !file) return;
    event.preventDefault();
    const p = pointInCanvas(event), point = { x: clamp(p.x), y: clamp(p.y) };
    if (file) importImage(file, point);
    else if (asset) addAsset(asset, point);
    else applyProfile(profile, render.hit(lastPieces, p.x * canvas.width / 100, p.y * canvas.height / 100));
  });
  on(canvas, "pointerdown", (event) => {
    if (!active || event.button !== 0) return;
    const p = pointInCanvas(event);
    const layer = render.hit(lastPieces, p.x * canvas.width / 100, p.y * canvas.height / 100);
    if (!layer) { showOutline = false; return updateOutline(); }
    selectLayer(layer);
    pointer = { id: event.pointerId, p, layer, x: layer.x, y: layer.y };
    canvas.focus({ preventScroll: true });
    canvas.setPointerCapture(event.pointerId);
  });
  on(canvas, "pointermove", (event) => {
    if (!pointer || pointer.id !== event.pointerId) return;
    const p = pointInCanvas(event), { layer } = pointer;
    const x = clamp(pointer.x + p.x - pointer.p.x), y = clamp(pointer.y + p.y - pointer.p.y);
    if (x === layer.x && y === layer.y) return;
    Object.assign(layer, { x, y });
    syncGeometry(layer);
    changed(true);
  });
  for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) on(canvas, event, () => { pointer = null; });

  for (const button of tabsUI) on(button, "click", () => switchTab(button.dataset.studioTab));
  on($("ShowLibrary"), "click", () => switchTab("library", true));
  on($("ShowDecorations"), "click", () => {
    $("Filter").value = "decorations";
    filterLibrary("decorations");
    switchTab("library", true);
  });
  on($("ShowMotion"), "click", () => switchTab("motion", true));
  on($("EditText"), "click", () => switchTab("plaque", true));
  on($("Up"), "click", () => shiftLayer(1));
  on($("Down"), "click", () => shiftLayer(-1));
  on($("Duplicate"), "click", duplicate);
  on($("Remove"), "click", remove);
  on($("Import"), "click", () => $("File").click());
  on($("File"), "change", ({ target }) => { importImage(target.files[0]); target.value = ""; });
  on($("Name"), "change", ({ target }) => {
    const layer = find();
    if (!layer) return;
    layer.name = target.value.trim() || layer.name;
    edit();
  });
  for (const button of assetUI) {
    const id = button.dataset.studioAsset;
    drag(button, assetType, id);
    on(button, "click", () => addAsset(id));
  }
  for (const button of root.querySelectorAll("[data-studio-set]")) on(button, "click", () => applyKit(studioCollections.find(({ id }) => id === button.dataset.studioSet)));
  for (const button of root.querySelectorAll("[data-studio-preset]")) {
    const id = button.dataset.studioPreset;
    drag(button, profileType, id);
    on(button, "click", () => applyProfile(id));
  }
  for (const button of root.querySelectorAll("[data-studio-apply]")) on(button, "click", () => applyProfile(button.dataset.studioApply, null, true));
  function filterLibrary(value) {
    for (const group of root.querySelectorAll("[data-studio-collection]")) group.hidden = !["all", group.dataset.studioCollection].includes(value);
  }
  on($("Filter"), "change", ({ target }) => filterLibrary(target.value));
  on($("Quick"), "change", ({ target }) => applyProfile(target.value, find()));
  for (const [channel, prefix] of channels) for (const [id, key, event] of [["Type", "type", "change"], ["Cycles", "cycles", "change"], ["Strength", "strength", "input"]]) {
    on($(`${prefix}${id}`), event, ({ target }) => {
      const layer = find(), value = key === "type" ? target.value : Number(target.value);
      if (layer && layer[channel][key] !== value) {
        Object.assign(layer[channel], { [key]: value, preset: "custom" });
        edit();
      }
    });
  }
  for (const input of geometry) on(input, "change", () => {
    const layer = find();
    if (!layer) return;
    const key = input.dataset.studioGeometry, [min, max] = studioLimits[key];
    if (Number.isFinite(input.valueAsNumber)) layer[key] = Math.round(Math.min(max, Math.max(min, input.valueAsNumber)));
    edit();
  });
  on($("Mirror"), "change", ({ target }) => { if (find()) { find().mirror = target.checked; edit(); } });
  on($("ResetPose"), "click", () => { if (find()) { Object.assign(find(), defaultLayerPose(find())); edit(); } });
  on($("Duration"), "change", () => changed());

  async function load() {
    const missing = imageIds.filter((id) => !images.has(id));
    if (loading || !missing.length) return;
    $("Retry").hidden = true;
    notice("正在加载素材…");
    loading = Promise.allSettled(missing.map(async (id) => {
      const response = await fetch(imageURL(id));
      if (!response.ok) throw new Error("素材未加载");
      const blob = await response.blob();
      images.set(id, await createImageBitmap(blob));
      if (libraryArt.has(id)) blobs.set(id, blob);
    }));
    const results = await loading;
    loading = null;
    const incomplete = results.some(({ status }) => status === "rejected");
    $("Retry").hidden = !incomplete;
    for (const button of assetUI) {
      const spec = studioAssets[button.dataset.studioAsset].decoration;
      if (spec) paintThumb(button.querySelector("canvas"), spec);
    }
    for (const layer of layers) if (layer.lettering) refreshText(layer);
    if (active) syncRows();
    notice(incomplete ? "部分素材未加载，可重试或隐藏该图层后导出。" : "", incomplete);
    changed();
  }
  on($("Retry"), "click", load);

  return {
    open() {
      active = true;
      board.dataset.layerEditor = "true";
      canvas.dataset.layerEditor = "true";
      canvas.setAttribute("aria-label", "头像框画板，可点选并拖动图层");
      canvas.tabIndex = 0;
      if (!loadedThumbs) for (const button of assetUI) {
        const asset = studioAssets[button.dataset.studioAsset];
        if (!asset.decoration) button.querySelector("img").src = imageURL(asset.id);
      }
      loadedThumbs = true;
      sync();
      load();
    },
    leave() {
      active = false;
      importer++;
      pointer = null;
      outline.hidden = true;
      canvas.removeAttribute("tabindex");
      canvas.setAttribute("aria-label", "头像框实时预览");
      delete canvas.dataset.layerEditor;
      delete board.dataset.layerEditor;
      clearDrop();
    },
    moving: () => hasStudioMotion(layers),
    duration,
    ready() {
      const visible = layers.filter(visibleStudioLayer);
      return visible.length > 0 && visible.every((layer) => {
        const texture = layer.lettering && letteringTexture(layer.lettering);
        return images.has(studioImageKey(layer)) && (!texture || images.has(texture));
      });
    },
    paint(ctx, size, phase) {
      lastPieces = render.draw(ctx, size, layers, images, phase, { duration: duration() });
      updateOutline();
    },
    payload() {
      const visible = layers.filter(visibleStudioLayer);
      const assets = {}, glyphs = {};
      for (const layer of visible) {
        const key = studioImageKey(layer);
        if (layer.lettering) {
          const canvas = images.get(key);
          glyphs[key] = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data;
        } else assets[key] = blobs.get(key);
      }
      return { layers: visible, assets, glyphs };
    },
  };
}
