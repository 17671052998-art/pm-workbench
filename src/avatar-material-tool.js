import {
  assignMaterialPart, autoMaterialParts, buildMaterialLayers, drawMaterial, hasMaterialMotion,
  inspectMaterial, isMovingPart, materialPlacement, maxParts, partMotions, removeMaterialBackground,
} from "./avatar-material-art.js";

export function renderAvatarMaterial() {
  return `<div id="avatarMaterialSettings" hidden>
    <section class="avatar-step" aria-labelledby="avatarMaterialHeading">
      <div class="avatar-section-title"><h3 id="avatarMaterialHeading"><span class="avatar-step-num">1</span> 导入静态头像框</h3><span>推荐透明 PNG</span></div>
      <input id="avatarMaterialFile" class="tool-file-input" type="file" accept="image/png,image/jpeg,image/webp" tabindex="-1" aria-label="选择静态头像框">
      <button id="avatarMaterialPick" class="btn primary" type="button">选择头像框素材</button>
      <p id="avatarMaterialFileInfo" class="tool-hint">支持 PNG、JPG、WebP，最多 12 MB。素材不上传。</p>
      <details id="avatarMatteSettings" class="avatar-matte" hidden>
        <summary>背景处理（纯色底）</summary>
        <div class="avatar-matte-options">
        <label class="avatar-checkbox"><input type="checkbox" id="avatarMatteToggle"> 去掉纯色背景</label>
        <div class="avatar-fields">
          <label>底色 <input type="color" id="avatarMatteColor" value="#ffffff"></label>
          <label>容差 <input type="range" id="avatarMatteTolerance" min="0" max="64" value="14" aria-label="去底容差"></label>
          <button id="avatarMatteApply" class="btn secondary" type="button">应用去底并重新拆件</button>
        </div>
        <p class="tool-hint">去掉与外缘或画面中心相连的相近颜色。换底色预览，确认高光和浅色饰件没有误删。应用后会重置分区和动效。</p>
        </div>
      </details>
      <p id="avatarMaterialStatus" class="tool-status" role="status" hidden></p>
    </section>
    <section id="avatarPartSettings" class="avatar-step" aria-labelledby="avatarPartHeading" hidden>
      <div class="avatar-section-title"><h3 id="avatarPartHeading"><span class="avatar-step-num">2</span> 拆件与动效</h3><span id="avatarPartCount"></span></div>
      <p class="tool-hint">按位置生成初始零件。选中一个零件即可换动效，也可以手动画出更准确的轮廓。</p>
      <div id="avatarParts" class="avatar-presets avatar-parts" role="group" aria-label="已拆分的头像框零件"></div>
      <div class="avatar-part-controls">
        <div class="avatar-fields">
          <label>当前零件动效 <select id="avatarPartMotion">${partMotions.map(([key, label]) => `<option value="${key}">${label}</option>`).join("")}</select></label>
          <label>强度 <input type="range" id="avatarPartStrength" min="0" max="100" value="60"><output id="avatarPartStrengthValue" for="avatarPartStrength">60</output></label>
          <label>整圈时长 <select id="avatarMaterialDuration"><option value="1.2">1.2 秒</option><option value="2.4" selected>2.4 秒</option><option value="3.6">3.6 秒</option></select></label>
        </div>
        <p class="tool-hint" id="avatarPartHint"></p>
        <label class="avatar-checkbox"><input type="checkbox" id="avatarPartSolo"> 只看选中零件（不影响导出）</label>
      </div>
      <div class="avatar-preview-actions">
        <button class="btn secondary" type="button" id="avatarPartOutline">重画此零件</button>
        <button class="btn secondary" type="button" id="avatarPartAdd">手动新增零件</button>
        <button class="btn secondary" type="button" id="avatarPartRemove">合回主环</button>
        <button class="avatar-reset" type="button" id="avatarPartReset">恢复自动分区</button>
      </div>
      <p id="avatarPartStatus" class="tool-status" role="status" hidden></p>
    </section>
  </div>`;
}

export function mountAvatarMaterial(root, on, refresh) {
  const $ = (id) => root.querySelector("#" + id);
  const guide = $("avatarLasso");
  const guideCtx = guide.getContext("2d");
  const makeCanvas = (width, height) => Object.assign(document.createElement("canvas"), { width, height });
  let original = null, source = null, map = null, parts = [], scene = null, selected = 0;
  let revision = 0, editMode = null, points = [], drawing = false;
  const status = (id, message, error = false) => {
    const el = $(id);
    el.hidden = !message;
    el.textContent = message;
    el.classList.toggle("is-error", error);
  };
  const currentLayer = () => scene?.layers.find(({ id }) => id === selected);
  const currentPart = () => parts.find(({ id }) => id === selected);
  const strengthUI = () => {
    $("avatarPartStrength").disabled = currentPart().motion === "still";
    $("avatarPartStrengthValue").value = currentPart().strength;
  };
  function syncPart() {
    const layer = currentLayer();
    if (!layer) return;
    const part = currentPart();
    for (const card of $("avatarParts").children) card.setAttribute("aria-pressed", String(Number(card.dataset.part) === selected));
    const motion = $("avatarPartMotion");
    for (const option of motion.options) option.disabled = layer.touches && isMovingPart(option.value);
    motion.value = part.motion;
    $("avatarPartStrength").value = part.strength;
    strengthUI();
    $("avatarPartHint").textContent = layer.touches
      ? "这个区域与其他零件相连。可用光效；浮动和摇摆只用于独立零件，避免露出接缝。"
      : "该零件与其他区域不相连，可加光效、浮动或摇摆。";
    $("avatarPartRemove").disabled = $("avatarPartOutline").disabled = selected === 0;
    $("avatarPartAdd").disabled = parts.length >= maxParts;
  }
  function rebuild(preferred = selected) {
    scene = buildMaterialLayers(source, map, parts, makeCanvas);
    for (const layer of scene.layers) {
      const part = parts.find(({ id }) => id === layer.id);
      if (layer.touches && isMovingPart(part.motion)) part.motion = "still";
    }
    selected = scene.layers.some(({ id }) => id === preferred) ? preferred : (scene.layers[0]?.id ?? 0);
    const holder = $("avatarParts");
    holder.replaceChildren();
    for (const layer of scene.layers) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.part = layer.id;
      button.className = "avatar-preset";
      const thumb = makeCanvas(88, 88), thumbCtx = thumb.getContext("2d");
      const s = 76 / Math.max(layer.canvas.width, layer.canvas.height);
      const w = layer.canvas.width * s, h = layer.canvas.height * s;
      thumbCtx.drawImage(layer.canvas, (88 - w) / 2, (88 - h) / 2, w, h);
      thumb.setAttribute("aria-hidden", "true");
      const label = document.createElement("span");
      label.textContent = layer.name;
      button.append(thumb, label);
      holder.append(button);
    }
    $("avatarPartSettings").hidden = !scene.layers.length;
    $("avatarPartCount").textContent = scene.layers.length + " 个零件";
    syncPart();
    refresh();
  }
  function clearScene() {
    source = map = scene = null;
    parts = [];
    $("avatarParts").replaceChildren();
    $("avatarPartSettings").hidden = true;
    refresh();
  }
  function resetParts() {
    cancelLasso(false);
    try {
      ({ map, parts } = autoMaterialParts(source));
      rebuild(0);
      status("avatarPartStatus", "");
    } catch (error) {
      clearScene();
      status("avatarMaterialStatus", error.message, true);
    }
  }
  function applyMatte() {
    if (!original) return;
    source = $("avatarMatteToggle").checked
      ? removeMaterialBackground(original, $("avatarMatteColor").value, Number($("avatarMatteTolerance").value))
      : original;
    status("avatarMaterialStatus", $("avatarMatteToggle").checked
      ? "已按底色去底，建议切换预览底色检查边缘。"
      : "已保留素材原有透明度。");
    resetParts();
  }
  async function chooseMaterial(file) {
    if (!file) return;
    if (!/\.(png|jpe?g|webp)$/i.test(file.name) || file.size > 12 * 1024 * 1024) {
      status("avatarMaterialStatus", "请选择不大于 12 MB 的 PNG、JPG 或 WebP。", true);
      return;
    }
    const token = ++revision;
    status("avatarMaterialStatus", "正在读取头像框并生成分区…");
    $("avatarMaterialPick").disabled = true;
    let bitmap;
    try {
      bitmap = await createImageBitmap(file);
      if (token !== revision) return;
      if (bitmap.width * bitmap.height > 32000000) throw new Error("图片像素过多，请缩小后再导入。");
      const ratio = Math.min(1, 768 / Math.max(bitmap.width, bitmap.height));
      const width = Math.max(1, Math.round(bitmap.width * ratio)), height = Math.max(1, Math.round(bitmap.height * ratio));
      const ctx = makeCanvas(width, height).getContext("2d", { willReadFrequently: true });
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(bitmap, 0, 0, width, height);
      original = ctx.getImageData(0, 0, width, height);
      const info = inspectMaterial(original);
      $("avatarMaterialFileInfo").textContent = file.name + " · " + bitmap.width + " × " + bitmap.height + (ratio < 1 ? " px · 预处理至最长边 768 px" : " px");
      $("avatarMatteSettings").hidden = false;
      $("avatarMatteSettings").open = !info.transparent;
      $("avatarMatteColor").value = info.color;
      $("avatarMatteToggle").checked = !info.transparent;
      $("avatarMatteTolerance").value = 14;
      $("avatarPartSolo").checked = false;
      applyMatte();
    } catch (error) {
      if (token === revision) status("avatarMaterialStatus", error.message || "无法解析图片，请换一张试试。", true);
    } finally {
      bitmap?.close();
      if (token === revision) $("avatarMaterialPick").disabled = false;
    }
  }
  function drawGuide() {
    guideCtx.clearRect(0, 0, guide.width, guide.height);
    if (!points.length || !scene) return;
    const { x, y, scale } = materialPlacement(guide.width, scene.width, scene.height);
    guideCtx.beginPath();
    for (const [i, [u, v]] of points.entries()) {
      const delta = [x + u * scene.width * scale, y + v * scene.height * scale];
      if (i) guideCtx.lineTo(...delta);
      else guideCtx.moveTo(...delta);
    }
    if (!drawing && points.length >= 3) {
      guideCtx.closePath();
      guideCtx.fillStyle = "#8b86ff44";
      guideCtx.fill("evenodd");
    }
    guideCtx.strokeStyle = "#a9a7ff";
    guideCtx.lineWidth = 2;
    guideCtx.stroke();
  }
  function setLasso(mode) {
    editMode = mode;
    points = [];
    drawing = false;
    guide.hidden = $("avatarLassoActions").hidden = !mode;
    $("avatarLassoConfirm").disabled = true;
    drawGuide();
  }
  function cancelLasso(restorePreview = true) {
    const wasEditing = !!editMode;
    setLasso(null);
    if (wasEditing && restorePreview) refresh();
  }
  function startLasso(mode) {
    setLasso(mode);
    status("avatarPartStatus", mode === "add" ? "在左侧按住鼠标，沿新零件外缘画一圈。" : "在左侧沿零件外缘画一圈，确认后替换此零件。");
    refresh();
  }
  function confirmLasso() {
    if (!scene || points.length < 3) return;
    const adding = editMode === "add";
    const id = adding ? Array.from({ length: maxParts }, (_, i) => i).find((i) => !parts.some((part) => part.id === i)) : selected;
    if (id == null) return;
    const updated = assignMaterialPart(source, map, points, id, !adding);
    if (!updated) {
      status("avatarPartStatus", "选区内没有素材像素，请在预览上重新画一圈。", true);
      return;
    }
    map = updated;
    if (adding) parts.push({ id, name: "手动零件 " + (id - 4), motion: "twinkle", strength: 60 });
    cancelLasso(false);
    rebuild(id);
    status("avatarPartStatus", "已保存选区。原图像素未删除，未划入的部分仍保留在其他零件中。");
    $("avatarParts").querySelector('[data-part="' + selected + '"]')?.focus();
  }
  function addPoint(event) {
    const bounds = guide.getBoundingClientRect();
    const { x, y, scale } = materialPlacement(guide.width, scene.width, scene.height);
    const u = ((event.clientX - bounds.left) / bounds.width * guide.width - x) / (scene.width * scale);
    const v = ((event.clientY - bounds.top) / bounds.height * guide.height - y) / (scene.height * scale);
    const prev = points.at(-1);
    if (!prev || Math.hypot(u - prev[0], v - prev[1]) > .004) points.push([u, v]);
    drawGuide();
  }
  on(guide, "pointerdown", (event) => {
    if (!editMode || event.button !== 0 || drawing) return;
    points = [];
    drawing = true;
    guide.setPointerCapture(event.pointerId);
    $("avatarLassoConfirm").disabled = true;
    addPoint(event);
  });
  on(guide, "pointermove", (event) => { if (drawing && points.length < 1000) addPoint(event); });
  on(guide, "pointerup", (event) => {
    if (!drawing) return;
    addPoint(event);
    drawing = false;
    $("avatarLassoConfirm").disabled = points.length < 3;
    drawGuide();
  });
  on(guide, "pointercancel", () => { drawing = false; points = []; drawGuide(); });
  on($("avatarLassoConfirm"), "click", confirmLasso);
  on($("avatarLassoCancel"), "click", () => { cancelLasso(); status("avatarPartStatus", ""); });
  on($("avatarMaterialPick"), "click", () => $("avatarMaterialFile").click());
  on($("avatarMaterialFile"), "change", (event) => {
    chooseMaterial(event.target.files[0]);
    event.target.value = "";
  });
  on($("avatarMatteApply"), "click", applyMatte);
  on($("avatarParts"), "click", (event) => {
    const card = event.target.closest("[data-part]");
    if (!card) return;
    cancelLasso(false);
    selected = Number(card.dataset.part);
    syncPart();
    status("avatarPartStatus", "");
    refresh();
  });
  on($("avatarPartMotion"), "change", (event) => { currentPart().motion = event.target.value; strengthUI(); refresh(); });
  on($("avatarPartStrength"), "input", (event) => { currentPart().strength = Number(event.target.value); strengthUI(); refresh(); });
  on($("avatarMaterialDuration"), "change", refresh);
  on($("avatarPartSolo"), "change", refresh);
  on($("avatarPartAdd"), "click", () => startLasso("add"));
  on($("avatarPartOutline"), "click", () => startLasso("replace"));
  on($("avatarPartRemove"), "click", () => {
    cancelLasso(false);
    for (let p = 0; p < map.length; p++) if (map[p] === selected) map[p] = 0;
    parts = parts.filter(({ id }) => id !== selected);
    rebuild(0);
    status("avatarPartStatus", "零件已合回主环，没有删除像素。");
    $("avatarParts").querySelector('[data-part="0"]')?.focus();
  });
  on($("avatarPartReset"), "click", resetParts);

  return {
    ready: () => !!scene,
    editing: () => !!editMode,
    moving: () => hasMaterialMotion(scene, parts),
    duration: () => Number($("avatarMaterialDuration").value),
    paint(ctx, size, phase) {
      const solo = $("avatarPartSolo").checked && !editMode;
      drawMaterial(ctx, size, scene, parts, phase, solo ? selected : null, !editMode);
    },
    payload() { return { source, map, parts }; },
    leave() {
      revision++;
      $("avatarMaterialPick").disabled = false;
      cancelLasso(false);
    },
  };
}
