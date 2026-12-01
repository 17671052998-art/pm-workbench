import { detectRideMatte, isRideKey, keyRideFrame, rideAvatarBox, rideColors, rideDimensions, rideLimits } from "./ride-art.js";
import { drawRideDemo, rideDemo } from "./ride-demo.js";
import { decodeYYHalves, repairRideWatermarks, rideFrameBox, validRideWatermarks, yyRide } from "./ride-compositing.js";

const workerURL = new URL("./ride-worker.js?v=2", document.currentScript.src);
const yyWorkerURL = new URL("./ride-yy-worker.js?v=1", document.currentScript.src);
const maxClip = rideLimits.seconds;
const fit = (value, min, max) => Math.min(max, Math.max(min, value));
const seconds = (value) => value.toFixed(2) + " 秒";
const portraitIcon = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="15" r="6" fill="#e7e8ff"/><path d="M8 33c1-8 5-12 12-12s11 4 12 12" fill="#e7e8ff"/></svg>';

export function renderRideCard() {
  return `<button id="rideToolOpen" class="tool-card" data-tool-category="design" type="button" aria-label="打开直播座驾设计工具" hidden>
    <span class="tool-card-art" aria-hidden="true"><svg class="tool-card-picture" viewBox="0 0 320 160">
      <defs><linearGradient id="rideCardGround"><stop stop-color="#171d43"/><stop offset="1" stop-color="#4540a2"/></linearGradient><linearGradient id="rideCardMetal" x1="0" x2="1" y2="1"><stop stop-color="#9befff"/><stop offset=".48" stop-color="#7a75f8"/><stop offset="1" stop-color="#b38fff"/></linearGradient></defs>
      <rect width="320" height="160" rx="18" fill="url(#rideCardGround)"/><circle cx="235" cy="43" r="45" fill="#9184fc" opacity=".13"/>
      <path d="M55 106h210M70 122h180" stroke="#8179df" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>
      <path d="M76 101q-6-14 39-24l22-25q6-6 18-6h39q10 0 20 8l27 23q35 6 40 21l-8 12H96q-16 0-20-9Z" fill="url(#rideCardMetal)"/>
      <path d="m124 77 18-21q3-3 13-3h39q8 0 14 6l19 18Z" fill="#28305d"/>
      <path d="M87 96q15-11 40-11m110 0 30 8" fill="none" stroke="#bdf6ff" stroke-width="4" stroke-linecap="round"/>
      <circle cx="115" cy="109" r="13" fill="#22274c" stroke="#9aeaff" stroke-width="3"/><circle cx="240" cy="109" r="13" fill="#22274c" stroke="#9aeaff" stroke-width="3"/>
      <circle cx="63" cy="51" r="20" fill="#5757a8" stroke="#afa8ff" stroke-width="2"/><circle cx="63" cy="46" r="5.5" fill="#e7e8ff"/><path d="M53 61q2-9 10-9t10 9" fill="#e7e8ff"/><path d="M90 52h25" stroke="#ada4fb" stroke-width="2" stroke-dasharray="3 4"/>
    </svg></span>
    <span class="tool-card-content"><span class="tool-card-title">直播座驾设计</span><span class="tool-card-description">视频去底、去水印、配乐与头像框，导出 YY MP4 或 SVGA</span><span class="tool-card-meta"><span class="badge green">本地制作</span><span>进入工具 <b aria-hidden="true">→</b></span></span></span>
  </button>`;
}

export function renderRideWorkspace() {
  return `<section id="rideWorkspace" class="panel tool-workspace" aria-labelledby="rideTitle" hidden>
    <header class="panel-head"><div class="tool-workspace-title"><button id="rideBack" class="tool-back" type="button" aria-label="返回工具箱">←</button><div><h2 id="rideTitle" tabindex="-1">直播座驾设计</h2><p>用一段视频做座驾，给直播用户留一个可替换的头像位置。</p></div></div><span class="doc-tag">文件仅本地处理</span></header>
    <div class="ride-editor">
      <section aria-labelledby="ridePreviewTitle">
        <div class="avatar-section-title"><h3 id="ridePreviewTitle">座驾预览</h3><span id="ridePreviewLabel">等待导入</span></div>
        <div class="ride-stage" id="rideStage" data-bg="dark">
          <div class="ride-empty" id="rideEmpty">
            <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="9" width="34" height="30" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 18 10 6-10 6Z" fill="currentColor"/></svg>
            <strong>还没有座驾素材</strong><span>导入一段视频，或先用示例练手。</span>
            <button id="rideDemoEmpty" type="button" class="btn primary">试用示例座驾</button>
          </div>
          <div id="rideMediaBox" class="ride-media" hidden>
            <canvas id="rideCanvas" role="img" aria-label="座驾去底效果预览"></canvas>
            <button id="rideAvatarMarker" class="ride-marker" type="button" aria-label="头像位置，可拖动或按方向键移动" title="拖动调整头像位置">
              ${portraitIcon}<img id="rideAvatarImage" alt="" hidden>
            </button>
            <img id="rideFramePreview" class="ride-frame-preview" alt="已上传的头像框" hidden>
            <div id="rideWatermarkOverlay" class="ride-wm-overlay" aria-hidden="true" hidden></div>
          </div>
        </div>
        <div id="ridePreviewTools" hidden>
          <div class="avatar-preview-actions">
            <button id="ridePlay" class="btn secondary" type="button">播放</button>
            <label>底色 <select id="rideStageColor"><option value="dark">深色</option><option value="checker">透明棋盘</option><option value="light">浅色</option></select></label>
            <label><input id="rideOriginal" type="checkbox"> 看原视频</label>
          </div>
          <label class="ride-timeline"><span id="rideTimeLabel">0.00 秒</span><input id="rideTimeline" type="range" aria-label="预览进度" min="0" value="0" step="0.01"></label>
          <p id="ridePreviewHelp" class="tool-hint">拖动圆形头像位，放到座驾想展示头像的地方。</p>
        </div>
        <video id="rideVideo" muted playsinline preload="auto" hidden></video>
        <audio id="rideMusicPreview" preload="metadata" hidden></audio>
      </section>
      <div>
        <fieldset id="rideDesign" class="ride-design">
          <section class="avatar-step" aria-labelledby="rideSourceTitle">
            <div class="avatar-section-title"><h3 id="rideSourceTitle"><span class="avatar-step-num">1</span> 导入座驾视频</h3></div>
            <div class="ride-row"><input id="rideFile" class="tool-file-input" type="file" accept=".mp4,.webm,.mov,video/mp4,video/webm,video/quicktime" tabindex="-1" aria-label="选择座驾视频"><button id="ridePick" class="btn primary" type="button">选择视频</button><button id="rideDemo" class="btn secondary" type="button">试用示例</button></div>
            <p class="tool-hint" id="rideSourceInfo">支持浏览器可播放的 MP4、WebM、MOV，最大 80 MB。</p>
            <p id="rideSourceStatus" class="tool-status" role="status" hidden></p>
            <details id="rideAlphaSettings" class="ride-details" hidden><summary>素材透明格式</summary><label class="ride-enable"><input id="rideYYInput" type="checkbox"> 素材已是 YY 左彩右遮罩</label><p class="tool-hint">开启后直接还原右侧遮罩，不再按颜色去底。</p></details>
            <details id="rideTrim" class="ride-details" hidden><summary>裁剪片段</summary><div class="ride-field-grid"><label class="form-label">开始（秒）<input id="rideStart" type="number" min="0" value="0" step="0.01"></label><label class="form-label">结束（秒）<input id="rideEnd" type="number" min="0" step="0.01"></label></div><p class="tool-hint">单次最多导出 8 秒。较长的视频默认取前 8 秒，可改用其他片段。</p></details>
          </section>
          <section class="avatar-step" aria-labelledby="rideMatteTitle">
            <div class="avatar-section-title"><h3 id="rideMatteTitle"><span class="avatar-step-num">2</span> 去背景</h3></div>
            <div class="ride-row ride-matte-row">
              <label class="form-label">背景类型<select id="rideMatte"><option value="auto">自动识别（推荐）</option><option value="green">绿幕</option><option value="blue">蓝幕</option><option value="black">黑底</option><option value="white">白底</option><option value="custom">自定义颜色</option><option value="none">不去底</option></select></label>
              <button id="rideSample" class="btn secondary" type="button" aria-pressed="false" disabled>从画面取色</button>
            </div>
            <p id="rideMatteHint" class="tool-hint">适合绿幕、蓝幕或近纯色背景，复杂场景不做人物识别。</p>
            <details class="ride-details"><summary>微调去底</summary><div class="ride-row">
              <label class="form-label ride-color-label">自定义底色<input id="rideColor" value="#00c532" type="color"></label>
              <label class="form-label ride-tune">去底强度 <output id="rideStrengthValue" for="rideStrength">35</output><input id="rideStrength" min="0" max="100" value="35" type="range"></label>
            </div><p class="tool-hint">有残边可以稍微加大强度；主体也被去掉时请调低。</p></details>
            <details class="ride-details" id="rideWatermarkSettings"><summary>视频去水印</summary>
              <div class="ride-row"><button id="rideWatermarkPick" class="btn secondary" type="button" aria-pressed="false" disabled>框选水印</button><button id="rideWatermarkClear" class="avatar-reset" type="button" hidden>清除选区</button></div>
              <p id="rideWatermarkStatus" class="tool-hint" role="status">在预览上框住固定水印，逐帧用周边像素修补。最多 3 处。</p>
            </details>
          </section>
          <section class="avatar-step" aria-labelledby="rideAvatarTitle">
            <div class="avatar-section-title"><h3 id="rideAvatarTitle"><span class="avatar-step-num">3</span> 头像、头像框与配乐</h3><label class="ride-enable"><input id="rideAvatarOn" type="checkbox" checked> 启用头像位</label></div>
            <div id="rideAvatarFields">
              <div class="ride-field-grid">
                <label class="form-label">头像 Key<input id="rideKey" value="avatar" maxlength="40" spellcheck="false" autocomplete="off" aria-describedby="rideKeyHelp"></label>
                <label class="form-label ride-tune">头像大小 <output id="rideAvatarSizeValue" for="rideAvatarSize">22%</output><input id="rideAvatarSize" type="range" min="8" max="55" value="22"></label>
              </div>
              <p id="rideKeyHelp" class="tool-hint">Key 就是客户端替换头像用的名字。不知道填什么时，保留 avatar。</p>
              <div class="ride-row"><input id="rideAvatarFile" class="tool-file-input" type="file" accept="image/png,image/jpeg,image/webp" tabindex="-1" aria-label="选择试戴头像"><button id="rideAvatarPick" class="btn secondary" type="button">换张头像试戴</button><button id="rideAvatarReset" class="avatar-reset" type="button" hidden>恢复示例头像</button></div>
              <p id="rideAvatarStatus" class="tool-status" role="status" hidden></p>
            </div>
            <details class="ride-details ride-extra"><summary>上传头像框</summary>
              <div class="ride-row"><input id="rideFrameFile" class="tool-file-input" type="file" accept="image/png,image/webp" tabindex="-1" aria-label="选择头像框文件"><button id="rideFramePick" class="btn secondary" type="button">选择头像框</button><button id="rideFrameRemove" class="avatar-reset" type="button" hidden>移除头像框</button></div>
              <p id="rideFrameStatus" class="tool-hint" role="status">支持静态透明 PNG、WebP，最大 10 MB。框随头像一起移动。</p>
              <div id="rideFrameFields" class="ride-field-grid" hidden>
                <label class="form-label">头像框 Key<input id="rideFrameKey" value="avatar_frame" maxlength="40" spellcheck="false" aria-describedby="rideFrameStatus"></label>
                <label class="form-label ride-tune">框大小 <output id="rideFrameScaleValue" for="rideFrameScale">130%</output><input id="rideFrameScale" type="range" min="85" max="200" value="130" step="1"></label>
              </div>
            </details>
            <details class="ride-details ride-extra"><summary>添加背景音乐</summary>
              <div class="ride-row"><input id="rideMusicFile" class="tool-file-input" type="file" accept="audio/*,.m4a,.aac,.wav,.mp3" tabindex="-1" aria-label="选择配乐文件"><button id="rideMusicPick" class="btn secondary" type="button">选择音乐</button><button id="rideMusicRemove" class="avatar-reset" type="button" hidden>移除音乐</button></div>
              <p id="rideMusicStatus" class="tool-hint" role="status">支持浏览器可读取的 MP3、WAV、M4A 等，最大 15 MB。音乐只合成到 YY MP4。</p>
              <label class="form-label ride-tune" id="rideMusicLevelField" hidden>配乐音量 <output id="rideMusicLevelValue" for="rideMusicLevel">75%</output><input id="rideMusicLevel" type="range" min="0" max="100" value="75"></label>
            </details>
          </section>
          <details class="ride-details ride-export-options"><summary>导出设置</summary><div class="ride-field-grid">
            <label class="form-label">最长边<select id="rideSize"><option value="360">360 px</option><option value="480" selected>480 px（推荐）</option><option value="720">720 px</option></select></label>
            <label class="form-label">帧率<select id="rideFps"><option value="12">12 FPS</option><option value="20" selected>20 FPS（推荐）</option><option value="24">24 FPS</option></select></label>
          </div></details>
        </fieldset>
        <div class="ride-export-bar">
          <p class="tool-hint" id="rideOutputInfo">导入视频后即可导出。</p>
          <div class="ride-row"><button id="rideYY" class="btn primary" type="button" disabled>下载 YY MP4</button><button id="rideSVGA" class="btn secondary" type="button" disabled>下载 SVGA</button><button id="rideWebP" class="btn secondary" type="button" disabled>下载动效 WebP</button><button id="ridePNG" class="btn secondary" type="button" disabled>下载首帧 PNG</button><button id="rideCancel" class="btn secondary" type="button" hidden>取消导出</button></div>
          <p class="tool-hint">YY MP4 固定为左彩右遮罩、1200 × 1300、24 FPS、5 秒。不足 5 秒时保留末帧，超过时取前 5 秒。</p>
          <progress id="rideProgress" max="100" value="0" aria-label="导出进度" hidden></progress>
          <p id="rideStatus" class="tool-status" role="status" hidden></p>
          <div class="ride-row"><a id="rideDownload" class="btn secondary" hidden>重新下载</a><button id="rideCopy" class="btn secondary" type="button" hidden>复制图层 Key</button></div>
          <p id="rideHandoff" class="tool-hint" hidden></p>
        </div>
      </div>
    </div>
  </section>`;
}

function awaitEvent(target, eventName, signal, action = () => {}) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) return reject(signal.reason);
    const cleanup = () => {
      clearTimeout(timer);
      target.removeEventListener(eventName, ok);
      target.removeEventListener("error", fail);
      signal.removeEventListener("abort", abort);
    };
    const ok = (event) => { cleanup(); resolve(event); };
    const fail = () => { cleanup(); reject(new Error("读取或编码失败。视频请优先使用 H.264 MP4 或 WebM。")); };
    const abort = () => { cleanup(); reject(signal.reason); };
    const timer = setTimeout(() => { cleanup(); reject(new Error("处理超时，请缩短片段或更换视频。")); }, 15000);
    target.addEventListener(eventName, ok, { once: true });
    target.addEventListener("error", fail, { once: true });
    signal.addEventListener("abort", abort, { once: true });
    try { action(); } catch (error) { cleanup(); reject(error); }
  });
}

export function mountRide(root, on) {
  const $ = (id) => root.querySelector("#" + id);
  const video = $("rideVideo"), canvas = $("rideCanvas"), marker = $("rideAvatarMarker");
  const audio = $("rideMusicPreview"), packedInput = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const status = (id, message, error = false) => {
    const target = $(id);
    target.textContent = message;
    target.hidden = !message;
    target.classList.toggle("is-error", error);
  };

  let source = null, mediaURL = null, load = null, task = null, downloadURL = null;
  let photoURL = null, pendingPhoto = null;
  let framePhoto = null, pendingFrame = null, music = null, musicToken = 0, musicLoading = false;
  let autoColor = null, picking = false;
  let watermarks = [], marking = false, markDrag = null;
  let playing = false, raf = 0, lastPaint = 0, playOrigin = 0, time = 0;
  let position = { x: .49, y: .4 }, dragging = null;

  const fps = () => Number($("rideFps").value);
  const avatar = () => ({
    key: $("rideKey").value.trim(), ...position, size: Number($("rideAvatarSize").value),
  });
  const frameKey = () => $("rideFrameKey").value.trim();
  const frameScale = () => Number($("rideFrameScale").value);
  const keys = () => [...($("rideAvatarOn").checked ? [avatar().key] : []), ...(framePhoto ? [frameKey()] : [])];
  const validKeys = () => keys().every(isRideKey) && new Set(keys().map((key) => key.toLowerCase())).size === keys().length;
  const yyInput = () => !!source && !source.demo && source.width % 2 === 0 && $("rideYYInput").checked;
  const sourceWidth = () => yyInput() ? source.width / 2 : source.width;
  function dimensions(yy = false) {
    if (!yy) return rideDimensions(sourceWidth(), source.height, Number($("rideSize").value));
    const scale = Math.min(yyRide.colorWidth / sourceWidth(), yyRide.height / source.height);
    return { width: Math.max(1, Math.round(sourceWidth() * scale)), height: Math.max(1, Math.round(source.height * scale)) };
  }
  function matte() {
    if (yyInput()) return null;
    const mode = $("rideMatte").value;
    if (mode === "auto") return autoColor?.color ?? null;
    if (mode === "custom") return $("rideColor").value;
    const label = { green: "绿幕", blue: "蓝幕", black: "黑底", white: "白底" };
    if (rideColors[mode]) return autoColor?.type === label[mode] ? autoColor.color : rideColors[mode];
    return null;
  }
  function clip() {
    if (!source) return null;
    const start = $("rideStart").valueAsNumber, end = $("rideEnd").valueAsNumber;
    if (!(start >= 0 && end <= source.duration + .001 && end - start >= .039 && end - start <= maxClip + .00001)) return null;
    return { start, end: Math.min(end, source.duration) };
  }
  function clearDownload() {
    if (downloadURL) URL.revokeObjectURL(downloadURL);
    downloadURL = null;
    $("rideDownload").removeAttribute("href");
    $("rideDownload").hidden = $("rideCopy").hidden = $("rideHandoff").hidden = true;
  }
  function showPicking(value) {
    picking = value;
    $("rideSample").setAttribute("aria-pressed", String(value));
    $("rideMediaBox").classList.toggle("is-picking", value);
    $("ridePreviewHelp").textContent = value ? "在原视频画面上点一下背景颜色。按 Esc 可取消。"
      : "拖动圆形头像位，也可以用方向键微调。";
  }
  function showMarking(value) {
    marking = value;
    markDrag = null;
    $("rideWatermarkPick").setAttribute("aria-pressed", String(value));
    $("rideMediaBox").classList.toggle("is-picking-watermark", value);
    $("ridePreviewHelp").textContent = value ? "在预览上拖出一个框，刚好盖住水印。按 Esc 退出。"
      : "拖动圆形头像位，也可以用方向键微调。";
    paintBoxes();
  }
  function paintBoxes() {
    const overlay = $("rideWatermarkOverlay");
    overlay.hidden = !marking;
    const boxes = markDrag?.box ? [...watermarks, markDrag.box] : watermarks;
    overlay.replaceChildren(...boxes.map(({ x, y, w, h }, i) => {
      const box = document.createElement("span");
      box.style.cssText = `left:${100 * x}%;top:${100 * y}%;width:${100 * w}%;height:${100 * h}%`;
      box.textContent = String(i + 1);
      return box;
    }));
  }
  function syncMarker() {
    const enabled = $("rideAvatarOn").checked;
    const clean = !source || picking || marking || $("rideOriginal").checked;
    marker.hidden = clean || (!enabled && !framePhoto);
    marker.classList.toggle("is-frame-anchor", !enabled);
    $("rideFramePreview").hidden = clean || !framePhoto;
    if (!source) return;
    const { width, height } = dimensions();
    const current = avatar();
    const { x, y, diameter } = rideAvatarBox(width, height, current);
    marker.style.left = x / width * 100 + "%";
    marker.style.top = y / height * 100 + "%";
    marker.style.width = diameter / width * 100 + "%";
    marker.style.height = diameter / height * 100 + "%";
    if (framePhoto) {
      const box = rideFrameBox({ x, y, diameter }, framePhoto.width, framePhoto.height, frameScale());
      const el = $("rideFramePreview");
      el.style.left = box.x / width * 100 + "%";
      el.style.top = box.y / height * 100 + "%";
      el.style.width = box.width / width * 100 + "%";
      el.style.height = box.height / height * 100 + "%";
    }
  }
  function sync() {
    const trimmed = clip(), key = avatar().key, enabled = $("rideAvatarOn").checked;
    $("rideDesign").disabled = !!task;
    $("ridePick").disabled = $("rideDemo").disabled = $("rideDemoEmpty").disabled = !!load;
    $("rideEmpty").hidden = !!source;
    $("rideMediaBox").hidden = $("ridePreviewTools").hidden = $("rideTrim").hidden = !source;
    $("rideAlphaSettings").hidden = !source || source.demo || source.width % 2 !== 0;
    $("ridePlay").textContent = playing ? "暂停" : "播放";
    $("ridePlay").disabled = $("rideTimeline").disabled = !source || !!task;
    $("rideSample").disabled = !source || yyInput() || !!task;
    $("rideMatte").disabled = yyInput();
    $("rideWatermarkPick").disabled = !source || !!task || (watermarks.length >= 3 && !marking);
    $("rideWatermarkClear").hidden = !watermarks.length;
    $("rideAvatarFields").hidden = !enabled;
    $("rideAvatarSizeValue").value = avatar().size + "%";
    $("rideStrengthValue").value = $("rideStrength").value;
    $("rideFrameFields").hidden = $("rideFrameRemove").hidden = !framePhoto;
    $("rideFrameScaleValue").value = frameScale() + "%";
    $("rideFrameKey").setAttribute("aria-invalid", String(!!framePhoto && !validKeys()));
    $("rideMusicLevelField").hidden = $("rideMusicRemove").hidden = !music;
    $("rideMusicLevelValue").value = $("rideMusicLevel").value + "%";
    $("ridePreviewLabel").textContent = source ? ($("rideOriginal").checked || picking ? "原视频" : "处理效果") : load ? "正在读取" : "等待导入";
    $("rideKey").setAttribute("aria-invalid", String(enabled && !isRideKey(key)));
    $("rideKeyHelp").textContent = isRideKey(key) ? "客户端用这个名字替换头像，不知道填什么时保留 avatar。"
      : "请以字母开头，只使用字母、数字、下划线或短横线，不超过 40 位；不要使用保留名称。";
    $("rideMatteHint").textContent = yyInput() ? "已用右侧遮罩还原透明画面。" : $("rideMatte").value === "auto" && source
      ? (autoColor ? "检测到" + autoColor.type + "，已自动去底。" : "未识别到常见纯色底，保留原画面。可手动取色。")
      : "适合绿幕、蓝幕或近纯色背景，复杂场景不做人物识别。";
    const unavailable = !trimmed || !!task || !!pendingFrame;
    $("rideSVGA").disabled = unavailable || !validKeys();
    $("rideWebP").disabled = $("ridePNG").disabled = unavailable;
    $("rideYY").disabled = unavailable || musicLoading;
    $("rideCancel").hidden = $("rideProgress").hidden = !task;
    if (trimmed) {
      const { width, height } = dimensions();
      $("rideOutputInfo").textContent = `当前片段：${width} × ${height} px · ${seconds(trimmed.end - trimmed.start)} · ${fps()} FPS。`
        + (validKeys() ? "SVGA 可保留图层 Key；YY MP4 合成框图与配乐，不含试戴照片。" : "请检查头像与头像框 Key：名称必须有效且不能重复。");
    } else $("rideOutputInfo").textContent = source ? "请确认片段起止时间，单次最多 8 秒。" : "导入视频后即可导出。";
    syncMarker();
  }
  function drawRaw(target, width, height, at) {
    target.clearRect(0, 0, width, height);
    if (source.demo) drawRideDemo(target, width, height, at);
    else if (video.readyState >= 2) {
      if (yyInput()) decodeYYHalves(target, video, width, height, packedInput);
      else target.drawImage(video, 0, 0, width, height);
    }
  }
  function paint() {
    if (!source || task) return;
    const { width, height } = dimensions();
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      staticWidth();
    }
    drawRaw(ctx, width, height, time);
    if (!$("rideOriginal").checked && !picking && !marking) {
      if (watermarks.length) {
        const pixels = ctx.getImageData(0, 0, width, height);
        repairRideWatermarks(pixels, watermarks);
        ctx.putImageData(pixels, 0, 0);
      }
      keyRideFrame(ctx, width, height, matte(), Number($("rideStrength").value));
    }
    $("rideTimeline").value = time;
    $("rideTimeLabel").textContent = seconds(time);
  }
  function staticWidth() {
    const box = $("rideMediaBox");
    box.style.aspectRatio = canvas.width + " / " + canvas.height;
    // Tall media is capped in height without stretching the frame.
    box.style.width = "min(100%, " + Math.round(350 * canvas.width / canvas.height) + "px)";
  }
  function pause() {
    playing = false;
    video.pause();
    audio.pause();
    cancelAnimationFrame(raf);
    $("ridePlay").textContent = "播放";
  }
  function tick(now) {
    if (!playing || !source || task) return;
    const range = clip();
    if (!range) { pause(); return; }
    if (source.demo) time = range.start + ((now - playOrigin) / 1000 % (range.end - range.start) + range.end - range.start) % (range.end - range.start);
    else {
      time = video.currentTime;
      if (time >= range.end - .01 || video.ended) {
        video.currentTime = range.start;
        time = range.start;
        if (video.paused) video.play().catch(pause);
      }
    }
    if (now - lastPaint >= 33 && (source.demo || !video.seeking)) {
      paint();
      if (music && audio.readyState > 0) {
        const expected = Math.max(0, time - range.start);
        if (expected < music.buffer.duration && Math.abs(audio.currentTime - expected) > .3) {
          audio.currentTime = expected;
          if (audio.paused) audio.play().catch(() => {});
        }
      }
      lastPaint = now;
    }
    raf = requestAnimationFrame(tick);
  }
  function play() {
    if (playing) { pause(); return; }
    const range = clip();
    if (!range || task) return;
    if (time < range.start || time >= range.end - .02) time = range.start;
    playing = true;
    $("ridePlay").textContent = "暂停";
    if (source.demo) playOrigin = performance.now() - (time - range.start) * 1000;
    else {
      if (Math.abs(video.currentTime - time) > .004) video.currentTime = time;
      video.play().catch(() => {
        if (playing) {
          pause();
          status("rideSourceStatus", "浏览器未能播放该视频，请重试或换一段素材。", true);
        }
      });
    }
    if (music) {
      const at = time - range.start;
      if (at < music.buffer.duration) {
        audio.currentTime = Math.max(0, at);
        audio.play().catch(() => {});
      }
    }
    raf = requestAnimationFrame(tick);
  }
  function previewAt(at) {
    if (!source || task) return;
    pause();
    time = fit(at, 0, Math.max(0, source.duration - .004));
    if (source.demo || (!video.seeking && Math.abs(video.currentTime - time) < .004)) paint();
    else video.currentTime = time;
  }
  on(video, "seeked", () => { if (source && !playing && !task) paint(); });
  function clearSource() {
    pause();
    load?.abort();
    load = null;
    source = null;
    autoColor = null;
    showPicking(false);
    showMarking(false);
    watermarks = [];
    $("rideYYInput").checked = false;
    $("rideWatermarkStatus").textContent = "在预览上框住固定水印，逐帧用周边像素修补。最多 3 处。";
    if (mediaURL) {
      video.removeAttribute("src");
      video.load();
      URL.revokeObjectURL(mediaURL);
      mediaURL = null;
    }
    clearDownload();
  }
  function setSource(info) {
    source = info;
    position = { x: .49, y: .4 };
    time = 0;
    $("rideStart").value = 0;
    $("rideEnd").value = Math.min(Math.floor(info.duration * 1000) / 1000, maxClip);
    $("rideTimeline").max = info.duration;
    $("rideTrim").open = info.duration > maxClip + .005;
    $("rideAlphaSettings").open = !info.demo && info.width === yyRide.width && info.height === yyRide.height;
    $("rideMatte").value = "auto";
    $("rideStrength").value = 35;
    $("rideOriginal").checked = false;
    const { width, height } = dimensions();
    canvas.width = width;
    canvas.height = height;
    staticWidth();
    drawRaw(ctx, width, height, 0);
    autoColor = detectRideMatte(ctx, width, height);
    $("rideSourceInfo").textContent = `${info.name} · ${info.width} × ${info.height} · ${seconds(info.duration)}`
      + ($("rideAlphaSettings").open ? "。已是左彩右遮罩？请在下方开启 YY 素材模式。" : "");
    status("rideSourceStatus", "");
    status("rideStatus", "");
    sync();
    paint();
  }
  function useDemo() {
    if (task) return;
    clearSource();
    setSource({ ...rideDemo, demo: true, name: "示例 · 星光座驾" });
  }
  async function useFile(file) {
    if (!file || task) return;
    if (!/\.(mp4|webm|mov)$/i.test(file.name) || file.size > rideLimits.bytes) {
      status("rideSourceStatus", "请选择 80 MB 以内的 MP4、WebM 或 MOV 视频。", true);
      return;
    }
    clearSource();
    const controller = new AbortController();
    load = controller;
    status("rideSourceStatus", "正在读取视频和识别底色…");
    mediaURL = URL.createObjectURL(file);
    sync();
    try {
      await awaitEvent(video, "loadeddata", controller.signal, () => { video.src = mediaURL; video.load(); });
      if (load !== controller) return;
      if (video.duration === Infinity) {
        // Local WebM recordings can omit the duration header until the end is reached.
        await awaitEvent(video, "seeked", controller.signal, () => { video.currentTime = 1e10; });
        await awaitEvent(video, "seeked", controller.signal, () => { video.currentTime = 0; });
      }
      if (!Number.isFinite(video.duration) || video.duration < .04 || !video.videoWidth || !video.videoHeight) {
        throw new Error("视频时长或尺寸无效，请换用其他素材。");
      }
      load = null;
      setSource({ width: video.videoWidth, height: video.videoHeight, duration: video.duration, name: file.name });
    } catch (error) {
      if (load !== controller) return;
      clearSource();
      $("rideSourceInfo").textContent = "支持浏览器可播放的 MP4、WebM、MOV，最大 80 MB。";
      status("rideSourceStatus", error.message, true);
      sync();
    }
  }
  function change({ paintFrame = true } = {}) {
    if (task) return;
    clearDownload();
    status("rideStatus", "");
    sync();
    if (paintFrame) paint();
  }
  function resetPhoto() {
    if (pendingPhoto) URL.revokeObjectURL(pendingPhoto);
    if (photoURL) URL.revokeObjectURL(photoURL);
    pendingPhoto = photoURL = null;
    $("rideAvatarImage").removeAttribute("src");
    $("rideAvatarImage").hidden = $("rideAvatarReset").hidden = true;
    status("rideAvatarStatus", "");
  }
  async function usePhoto(file) {
    if (!file || task) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 10 * 1024 * 1024) {
      status("rideAvatarStatus", "请选择 10 MB 以内的 PNG、JPG 或 WebP。", true);
      return;
    }
    if (pendingPhoto) URL.revokeObjectURL(pendingPhoto);
    const url = URL.createObjectURL(file);
    pendingPhoto = url;
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      if (pendingPhoto !== url) return;
      if (photoURL) URL.revokeObjectURL(photoURL);
      photoURL = url;
      pendingPhoto = null;
      $("rideAvatarImage").src = url;
      $("rideAvatarImage").hidden = $("rideAvatarReset").hidden = false;
      status("rideAvatarStatus", "试戴头像已更换，不会放入导出文件。");
    } catch {
      if (pendingPhoto !== url) return;
      pendingPhoto = null;
      URL.revokeObjectURL(url);
      status("rideAvatarStatus", "无法读取图片，请换一张试试。", true);
    }
  }
  function resetFrame() {
    if (pendingFrame) URL.revokeObjectURL(pendingFrame);
    if (framePhoto) URL.revokeObjectURL(framePhoto.url);
    pendingFrame = framePhoto = null;
    $("rideFramePreview").removeAttribute("src");
    $("rideFrameStatus").textContent = "支持静态透明 PNG、WebP，最大 10 MB。框随头像一起移动。";
  }
  async function useFrame(file) {
    if (!file || task) return;
    if (!/\.(png|webp)$/i.test(file.name) || file.size > 10 * 1024 * 1024) {
      $("rideFrameStatus").textContent = "请选择 10 MB 以内的透明 PNG 或 WebP 图片。";
      return;
    }
    if (pendingFrame) URL.revokeObjectURL(pendingFrame);
    const url = URL.createObjectURL(file);
    pendingFrame = url;
    $("rideFrameStatus").textContent = "正在读取头像框…";
    sync();
    let image;
    try {
      image = await createImageBitmap(file);
      if (pendingFrame !== url) return;
      if (!image.width || !image.height || image.width * image.height > 16000000) throw new Error();
      // Use a real static PNG for both preview and export, even if the original WebP animates.
      const flat = document.createElement("canvas");
      const size = rideDimensions(image.width, image.height, 720);
      flat.width = size.width; flat.height = size.height;
      flat.getContext("2d").drawImage(image, 0, 0, flat.width, flat.height);
      const blob = await new Promise((resolve) => flat.toBlob(resolve, "image/png"));
      if (pendingFrame !== url) return;
      if (!blob) throw new Error();
      resetFrame();
      framePhoto = { blob, url: URL.createObjectURL(blob), width: flat.width, height: flat.height };
      $("rideFramePreview").src = framePhoto.url;
      $("rideFrameStatus").textContent = file.name + " · 最上层，随头像移动。SVGA 保留独立 Key。";
      change();
    } catch {
      if (pendingFrame !== url) return;
      URL.revokeObjectURL(url);
      pendingFrame = null;
      $("rideFrameStatus").textContent = "无法读取头像框，请使用较小的透明 PNG 或 WebP。";
      sync();
    } finally { image?.close(); }
  }
  function resetMusic() {
    musicToken++;
    musicLoading = false;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    if (music) URL.revokeObjectURL(music.url);
    music = null;
    $("rideMusicStatus").textContent = "支持浏览器可读取的 MP3、WAV、M4A 等，最大 15 MB。音乐只合成到 YY MP4。";
  }
  async function useMusic(file) {
    if (!file || task) return;
    if (file.size > 15 * 1024 * 1024) {
      $("rideMusicStatus").textContent = "请选择 15 MB 以内的音乐。";
      return;
    }
    const token = ++musicToken;
    musicLoading = true;
    $("rideMusicStatus").textContent = "正在读取音乐…";
    sync();
    try {
      const decoder = new OfflineAudioContext(2, 1, 48000);
      const buffer = await decoder.decodeAudioData(await file.arrayBuffer());
      if (token !== musicToken) return;
      if (!buffer.length || buffer.duration > 180) throw new Error("请选择 3 分钟以内的音乐。");
      resetMusic();
      music = { url: URL.createObjectURL(file), buffer };
      audio.src = music.url;
      audio.volume = Number($("rideMusicLevel").value) / 100;
      $("rideMusicStatus").textContent = file.name + " · " + seconds(buffer.duration) + "，只取开头与座驾对齐。";
      change();
    } catch {
      if (token === musicToken) {
        musicLoading = false;
        $("rideMusicStatus").textContent = "无法使用这段音乐。请换用较短的 MP3、WAV 或 M4A。";
        sync();
      }
    }
  }
  function musicPCM() {
    if (!music) return null;
    const { buffer } = music;
    const length = yyRide.seconds * 48000;
    const take = Math.min(length, buffer.length), result = new Float32Array(length * 2);
    const volume = Number($("rideMusicLevel").value) / 100;
    for (let c = 0; c < 2; c++) {
      const channel = buffer.getChannelData(Math.min(c, buffer.numberOfChannels - 1));
      for (let i = 0; i < take; i++) {
        const fade = Math.min(1, (take - i - 1) / 5760);
        result[c * length + i] = channel[i] * fade * volume;
      }
    }
    return result;
  }
  async function exportFile(format) {
    const range = clip(), yy = format === "yy";
    if (!range || task || pendingFrame || (yy && musicLoading) || (format === "svga" && !validKeys())) return;
    pause();
    showPicking(false);
    showMarking(false);
    clearDownload();
    const previousTime = time, info = source;
    const controller = new AbortController();
    let worker;
    try { worker = new Worker(yy ? yyWorkerURL : workerURL); } catch { status("rideStatus", "无法启动导出，请使用新版 Chrome 或 Edge。", true); return; }
    task = { controller, worker };
    const { signal } = controller;
    $("rideProgress").value = 0;
    sync();
    const wait = async (message, transfer = []) => {
      const { data } = await awaitEvent(worker, "message", signal, () => worker.postMessage(message, transfer));
      if (data.error) throw new Error(data.error);
      return data;
    };
    const { start, end } = range;
    const { width, height } = dimensions(yy);
    const rate = yy ? yyRide.fps : fps();
    const frames = yy ? yyRide.frames : format === "png" ? 1 : Math.max(1, Math.round((end - start) * rate));
    const slot = format === "svga" && $("rideAvatarOn").checked ? avatar() : null;
    const frame = framePhoto ? { blob: framePhoto.blob, key: frameKey(), scale: frameScale(), anchor: avatar() } : null;
    const capture = document.createElement("canvas");
    capture.width = width;
    capture.height = height;
    const buffer = capture.getContext("2d", { willReadFrequently: true });
    try {
      const pcm = yy ? musicPCM() : null;
      await wait({ type: "start", width, height, frames, fps: rate, format, avatar: yy ? avatar() : slot,
        color: matte(), strength: Number($("rideStrength").value), frame, music: pcm, watermarks }, pcm ? [pcm.buffer] : []);
      for (let i = 0; i < frames; i++) {
        const at = Math.max(start, Math.min(end - .004, start + i / rate));
        if (!info.demo && (video.seeking || Math.abs(video.currentTime - at) >= .003)) {
          await awaitEvent(video, "seeked", signal, () => { video.currentTime = at; });
        }
        signal.throwIfAborted();
        drawRaw(buffer, width, height, at);
        const pixels = buffer.getImageData(0, 0, width, height);
        status("rideStatus", `正在处理 ${i + 1} / ${frames} 帧…`);
        await wait({ type: "frame", pixels }, [pixels.data.buffer]);
        $("rideProgress").value = (i + 1) / frames * 94;
      }
      status("rideStatus", "正在打包文件…");
      const { bytes } = await wait({ type: "finish" });
      if (signal.aborted) return;
      const mime = { yy: "video/mp4", svga: "application/octet-stream", webp: "image/webp", png: "image/png" }[format];
      downloadURL = URL.createObjectURL(new Blob([bytes], { type: mime }));
      const link = $("rideDownload");
      link.href = downloadURL;
      link.download = (info.demo ? "示例座驾" : info.name.replace(/\.[^.]+$/, "")) + (yy ? "-YY.mp4" : "-直播座驾." + format);
      link.hidden = false;
      $("rideCopy").hidden = format !== "svga" || (!slot && !frame);
      $("rideHandoff").hidden = !yy && (format !== "svga" || (!slot && !frame));
      if (yy) $("rideHandoff").textContent = "YY MP4 已合成座驾" + (frame ? "、头像框" : "") + (music ? "和配乐" : "") + "。MP4 不含动态 Key；需要客户端替换时请另导出 SVGA。";
      else if (slot) {
        const { diameter } = rideAvatarBox(width, height, slot);
        $("rideHandoff").textContent = `交接给开发：头像 Key「${slot.key}」，建议传入 ${diameter} × ${diameter} px 的圆形透明头像。播放器未替换时头像位为空。`;
      } else $("rideHandoff").textContent = "";
      if (format === "svga" && frame) $("rideHandoff").textContent += ` 头像框 Key「${frame.key}」，未替换时使用已上传的框图。`;
      status("rideStatus", "已生成并开始下载。");
      link.click();
    } catch (error) {
      if (!signal.aborted) status("rideStatus", error.message || "导出失败，请重试。", true);
    } finally {
      worker.terminate();
      if (task?.controller === controller) {
        task = null;
        sync();
        previewAt(previousTime);
      }
    }
  }

  on($("ridePick"), "click", () => $("rideFile").click());
  on($("rideFile"), "change", (event) => { useFile(event.target.files[0]); event.target.value = ""; });
  on($("rideDemo"), "click", useDemo);
  on($("rideDemoEmpty"), "click", useDemo);
  on($("ridePlay"), "click", play);
  on($("rideTimeline"), "input", (event) => previewAt(Number(event.target.value)));
  on($("rideStageColor"), "change", () => { $("rideStage").dataset.bg = $("rideStageColor").value; });
  on($("rideOriginal"), "change", () => { sync(); paint(); });
  on($("rideSample"), "click", () => {
    if (!source || task || yyInput()) return;
    pause();
    showMarking(false);
    showPicking(!picking);
    sync();
    paint();
  });
  on($("rideWorkspace"), "keydown", (event) => {
    if (picking && event.key === "Escape") { showPicking(false); sync(); paint(); }
    if (marking && event.key === "Escape") { showMarking(false); sync(); paint(); }
  });
  on($("rideYYInput"), "change", () => {
    showPicking(false);
    showMarking(false);
    watermarks = [];
    $("rideWatermarkStatus").textContent = "视频布局已改变，请重新框选水印。";
    change();
  });
  on($("rideWatermarkPick"), "click", () => {
    if (!source || task) return;
    pause();
    showPicking(false);
    showMarking(!marking);
    sync();
    paint();
  });
  on($("rideWatermarkClear"), "click", () => {
    watermarks = [];
    showMarking(false);
    $("rideWatermarkStatus").textContent = "已清除水印选区。";
    change();
  });
  const media = $("rideMediaBox");
  const pointInMedia = (event) => {
    const r = media.getBoundingClientRect();
    return { x: fit((event.clientX - r.left) / r.width, 0, 1), y: fit((event.clientY - r.top) / r.height, 0, 1) };
  };
  function moveMark(event) {
    if (!markDrag || markDrag.id !== event.pointerId) return;
    const start = markDrag.start, end = pointInMedia(event);
    markDrag.box = { x: Math.min(start.x, end.x), y: Math.min(start.y, end.y), w: Math.abs(end.x - start.x), h: Math.abs(end.y - start.y) };
    paintBoxes();
  }
  on(media, "pointerdown", (event) => {
    if (!marking || task || event.button !== 0) return;
    markDrag = { id: event.pointerId, start: pointInMedia(event) };
    media.setPointerCapture(event.pointerId);
  });
  on(media, "pointermove", moveMark);
  on(media, "pointerup", (event) => {
    if (!markDrag || markDrag.id !== event.pointerId) return;
    moveMark(event);
    const box = markDrag.box;
    markDrag = null;
    if (box.w < .01 || box.h < .01 || !validRideWatermarks([...watermarks, box])) {
      $("rideWatermarkStatus").textContent = "请框住实际水印，避免范围过大；最多 3 处。";
      paintBoxes();
      return;
    }
    watermarks.push(box);
    showMarking(false);
    $("rideWatermarkStatus").textContent = `已修补 ${watermarks.length} 处固定水印。播放预览确认，无需逐帧框选。`;
    change();
  });
  on(media, "pointercancel", () => { markDrag = null; paintBoxes(); });
  on($("rideMediaBox"), "click", (event) => {
    if (!picking || !source || task) return;
    const rect = canvas.getBoundingClientRect();
    const x = fit(Math.floor((event.clientX - rect.left) / rect.width * canvas.width), 0, canvas.width - 1);
    const y = fit(Math.floor((event.clientY - rect.top) / rect.height * canvas.height), 0, canvas.height - 1);
    const rgba = ctx.getImageData(x, y, 1, 1).data;
    $("rideColor").value = "#" + [...rgba.slice(0, 3)].map((v) => v.toString(16).padStart(2, "0")).join("");
    $("rideMatte").value = "custom";
    $("rideOriginal").checked = false;
    showPicking(false);
    change();
  });
  on($("rideColor"), "input", () => { $("rideMatte").value = "custom"; change(); });
  on($("rideStrength"), "input", () => change());
  on($("rideAvatarSize"), "input", () => change({ paintFrame: false }));
  on($("rideKey"), "input", () => change({ paintFrame: false }));
  for (const id of ["rideMatte", "rideAvatarOn", "rideSize", "rideFps"]) on($(id), "change", () => change());
  for (const id of ["rideFrameKey", "rideFrameScale"]) on($(id), "input", () => change({ paintFrame: false }));
  on($("rideFramePick"), "click", () => $("rideFrameFile").click());
  on($("rideFrameFile"), "change", (event) => { useFrame(event.target.files[0]); event.target.value = ""; });
  on($("rideFrameRemove"), "click", () => { resetFrame(); change(); $("rideFramePick").focus(); });
  on($("rideMusicPick"), "click", () => $("rideMusicFile").click());
  on($("rideMusicFile"), "change", (event) => { useMusic(event.target.files[0]); event.target.value = ""; });
  on($("rideMusicRemove"), "click", () => { resetMusic(); change(); $("rideMusicPick").focus(); });
  on($("rideMusicLevel"), "input", () => {
    audio.volume = Number($("rideMusicLevel").value) / 100;
    change({ paintFrame: false });
  });
  for (const id of ["rideStart", "rideEnd"]) on($(id), "input", () => {
    pause();
    change({ paintFrame: false });
    if (clip()) previewAt(clip().start);
  });
  on(marker, "pointerdown", (event) => {
    if (event.button !== 0 || task) return;
    const rect = $("rideMediaBox").getBoundingClientRect(), from = marker.getBoundingClientRect();
    dragging = { id: event.pointerId, dx: event.clientX - from.left - from.width / 2, dy: event.clientY - from.top - from.height / 2, rect };
    marker.setPointerCapture(event.pointerId);
  });
  on(marker, "pointermove", (event) => {
    if (dragging?.id !== event.pointerId || task) return;
    const { rect, dx, dy } = dragging;
    position = { x: fit((event.clientX - rect.left - dx) / rect.width, 0, 1), y: fit((event.clientY - rect.top - dy) / rect.height, 0, 1) };
    change({ paintFrame: false });
  });
  for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) on(marker, event, () => { dragging = null; });
  on(marker, "keydown", (event) => {
    const dirs = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const direction = dirs[event.key];
    if (!direction || task) return;
    event.preventDefault();
    const { width, height } = dimensions();
    const current = rideAvatarBox(width, height, avatar());
    const step = event.shiftKey ? 10 : 3;
    position = {
      x: fit((current.x + current.diameter / 2 + direction[0] * step) / width, 0, 1),
      y: fit((current.y + current.diameter / 2 + direction[1] * step) / height, 0, 1),
    };
    change({ paintFrame: false });
  });
  on($("rideAvatarPick"), "click", () => $("rideAvatarFile").click());
  on($("rideAvatarFile"), "change", (event) => { usePhoto(event.target.files[0]); event.target.value = ""; });
  on($("rideAvatarReset"), "click", resetPhoto);
  for (const [id, format] of [["rideYY", "yy"], ["rideSVGA", "svga"], ["rideWebP", "webp"], ["ridePNG", "png"]]) on($(id), "click", () => exportFile(format));
  on($("rideCancel"), "click", () => {
    if (!task) return;
    task.controller.abort();
    status("rideStatus", "已取消导出。");
  });
  on($("rideCopy"), "click", async () => {
    const values = keys();
    const text = values.length === 1 ? values[0] : `头像 Key：${values[0]}\n头像框 Key：${values[1]}`;
    try { await navigator.clipboard.writeText(text); status("rideStatus", "图层 Key 已复制。"); }
    catch { status("rideStatus", "无法自动复制，可在交接说明中选中并复制 Key。"); }
  });
  sync();
  return {
    leave() {
      if (task) {
        task.controller.abort();
        task.worker.terminate();
        task = null;
      }
      dragging = null;
      clearSource();
      resetPhoto();
      resetFrame();
      resetMusic();
      $("rideSourceInfo").textContent = "支持浏览器可播放的 MP4、WebM、MOV，最大 80 MB。";
      status("rideStatus", "");
      status("rideSourceStatus", "");
      sync();
    },
  };
}
