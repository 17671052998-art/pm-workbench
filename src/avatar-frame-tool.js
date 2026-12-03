import { avatarDefaultFPS, avatarDurations, avatarFrameRates, avatarMotions, avatarPresets, avatarSizes, drawAvatarFrame, drawAvatarPreview } from "./avatar-frame-art.js";
import { mountAvatarMaterial, renderAvatarMaterial } from "./avatar-material-tool.js";
import { mountAvatarStudio, renderAvatarStudio } from "./avatar-studio-tool.js";

const workerURL = new URL("./avatar-frame-worker.js?v=14", document.currentScript.src);
const defaultDuration = 2.4;
const initialSize = 240;

export function renderAvatarCard() {
  return `<button id="avatarToolOpen" class="tool-card" data-tool-category="design" type="button" aria-label="打开动效头像框工具" hidden>
    <span class="tool-card-art" aria-hidden="true"><svg class="tool-card-picture" viewBox="0 0 320 160">
      <defs><linearGradient id="avatarCardGradient"><stop stop-color="#141731"/><stop offset="1" stop-color="#46377f"/></linearGradient><linearGradient id="avatarRingGradient" x2="1" y2="1"><stop stop-color="#80edfc"/><stop offset=".55" stop-color="#b8a6ff"/><stop offset="1" stop-color="#6851ec"/></linearGradient></defs>
      <rect width="320" height="160" rx="18" fill="url(#avatarCardGradient)"/><circle cx="160" cy="80" r="63" fill="none" stroke="#b2adf8" stroke-opacity=".22"/><circle cx="160" cy="80" r="54" fill="#8775ff" opacity=".22"/><circle cx="160" cy="80" r="46" fill="#dbb8ed"/><circle cx="160" cy="71" r="14" fill="#fff1e6"/><path d="M133 113q4-25 27-25t27 25q-27 19-54 0" fill="#fff1e6"/><circle cx="160" cy="80" r="47" fill="none" stroke="url(#avatarRingGradient)" stroke-width="7"/><path d="m201 33 3 8 8 3-8 3-3 8-3-8-8-3 8-3Zm-84 68 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#d1faff"/><circle cx="83" cy="56" r="3" fill="#b3a3ff"/><circle cx="237" cy="104" r="3" fill="#b3a3ff"/>
    </svg></span>
    <span class="tool-card-content"><span class="tool-card-title">动效头像框</span><span class="tool-card-description">在画板上组合素材、文字和动效，支持 SVGA / WebP / PNG</span><span class="tool-card-meta"><span class="badge green">本地制作</span><span>进入工具 <b aria-hidden="true">→</b></span></span></span>
  </button>`;
}

export function renderAvatarWorkspace() {
  return `<section id="avatarWorkspace" class="panel tool-workspace" aria-labelledby="avatarTitle" hidden>
    <header class="panel-head"><div class="tool-workspace-title"><button id="avatarBack" class="tool-back" type="button" aria-label="返回工具箱">←</button><div><h2 id="avatarTitle" tabindex="-1">动效头像框</h2><p>拖入零件、一键添加动效，制作可试戴的透明头像框。</p></div></div><span class="doc-tag">头像框设计</span></header>
    <div class="avatar-modes" role="group" aria-label="制作方式">
      <button id="avatarModeStudio" class="btn secondary" type="button" aria-pressed="true">图层工作室</button>
      <button id="avatarModeTemplate" class="btn secondary" type="button" aria-pressed="false">从模板制作</button>
      <button id="avatarModeMaterial" class="btn secondary" type="button" aria-pressed="false">上传素材加动效</button>
    </div>
    <div class="avatar-editor">
      <div class="avatar-preview-col">
        <div class="avatar-section-title"><h3>画板与预览</h3><span id="avatarLookName">图层工作室</span></div>
        <div class="avatar-stage" id="avatarStage" data-bg="dark">
          <div class="avatar-canvas-stack">
            <canvas id="avatarPortrait" width="480" height="480" aria-hidden="true"></canvas>
            <canvas id="avatarPreview" width="480" height="480" role="img" aria-label="头像框实时预览"></canvas>
            <div id="avatarStudioOutline" class="avatar-layer-outline" aria-hidden="true" hidden></div>
            <canvas id="avatarLasso" width="480" height="480" aria-label="在头像框上绘制零件选区" hidden></canvas>
          </div>
        </div>
        <div id="avatarLassoActions" class="avatar-preview-actions" hidden>
          <button id="avatarLassoConfirm" class="btn primary" type="button" disabled>应用选区</button>
          <button id="avatarLassoCancel" class="btn secondary" type="button">取消选区</button>
          <span class="tool-hint">按住鼠标沿边缘画一圈，也可重新绘制。</span>
        </div>
        <div class="avatar-preview-actions">
          <button id="avatarPlay" class="btn secondary" type="button">暂停预览</button>
          <label>底色 <select id="avatarBackground"><option value="dark">深色</option><option value="light">浅色</option><option value="checker">透明棋盘格</option></select></label>
          <label class="avatar-checkbox"><input type="checkbox" id="avatarOnly"> 仅看头像框</label>
        </div>
        <div class="avatar-photo-actions">
          <input id="avatarFile" type="file" class="tool-file-input" accept="image/png,image/jpeg,image/webp" tabindex="-1" aria-label="上传预览头像">
          <button id="avatarUpload" class="btn secondary" type="button">上传头像试戴</button>
          <button id="avatarRemove" class="btn secondary" type="button" hidden>恢复示例</button>
        </div>
        <p class="tool-hint">支持 PNG、JPG、WebP，最多 10 MB。头像仅在本机预览，不会进入导出文件。</p>
        <p id="avatarPhotoStatus" class="tool-status" role="status" hidden></p>
      </div>
      <div class="avatar-settings">
        ${renderAvatarStudio()}
        ${renderAvatarMaterial()}
        <div id="avatarTemplateSettings" hidden>
        <section class="avatar-step" aria-labelledby="avatarTemplates">
          <div class="avatar-section-title"><h3 id="avatarTemplates"><span class="avatar-step-num">1</span> 选择模板</h3><span>选中即可用</span></div>
          <div class="avatar-presets" role="group" aria-label="头像框模板">
            ${avatarPresets.map((item, index) => `<button class="avatar-preset" type="button" data-avatar-preset="${item.id}" aria-pressed="${index === 0}"><canvas width="128" height="128" aria-hidden="true"></canvas><span>${item.name}</span></button>`).join("")}
          </div>
        </section>
        <section class="avatar-step" aria-labelledby="avatarCustomize">
          <div class="avatar-section-title"><h3 id="avatarCustomize"><span class="avatar-step-num">2</span> 调整颜色和动效</h3><button class="avatar-reset" id="avatarReset" type="button">恢复模板默认</button></div>
          <div class="avatar-fields">
            <label>主色 <input id="avatarBaseColor" type="color" value="#7569ff"></label>
            <label>高光色 <input id="avatarAccentColor" type="color" value="#73edff"></label>
            <label>边框粗细 <input id="avatarWidth" type="range" min="3" max="9" value="6"><output id="avatarWidthValue" for="avatarWidth">6</output></label>
            <label>动效 <select id="avatarMotion">${avatarMotions.map(([id, label]) => `<option value="${id}">${label}</option>`).join("")}</select></label>
            <label>一圈时长 <select id="avatarDuration">${avatarDurations.map((duration) => `<option value="${duration}" ${duration === defaultDuration ? "selected" : ""}>${duration} 秒${duration === defaultDuration ? "（推荐）" : ""}</option>`).join("")}</select></label>
          </div>
        </section>
        </div>
        <section class="avatar-step" aria-labelledby="avatarExport">
          <div class="avatar-section-title"><h3 id="avatarExport"><span class="avatar-step-num">3</span> 导出头像框</h3></div>
          <div class="avatar-fields">
            <label class="avatar-size">输出尺寸 <select id="avatarSize">${avatarSizes.map((size) => `<option value="${size}" ${size === initialSize ? "selected" : ""}>${size} × ${size} px${size === initialSize ? "（推荐）" : ""}</option>`).join("")}</select></label>
            <label class="avatar-size">动效帧率 <select id="avatarFPS">${avatarFrameRates.map((fps) => `<option value="${fps}" ${fps === avatarDefaultFPS ? "selected" : ""}>${fps} 帧/秒${fps === avatarDefaultFPS ? "（推荐）" : ""}</option>`).join("")}</select></label>
          </div>
          <p id="avatarExportInfo" class="tool-hint"></p>
          <div class="avatar-export-actions">
            <button id="avatarSVGA" class="btn primary" type="button">下载动效 SVGA</button>
            <button id="avatarWebp" class="btn secondary" type="button">下载 WebP</button>
            <button id="avatarPNG" class="btn secondary" type="button">下载静态 PNG</button>
            <button id="avatarZip" class="btn secondary" type="button">下载分层 PNG 包</button>
            <button id="avatarCancel" class="btn secondary" type="button" hidden>取消导出</button>
            <a id="avatarDownload" class="btn secondary" hidden>重新下载</a>
          </div>
          <progress id="avatarProgress" max="100" value="0" aria-label="导出进度" hidden></progress>
          <p id="avatarStatus" class="tool-status" role="status" hidden></p>
        </section>
      </div>
    </div>
  </section>`;
}

export function mountAvatarWorkspace(root, on) {
  const $ = (id) => root.querySelector("#" + id);
  const canvas = $("avatarPreview");
  const ctx = canvas.getContext("2d");
  const portrait = $("avatarPortrait");
  const portraitCtx = portrait.getContext("2d");
  const cards = [...root.querySelectorAll("[data-avatar-preset]")];
  let template = avatarPresets[0], image = null, pendingPhoto = null, photoVersion = 0;
  let open = false, playing;
  let animation = 0, elapsed = 0, lastTick = null, renderedIndex = -1;
  let worker = null, timer = null, downloadURL = null, thumbsReady = false;
  let mode = "studio";
  const onlyByMode = { studio: false, template: false, material: true };
  const modeButtons = { studio: "avatarModeStudio", template: "avatarModeTemplate", material: "avatarModeMaterial" };
  const modePanels = { studio: "avatarStudioSettings", template: "avatarTemplateSettings", material: "avatarMaterialSettings" };
  const material = mountAvatarMaterial(root, on, update);
  const studio = mountAvatarStudio(root, on, (dragging = false) => {
    if (!open || mode !== "studio") return;
    if (dragging) {
      if (worker) stopExport();
      if (downloadURL) clearDownload();
      status("avatarStatus", "");
      paint(Math.max(0, renderedIndex));
    } else update();
  });
  const ready = () => mode === "studio" ? studio.ready() : mode === "template" || material.ready();
  const editing = () => mode === "material" && material.editing();
  const moving = () => mode === "studio" ? studio.moving() : mode === "material" ? material.moving() && !editing() : current.motion !== "still";
  const duration = () => mode === "studio" ? studio.duration() : mode === "material" ? material.duration() : current.duration;

  const settings = () => ({
    id: template.id, colors: [$("avatarBaseColor").value, $("avatarAccentColor").value],
    width: Number($("avatarWidth").value), motion: $("avatarMotion").value,
    duration: Number($("avatarDuration").value), size: Number($("avatarSize").value), fps: Number($("avatarFPS").value),
  });
  let current = settings();
  const frameCount = () => Math.round(duration() * current.fps);
  const status = (id, message, error = false) => {
    const element = $(id);
    element.hidden = !message;
    element.textContent = message;
    element.classList.toggle("is-error", error);
  };
  function refreshPortrait() {
    portraitCtx.clearRect(0, 0, portrait.width, portrait.height);
    drawAvatarPreview(portraitCtx, portrait.width, image);
    portrait.hidden = $("avatarOnly").checked || editing();
  }
  function paint(index) {
    const phase = index / frameCount();
    if (mode === "studio") studio.paint(ctx, canvas.width, phase);
    else if (mode === "material") material.paint(ctx, canvas.width, phase);
    else drawAvatarFrame(ctx, canvas.width, current, phase);
    renderedIndex = index;
  }
  function tick(now) {
    if (!open || !playing || !moving()) return;
    if (lastTick !== null) elapsed = (elapsed + now - lastTick) % (duration() * 1000);
    lastTick = now;
    // A small tolerance keeps display-clock jitter from delaying a frame by a full refresh.
    const index = Math.floor((elapsed + .75) * current.fps / 1000) % frameCount();
    if (index !== renderedIndex) paint(index);
    animation = requestAnimationFrame(tick);
  }
  function syncPreview() {
    cancelAnimationFrame(animation);
    lastTick = null;
    $("avatarPlay").disabled = !moving();
    $("avatarPlay").textContent = !moving() ? "静止预览" : playing ? "暂停预览" : "播放预览";
    if (open && playing && moving()) animation = requestAnimationFrame(tick);
  }
  function syncExportButtons() {
    $("avatarSVGA").disabled = $("avatarWebp").disabled = $("avatarPNG").disabled = $("avatarZip").disabled = !ready() || editing() || !!worker;
  }
  function stopExport() {
    worker?.terminate();
    worker = null;
    clearTimeout(timer);
    $("avatarCancel").hidden = $("avatarProgress").hidden = true;
    syncExportButtons();
  }
  function clearDownload() {
    if (downloadURL) URL.revokeObjectURL(downloadURL);
    downloadURL = null;
    $("avatarDownload").removeAttribute("href");
    $("avatarDownload").hidden = true;
  }
  function update() {
    const wasExporting = !!worker;
    stopExport();
    clearDownload();
    status("avatarStatus", wasExporting ? "设置已变化，已取消本次导出。" : "");
    current = settings();
    $("avatarWidthValue").value = current.width;
    $("avatarDuration").disabled = current.motion === "still";
    const animated = moving();
    $("avatarFPS").disabled = !animated;
    $("avatarExportInfo").textContent = !ready() ? (mode === "studio" ? "请添加至少一个可见图层，并确认素材已加载。" : "请先上传头像框素材。")
      : editing() ? "请先应用或取消选区，再导出。"
      : !animated
      ? "仅导出透明边框。静止模式下 SVGA、WebP、PNG 均为单帧。"
      : `仅导出透明边框。预览、SVGA 2.0 与 WebP：${current.fps} FPS · ${frameCount()} 帧；PNG：首帧。`;
    refreshPortrait();
    elapsed = 0;
    paint(0);
    syncPreview();
  }
  function selectMode(next) {
    if (mode === next) return;
    onlyByMode[mode] = $("avatarOnly").checked;
    if (mode === "material") material.leave();
    if (mode === "studio") studio.leave();
    mode = next;
    for (const key of Object.keys(modeButtons)) {
      $(modeButtons[key]).setAttribute("aria-pressed", String(mode === key));
      $(modePanels[key]).hidden = mode !== key;
    }
    $("avatarZip").hidden = mode === "template";
    $("avatarLookName").textContent = mode === "studio" ? "图层工作室" : mode === "material" ? "上传素材" : template.name;
    $("avatarZip").textContent = mode === "studio" ? "下载分层 PNG 包" : "下载零件 PNG 包";
    $("avatarOnly").checked = onlyByMode[mode];
    if (mode === "studio") studio.open();
    update();
  }
  function selectTemplate(item) {
    template = item;
    for (const card of cards) card.setAttribute("aria-pressed", String(card.dataset.avatarPreset === item.id));
    $("avatarLookName").textContent = item.name;
    $("avatarBaseColor").value = item.colors[0];
    $("avatarAccentColor").value = item.colors[1];
    $("avatarWidth").value = item.width;
    $("avatarMotion").value = item.motion;
    $("avatarDuration").value = defaultDuration;
    update();
  }
  function clearPendingPhoto() {
    photoVersion++;
    if (pendingPhoto) URL.revokeObjectURL(pendingPhoto);
    pendingPhoto = null;
  }
  async function choosePhoto(file) {
    if (!file) return;
    clearPendingPhoto();
    if (!/\.(png|jpe?g|webp)$/i.test(file.name) || file.size > 10 * 1024 * 1024) {
      status("avatarPhotoStatus", "请选择不大于 10 MB 的 PNG、JPG 或 WebP 图片。", true);
      return;
    }
    const version = photoVersion;
    try {
      pendingPhoto = URL.createObjectURL(file);
      const candidate = new Image();
      candidate.src = pendingPhoto;
      await candidate.decode();
      if (version !== photoVersion) return;
      if (!candidate.naturalWidth || !candidate.naturalHeight) throw new Error();
      image = candidate;
      $("avatarOnly").checked = false;
      $("avatarRemove").hidden = false;
      refreshPortrait();
      status("avatarPhotoStatus", "预览头像已更换。");
    } catch {
      if (version === photoVersion) status("avatarPhotoStatus", "无法读取此图片，请换一张重试。", true);
    } finally {
      if (version === photoVersion) clearPendingPhoto();
    }
  }
  function exportFrame(format) {
    if (worker || !ready() || editing()) return;
    clearDownload();
    status("avatarStatus", "正在生成透明头像框…");
    $("avatarProgress").value = 0;
    $("avatarCancel").hidden = $("avatarProgress").hidden = false;
    const fail = (message) => {
      stopExport();
      status("avatarStatus", message, true);
    };
    try {
      const job = new Worker(workerURL);
      worker = job;
      syncExportButtons();
      timer = setTimeout(() => fail("生成超时，请缩短时长、隐藏不需要的图层或选择更小的尺寸。"), mode === "studio" ? 120000 : 60000);
      job.onerror = () => { if (worker === job) fail("无法启动导出，请刷新页面后重试。"); };
      job.onmessage = ({ data }) => {
        if (worker !== job) return;
        if (data.error) return fail(data.error);
        if (!data.bytes) { $("avatarProgress").value = data.progress; return; }
        stopExport();
        const link = $("avatarDownload");
        const mime = { png: "image/png", webp: "image/webp", zip: "application/zip", svga: "application/octet-stream" };
        downloadURL = URL.createObjectURL(new Blob([data.bytes], { type: mime[format] }));
        link.href = downloadURL;
        const name = mode === "studio" ? "工作室" : mode === "material" ? "素材" : template.name;
        link.download = `头像框-${name}${format === "zip" ? "-零件" : "-" + current.size}.${format}`;
        link.hidden = false;
        status("avatarStatus", format === "zip" ? "零件 PNG 已打包，均保留同一透明画布和原有位置。" : "头像框已生成，未包含预览头像。");
        link.click();
      };
      job.postMessage({ settings: { ...current, duration: duration() }, format, material: mode === "material" ? material.payload() : null, studio: mode === "studio" ? studio.payload() : null });
    } catch {
      fail("当前浏览器无法导出，请刷新或使用新版 Chrome 或 Edge。");
    }
  }
  for (const [key, id] of Object.entries(modeButtons)) on($(id), "click", () => selectMode(key));
  for (const [index, card] of cards.entries()) on(card, "click", () => selectTemplate(avatarPresets[index]));
  on($("avatarReset"), "click", () => selectTemplate(template));
  for (const id of ["avatarBaseColor", "avatarAccentColor", "avatarWidth"]) on($(id), "input", update);
  for (const id of ["avatarMotion", "avatarDuration", "avatarSize", "avatarFPS"]) on($(id), "change", update);
  on($("avatarPlay"), "click", () => { playing = !playing; syncPreview(); });
  on($("avatarOnly"), "change", refreshPortrait);
  on($("avatarBackground"), "change", () => { $("avatarStage").dataset.bg = $("avatarBackground").value; });
  on($("avatarUpload"), "click", () => $("avatarFile").click());
  on($("avatarFile"), "change", (event) => {
    choosePhoto(event.target.files[0]);
    event.target.value = "";
  });
  on($("avatarRemove"), "click", () => {
    clearPendingPhoto();
    image = null;
    $("avatarRemove").hidden = true;
    refreshPortrait();
    status("avatarPhotoStatus", "");
    $("avatarUpload").focus();
  });
  on($("avatarSVGA"), "click", () => exportFrame("svga"));
  on($("avatarWebp"), "click", () => exportFrame("webp"));
  on($("avatarPNG"), "click", () => exportFrame("png"));
  on($("avatarZip"), "click", () => exportFrame("zip"));
  on($("avatarCancel"), "click", () => { stopExport(); status("avatarStatus", "已取消，可以重新导出。"); $("avatarSVGA").focus(); });

  return {
    open() {
      open = true;
      playing ??= !matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!thumbsReady) {
        cards.forEach((card, index) => {
          const thumbnail = card.querySelector("canvas");
          drawAvatarFrame(thumbnail.getContext("2d"), thumbnail.width, avatarPresets[index]);
        });
        thumbsReady = true;
      }
      if (mode === "studio") studio.open();
      refreshPortrait();
      update();
    },
    leave() {
      open = false;
      studio.leave();
      material.leave();
      clearPendingPhoto();
      stopExport();
      clearDownload();
      cancelAnimationFrame(animation);
    },
  };
}
