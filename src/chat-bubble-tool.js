import { strToU8, zipSync } from "fflate";
import { bubbleConfig, bubblePadding, bubbleTemplate, drawBubble, minBubbleSize, readNinePatch, recommendBubble, scanBubbleBounds, writeNinePatch } from "./chat-bubble-art.mjs";

const message = "这条消息变长时，气泡会跟着拉伸，但圆角和小尾巴保持原样。";
const cap = 4096;
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const makeCanvas = () => document.createElement("canvas");
const pixels = (canvas) => canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height);
const png = (canvas) => new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("生成 PNG 失败。")), "image/png"));

export function renderBubbleCard() {
  return `<button id="bubbleToolOpen" class="tool-card" data-tool-category="design" type="button" aria-label="打开聊天气泡设计工具" hidden>
    <span class="tool-card-art" aria-hidden="true"><svg class="tool-card-picture" viewBox="0 0 320 160">
      <defs><linearGradient id="bubbleCardGround" x2="1" y2="1"><stop stop-color="#32559a"/><stop offset="1" stop-color="#6653ba"/></linearGradient></defs>
      <rect width="320" height="160" rx="18" fill="url(#bubbleCardGround)"/>
      <circle cx="274" cy="24" r="57" fill="#aab0ff" opacity=".15"/>
      <path d="M65 31H170Q185 31 185 46V58Q185 73 170 73H67L50 81L52 68Q46 63 46 57V47Q46 31 65 31Z" fill="#dff7f1"/>
      <path d="M72 48H147M72 57H123" stroke="#529684" stroke-width="3" stroke-linecap="round"/>
      <path d="M111 86H253Q273 86 273 103V114Q273 121 268 127L275 138L254 132H111Q92 132 92 117V102Q92 86 111 86Z" fill="#eeeaff"/>
      <path d="M116 104H248M116 114H217" stroke="#8976bb" stroke-width="3" stroke-linecap="round"/>
      <path d="M93 92V80M272 92V80M105 79H259" stroke="#aad9ff" stroke-width="1.5" stroke-dasharray="4 4"/>
    </svg></span>
    <span class="tool-card-content"><span class="tool-card-title">聊天气泡设计</span><span class="tool-card-description">上传气泡素材、预览长短消息，导出 Android 点 9 或拉伸 PNG</span><span class="tool-card-meta"><span class="badge green">本地制作</span><span>进入工具 <b aria-hidden="true">→</b></span></span></span>
  </button>`;
}

export function renderBubbleWorkspace() {
  return `<section id="bubbleWorkspace" class="panel tool-workspace" aria-labelledby="bubbleTitle" hidden>
    <header class="panel-head"><div class="tool-workspace-title"><button id="bubbleBack" class="tool-back" type="button" aria-label="返回工具箱">←</button><div><h2 id="bubbleTitle" tabindex="-1">聊天气泡设计</h2><p>框出可拉伸的部分，让消息长短变化时，边角和尾巴保持原样。</p></div></div><span class="doc-tag">文件仅本地处理</span></header>
    <div class="bubble-editor">
      <div>
        <section class="avatar-step" aria-labelledby="bubbleSourceTitle">
          <div class="avatar-section-title"><h3 id="bubbleSourceTitle"><span class="avatar-step-num">1</span> 选择气泡素材</h3><span id="bubbleDimensions"></span></div>
          <div class="bubble-actions">
            <input id="bubbleFile" class="tool-file-input" type="file" accept=".png,.jpg,.jpeg,.webp" tabindex="-1" aria-label="选择气泡图片">
            <button id="bubblePick" class="btn primary" type="button">上传图片</button>
            <label class="bubble-inline">试用模板 <select id="bubbleTemplate"><option value="" disabled>自定义素材</option><option value="left" selected>薄荷 · 左尾</option><option value="right">星紫 · 右尾</option><option value="plain">雾蓝 · 无尾</option></select></label>
          </div>
          <p class="tool-hint" id="bubbleFileInfo">可上传 PNG、JPG、WebP 或带像素标记的 .9.png。</p>
          <p class="tool-status" id="bubbleLoadStatus" role="status" hidden></p>
          <div class="bubble-actions">
            <button id="bubbleCrop" class="btn secondary" type="button">裁透明空白</button>
            <button id="bubbleFlip" class="btn secondary" type="button">左右翻转</button>
          </div>
        </section>
        <section class="avatar-step" aria-labelledby="bubbleGuidesTitle">
          <div class="avatar-section-title"><h3 id="bubbleGuidesTitle"><span class="avatar-step-num">2</span> 标记拉伸与文字区</h3><button id="bubbleAuto" class="avatar-reset" type="button">恢复推荐区域</button></div>
          <div class="bubble-actions" role="group" aria-label="框选类型">
            <button id="bubbleModeStretch" class="btn secondary bubble-mode" type="button" aria-pressed="true">框选拉伸区</button>
            <button id="bubbleModeContent" class="btn secondary bubble-mode" type="button" aria-pressed="false">框选文字区</button>
          </div>
          <p id="bubbleGuideHint" class="tool-hint">在图上拖出区域，选没有纹饰和尾巴的平整部分。</p>
          <div class="bubble-edit-stage">
            <div id="bubbleOverlay" class="bubble-source" aria-label="框选气泡区域">
              <canvas id="bubbleSource" aria-label="气泡素材编辑预览" role="img"></canvas>
              <div id="bubbleMarks" aria-hidden="true"></div>
              <span id="bubbleDraft" hidden aria-hidden="true"></span>
            </div>
          </div>
          <div class="bubble-guide-legend"><span><i></i> 拉伸区</span><span><i></i> 文字安全区</span></div>
          <details class="ride-details">
            <summary>按像素精确调整</summary>
            <p class="tool-hint" id="bubbleAreaInfo"></p>
            <div class="bubble-pixel-grid">
              <label class="form-label">左<input id="bubbleX0" type="number" min="0" step="1"></label>
              <label class="form-label">右<input id="bubbleX1" type="number" min="1" step="1"></label>
              <label class="form-label">上<input id="bubbleY0" type="number" min="0" step="1"></label>
              <label class="form-label">下<input id="bubbleY1" type="number" min="1" step="1"></label>
            </div>
            <button id="bubbleSetArea" class="btn secondary" type="button">应用位置</button>
          </details>
        </section>
      </div>
      <div class="bubble-output">
        <section aria-labelledby="bubblePreviewTitle">
          <div class="avatar-section-title"><h3 id="bubblePreviewTitle">消息效果预览</h3><label class="bubble-inline"><input id="bubbleDark" type="checkbox"> 深色背景</label></div>
          <div class="bubble-chat" id="bubbleChat">
            <div><span>短句</span><canvas id="bubbleShort" role="img" aria-label="短句气泡预览"></canvas></div>
            <div><span>长消息</span><canvas id="bubbleLong" role="img" aria-label="自定义消息气泡预览"></canvas></div>
          </div>
          <label class="form-label">试写一条消息<textarea id="bubbleMessage" maxlength="180">${message}</textarea></label>
          <p class="tool-hint">文字只用于预览，下载的图片不会带上文字。</p>
        </section>
        <section class="bubble-downloads" aria-labelledby="bubbleExportTitle">
          <div class="avatar-section-title"><h3 id="bubbleExportTitle"><span class="avatar-step-num">3</span> 下载气泡</h3></div>
          <div class="bubble-actions">
            <button id="bubbleNine" class="btn primary" type="button">下载点 9（.9.png）</button>
            <button id="bubblePng" class="btn secondary" type="button">下载拉伸 PNG</button>
            <button id="bubbleZip" class="btn secondary" type="button">下载 PNG 交付包</button>
          </div>
          <p class="tool-hint" id="bubblePngInfo"></p>
          <p class="tool-hint">普通 PNG 是固定尺寸。交付包包含透明底图和拉伸规则，方便开发按规则做可拉伸气泡。</p>
          <details class="ride-details">
            <summary>指定 PNG 尺寸</summary>
            <label class="bubble-inline"><input id="bubbleManual" type="checkbox"> 用下面的尺寸导出 PNG</label>
            <div class="bubble-pixel-grid bubble-size-grid">
              <label class="form-label">宽（px）<input id="bubbleWidth" type="number" step="1"></label>
              <label class="form-label">高（px）<input id="bubbleHeight" type="number" step="1"></label>
            </div>
            <p id="bubbleSizeHint" class="tool-hint"></p>
          </details>
          <p id="bubbleStatus" class="tool-status" role="status" hidden></p>
        </section>
      </div>
    </div>
  </section>`;
}

function filename(file) {
  const name = file.toLowerCase().replace(/(?:\.9)?\.[^.]+$/, "").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  return (/^[a-z]/.test(name) ? name : name ? "bubble_" + name : "chat_bubble").slice(0, 64);
}

function wrapText(ctx, text, max) {
  const lines = [];
  for (const part of text.split("\n")) {
    let line = "";
    for (const char of Array.from(part)) {
      if (line && ctx.measureText(line + char).width > max) {
        lines.push(line);
        line = "";
      }
      line += char;
    }
    lines.push(line);
  }
  return lines;
}

export function mountBubble(root, on) {
  const $ = (id) => root.querySelector("#" + id);
  const source = $("bubbleSource"), overlay = $("bubbleOverlay");
  const measure = makeCanvas().getContext("2d");
  let rules = null, mode = "stretch", base = "chat_bubble", info = "", revision = 0;
  let session = 0, drag = null, previewSize = { width: 0, height: 0 }, busy = false;
  const downloads = new Map();
  const setStatus = (id, message, error = false) => {
    const el = $(id);
    el.textContent = message;
    el.hidden = !message;
    el.classList.toggle("is-error", error);
  };
  const zone = () => mode === "content" ? rules.content : {
    x0: rules.xRuns[0][0], x1: rules.xRuns.at(-1)[1], y0: rules.yRuns[0][0], y1: rules.yRuns.at(-1)[1],
  };
  function boxStyle(el, { x0, x1, y0, y1 }) {
    el.style.left = x0 * 100 / source.width + "%";
    el.style.top = y0 * 100 / source.height + "%";
    el.style.width = (x1 - x0) * 100 / source.width + "%";
    el.style.height = (y1 - y0) * 100 / source.height + "%";
  }
  function mark(kind, rect) {
    const el = document.createElement("span");
    el.className = kind;
    boxStyle(el, rect);
    return el;
  }
  function refreshGuides() {
    const marks = rules.xRuns.map(([x0, x1]) => mark("bubble-mark-x", { x0, x1, y0: 0, y1: source.height }));
    for (const [y0, y1] of rules.yRuns) marks.push(mark("bubble-mark-y", { x0: 0, x1: source.width, y0, y1 }));
    marks.push(mark("bubble-mark-content", rules.content));
    $("bubbleMarks").replaceChildren(...marks);
    const { x0, x1, y0, y1 } = zone();
    for (const [id, value] of [["bubbleX0", x0], ["bubbleX1", x1], ["bubbleY0", y0], ["bubbleY1", y1]]) $(id).value = value;
    const multiple = rules.xRuns.length > 1 || rules.yRuns.length > 1;
    $("bubbleGuideHint").textContent = mode === "content" ? "拖出文字可放置的区域，把尾巴和外边框留在框外。"
      : multiple ? "素材含多段拉伸区。当前保留原标记；重新框选会改成单段。"
      : "在图上拖出区域，选没有纹饰和尾巴的平整部分。蓝色带表示可拉伸方向。";
    $("bubbleAreaInfo").textContent = `以左上角为起点，范围 0–${source.width} × 0–${source.height} px。现在编辑：${mode === "content" ? "文字区" : "拉伸区"}。`;
  }
  function textPreview(id, content) {
    const resized = $(id);
    const pad = bubblePadding(source, rules), min = minBubbleSize(source, rules);
    const factor = clamp(source.height / 78, .75, 4);
    const font = Math.round(15 * factor);
    const fontStyle = font + "px -apple-system, BlinkMacSystemFont, system-ui, sans-serif";
    const lineHeight = Math.ceil(font * 1.5);
    measure.font = fontStyle;
    const lines = wrapText(measure, content, Math.round(255 * factor));
    const widest = Math.max(1, ...lines.map((line) => measure.measureText(line).width));
    const width = Math.min(cap, Math.max(min.width, Math.ceil(pad.left + pad.right + widest + 8 * factor)));
    const height = Math.min(cap, Math.max(min.height, Math.ceil(pad.top + pad.bottom + lines.length * lineHeight)));
    const ctx = drawBubble(resized, source, rules, width, height);
    ctx.save();
    ctx.beginPath();
    ctx.rect(pad.left, pad.top, width - pad.left - pad.right, height - pad.top - pad.bottom);
    ctx.clip();
    ctx.fillStyle = "#263956";
    ctx.font = fontStyle;
    ctx.textBaseline = "top";
    lines.forEach((line, index) => ctx.fillText(line, pad.left + 3 * factor, pad.top + index * lineHeight + 2 * factor));
    ctx.restore();
    return { width, height };
  }
  function pngSize() {
    if (!$("bubbleManual").checked) return previewSize;
    const width = $("bubbleWidth").valueAsNumber, height = $("bubbleHeight").valueAsNumber;
    const min = minBubbleSize(source, rules);
    if (![width, height].every(Number.isInteger) || width < min.width || height < min.height || width > cap || height > cap) return null;
    return { width, height };
  }
  function updateExport() {
    const size = pngSize(), min = minBubbleSize(source, rules);
    $("bubblePng").disabled = !size || busy;
    $("bubbleZip").disabled = $("bubbleNine").disabled = busy;
    $("bubbleWidth").disabled = $("bubbleHeight").disabled = !$("bubbleManual").checked;
    $("bubbleWidth").min = min.width;
    $("bubbleHeight").min = min.height;
    $("bubbleWidth").max = $("bubbleHeight").max = cap;
    $("bubblePngInfo").textContent = size
      ? `拉伸 PNG：${size.width} × ${size.height} px。${$("bubbleManual").checked ? "按指定尺寸输出。" : "跟随长消息预览尺寸。"}`
      : "指定尺寸太小或超出上限，请确认宽高。";
    $("bubbleSizeHint").textContent = `此气泡最小为 ${min.width} × ${min.height} px，最大 ${cap} × ${cap} px。`;
  }
  function refreshPreview() {
    textPreview("bubbleShort", "收到！");
    previewSize = textPreview("bubbleLong", $("bubbleMessage").value.trim() || message);
    if (!$("bubbleManual").checked) {
      $("bubbleWidth").value = previewSize.width;
      $("bubbleHeight").value = previewSize.height;
    }
    updateExport();
  }
  function applyAsset() {
    overlay.style.width = "min(100%, " + Math.min(530, 250 * source.width / source.height) + "px)";
    $("bubbleDimensions").textContent = source.width + " × " + source.height + " px";
    $("bubbleFileInfo").textContent = info;
    $("bubbleManual").checked = false;
    refreshGuides();
    refreshPreview();
  }
  function showTemplate(template) {
    revision++;
    $("bubblePick").disabled = false;
    bubbleTemplate(source, template);
    base = "chat_bubble_" + template;
    info = { left: "模板 · 薄荷左尾", right: "模板 · 星紫右尾", plain: "模板 · 雾蓝圆角" }[template];
    rules = recommendBubble(pixels(source));
    applyAsset();
    setStatus("bubbleLoadStatus", "");
    setStatus("bubbleStatus", "");
  }
  async function loadFile(file) {
    if (!file) return;
    if (file.size > 12 * 1024 * 1024 || !/\.(png|jpe?g|webp)$/i.test(file.name)) {
      setStatus("bubbleLoadStatus", "请选择 12 MB 以内的 PNG、JPG 或 WebP。", true);
      return;
    }
    const token = ++revision;
    $("bubblePick").disabled = true;
    setStatus("bubbleLoadStatus", "正在读取气泡素材…");
    let bitmap;
    try {
      bitmap = await createImageBitmap(file);
      if (token !== revision) return;
      const nine = /\.9\.png$/i.test(file.name);
      const border = nine ? 2 : 0;
      const width = bitmap.width - border, height = bitmap.height - border;
      if (Math.min(width, height) < 8 || Math.max(width, height) > 2048) throw new Error("素材宽高需在 8 到 2048 px 之间。");
      const temp = makeCanvas();
      temp.width = bitmap.width; temp.height = bitmap.height;
      temp.getContext("2d").drawImage(bitmap, 0, 0);
      const raw = pixels(temp);
      const next = nine ? readNinePatch(raw) : recommendBubble(raw);
      source.width = width; source.height = height;
      source.getContext("2d").drawImage(temp, border / 2, border / 2, width, height, 0, 0, width, height);
      rules = next;
      base = filename(file.name);
      info = file.name + (nine ? " · 已读取原拉伸与文字标记" : " · 已生成推荐区域");
      $("bubbleTemplate").value = "";
      applyAsset();
      setStatus("bubbleLoadStatus", "");
      setStatus("bubbleStatus", "");
    } catch (error) {
      if (token === revision) setStatus("bubbleLoadStatus", error.message || "无法打开图片。", true);
    } finally {
      bitmap?.close();
      if (token === revision) $("bubblePick").disabled = false;
    }
  }
  function switchMode(next) {
    mode = next;
    $("bubbleModeStretch").setAttribute("aria-pressed", String(next === "stretch"));
    $("bubbleModeContent").setAttribute("aria-pressed", String(next === "content"));
    refreshGuides();
  }
  function applyZone(rect) {
    const { x0, x1, y0, y1 } = rect;
    const min = mode === "stretch" ? 2 : 1;
    if (![x0, x1, y0, y1].every(Number.isInteger) || x0 < 0 || y0 < 0
      || x1 > source.width || y1 > source.height || x1 - x0 < min || y1 - y0 < min) {
      setStatus("bubbleLoadStatus", mode === "stretch" ? "拉伸区至少 2 × 2 px，并且不能超出素材。" : "文字区需在素材内，宽高至少为 1 px。", true);
      return;
    }
    if (mode === "stretch") { rules.xRuns = [[x0, x1]]; rules.yRuns = [[y0, y1]]; }
    else rules.content = rect;
    refreshGuides();
    refreshPreview();
    setStatus("bubbleLoadStatus", "");
    setStatus("bubbleStatus", mode === "stretch" ? "已更新拉伸区域。" : "已更新文字安全区。");
  }
  function point(event) {
    const box = overlay.getBoundingClientRect();
    return { x: clamp(Math.round((event.clientX - box.left) / box.width * source.width), 0, source.width),
      y: clamp(Math.round((event.clientY - box.top) / box.height * source.height), 0, source.height) };
  }
  function updatePointer(event) {
    if (drag?.id !== event.pointerId) return;
    const to = point(event), from = drag.from;
    drag.rect = { x0: Math.min(from.x, to.x), x1: Math.max(from.x, to.x), y0: Math.min(from.y, to.y), y1: Math.max(from.y, to.y) };
    boxStyle($("bubbleDraft"), drag.rect);
  }
  function cancelPointer() { drag = null; $("bubbleDraft").hidden = true; }
  function flip() {
    const copy = makeCanvas();
    copy.width = source.width; copy.height = source.height;
    const ctx = copy.getContext("2d");
    ctx.translate(source.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(source, 0, 0);
    source.getContext("2d").clearRect(0, 0, source.width, source.height);
    source.getContext("2d").drawImage(copy, 0, 0);
    const { width } = source, { x0, x1 } = rules.content;
    rules.xRuns = rules.xRuns.slice().reverse().map(([from, to]) => [width - to, width - from]);
    rules.content = { ...rules.content, x0: width - x1, x1: width - x0 };
    refreshGuides();
    refreshPreview();
    setStatus("bubbleStatus", "已左右翻转，标记也已同步翻转。");
  }
  function crop() {
    const { x0, y0, x1, y1 } = scanBubbleBounds(pixels(source));
    if (x1 - x0 < 8 || y1 - y0 < 8) {
      setStatus("bubbleStatus", "可见内容太小，无法裁掉空白。", true);
      return;
    }
    if (x0 === 0 && y0 === 0 && x1 === source.width && y1 === source.height) {
      setStatus("bubbleStatus", "四周没有可以裁掉的透明空白。");
      return;
    }
    const old = makeCanvas();
    old.width = source.width; old.height = source.height;
    old.getContext("2d").drawImage(source, 0, 0);
    source.width = x1 - x0; source.height = y1 - y0;
    source.getContext("2d").drawImage(old, x0, y0, source.width, source.height, 0, 0, source.width, source.height);
    const cropRuns = (runs, start, finish) => runs.map(([from, to]) => [Math.max(from, start) - start, Math.min(to, finish) - start]).filter(([from, to]) => to > from);
    const xs = cropRuns(rules.xRuns, x0, x1), ys = cropRuns(rules.yRuns, y0, y1);
    const suggested = recommendBubble(pixels(source));
    const inside = ([from, to], start, finish) => [clamp(from, start, finish) - start, clamp(to, start, finish) - start];
    const [a, b] = inside([rules.content.x0, rules.content.x1], x0, x1), [c, d] = inside([rules.content.y0, rules.content.y1], y0, y1);
    rules = { xRuns: xs.length ? xs : suggested.xRuns, yRuns: ys.length ? ys : suggested.yRuns,
      content: a < b && c < d ? { x0: a, x1: b, y0: c, y1: d } : suggested.content };
    applyAsset();
    setStatus("bubbleStatus", "已裁去周围的透明空白，标记随素材同步调整。");
  }
  function releaseDownloads() {
    for (const [url, timer] of downloads) { clearTimeout(timer); URL.revokeObjectURL(url); }
    downloads.clear();
  }
  async function exportFile(type) {
    if (busy || (type === "png" && !pngSize())) return;
    const release = session, stem = base;
    busy = true;
    updateExport();
    try {
      const output = makeCanvas();
      let blob, name;
      if (type === "nine") {
        writeNinePatch(output, source, rules);
        name = stem + ".9.png"; blob = await png(output);
      } else if (type === "png") {
        const { width, height } = pngSize();
        drawBubble(output, source, rules, width, height);
        name = stem + "_" + width + "x" + height + ".png"; blob = await png(output);
      } else {
        output.width = source.width; output.height = source.height;
        output.getContext("2d").drawImage(source, 0, 0);
        const raw = stem + ".png";
        const config = bubbleConfig(source, rules, raw);
        const image = await png(output);
        blob = new Blob([zipSync({ [raw]: new Uint8Array(await image.arrayBuffer()),
          "bubble.json": strToU8(JSON.stringify(config, null, 2) + "\n"),
          "README.txt": strToU8("普通 PNG 不包含自动拉伸功能。\nbubble.json 的单位为原图像素。stretch.x/y 是可拉伸区间 [起点, 终点)，周围保持原尺寸。padding 是文字内边距。单段拉伸时 capInsets 为固定边距，可交给九宫格渲染或 iOS 可拉伸图片使用。\nAndroid 推荐直接使用工作台导出的 .9.png。\n"),
        }, { level: 0 })], { type: "application/zip" });
        name = stem + "_png.zip";
      }
      if (release !== session) return;
      const url = URL.createObjectURL(blob), link = document.createElement("a");
      link.href = url; link.download = name;
      root.append(link);
      link.click();
      link.remove();
      downloads.set(url, setTimeout(() => { URL.revokeObjectURL(url); downloads.delete(url); }, 30000));
      setStatus("bubbleStatus", "已开始下载：" + name);
    } catch (error) {
      if (release === session) setStatus("bubbleStatus", error.message || "无法导出，请重试。", true);
    } finally {
      if (release === session) { busy = false; updateExport(); }
    }
  }

  on($("bubblePick"), "click", () => $("bubbleFile").click());
  on($("bubbleFile"), "change", (event) => { loadFile(event.target.files[0]); event.target.value = ""; });
  on($("bubbleTemplate"), "change", (event) => { if (event.target.value) showTemplate(event.target.value); });
  on($("bubbleCrop"), "click", crop);
  on($("bubbleFlip"), "click", flip);
  on($("bubbleAuto"), "click", () => {
    rules = recommendBubble(pixels(source));
    refreshGuides();
    refreshPreview();
    setStatus("bubbleStatus", "已按当前素材重新推荐区域。");
  });
  on($("bubbleModeStretch"), "click", () => switchMode("stretch"));
  on($("bubbleModeContent"), "click", () => switchMode("content"));
  on(overlay, "pointerdown", (event) => {
    if (event.button !== 0) return;
    drag = { id: event.pointerId, from: point(event) };
    overlay.setPointerCapture(event.pointerId);
    $("bubbleDraft").hidden = false;
    updatePointer(event);
  });
  on(overlay, "pointermove", updatePointer);
  on(overlay, "pointerup", (event) => {
    if (drag?.id !== event.pointerId) return;
    updatePointer(event);
    applyZone(drag.rect);
    cancelPointer();
  });
  on(overlay, "pointercancel", cancelPointer);
  on($("bubbleSetArea"), "click", () => applyZone(Object.fromEntries(["x0", "x1", "y0", "y1"].map((axis) => [axis, $("bubble" + axis.toUpperCase()).valueAsNumber]))));
  on($("bubbleMessage"), "input", refreshPreview);
  on($("bubbleDark"), "change", (event) => { $("bubbleChat").classList.toggle("dark", event.target.checked); });
  for (const id of ["bubbleManual", "bubbleWidth", "bubbleHeight"]) on($(id), "input", updateExport);
  for (const [id, type] of [["bubbleNine", "nine"], ["bubblePng", "png"], ["bubbleZip", "zip"]]) on($(id), "click", () => exportFile(type));

  return {
    open() { if (!rules) showTemplate("left"); },
    leave() {
      revision++;
      session++;
      cancelPointer();
      releaseDownloads();
      busy = false;
      $("bubblePick").disabled = false;
      if (rules) updateExport();
    },
  };
}
