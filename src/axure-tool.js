const workerURL = new URL("./axure-worker.js?v=rp-compat-1", document.currentScript.src);
const MAX_BYTES = 64 * 1024 * 1024;

export function renderAxureWorkspace() {
  return `<section id="axureWorkspace" class="panel tool-workspace" aria-labelledby="axureTitle" hidden>
    <header class="panel-head"><div class="tool-workspace-title"><button id="axureBack" class="tool-back" type="button" aria-label="返回工具箱">←</button><div><h2 id="axureTitle" tabindex="-1">Axure RP 版本转换</h2><p>生成可编辑的旧版工程副本，原文件保持不变。</p></div></div><span class="doc-tag">本地转换 · 实验版</span></header>
    <div class="tool-columns">
      <div><h3>1. 选择 Axure 工程</h3>
        <input id="axureFile" class="tool-file-input" type="file" accept=".rp" aria-label="选择 Axure RP 文件" />
        <button id="axureDrop" class="tool-drop" type="button"><svg aria-hidden="true"><use href="#i-upload"></use></svg><strong>点击选择或拖入 .rp 文件</strong><span>单个文件不超过 64 MB</span></button>
        <div id="axureSource" class="design-source" hidden><strong id="axureFilename" class="tool-filename"></strong><p id="axureMetadata" class="tool-hint"></p><button id="axureReplace" class="btn secondary" type="button">更换文件</button></div>
      </div>
      <div class="tool-settings"><h3>2. 检查与导出</h3>
        <p class="tool-output-hint">目标版本：Axure RP 9。当前适配 RP 11 的普通页面、分组、文字、图片和常见控件；其他版本仅识别。</p>
        <p class="tool-hint">检测到尚未适配的动态面板、交互或新版样式时会停止导出，不会为生成文件而删除内容。</p>
        <div class="tool-actions"><button id="axureConvert" class="btn primary" type="button" disabled>生成 RP 9 副本</button><button id="axureCancel" class="btn secondary" type="button" hidden>取消处理</button></div>
        <p id="axureStatus" class="tool-status" role="status" aria-live="polite">请先选择 .rp 文件。</p>
        <section id="axureReport" class="design-report" hidden><h4>需要处理的兼容问题</h4><ul id="axureIssues"></ul></section>
        <div id="axureResult" class="tool-result" hidden><strong>RP 9 副本已生成</strong><p>已回读核对原有对象、文字数据和图片资源。请在 Axure RP 9 中打开副本，核对外观与字体。</p><a id="axureDownload" class="btn primary">下载 RP 9 副本</a></div>
      </div>
    </div>
    <div class="tool-notes"><strong>使用说明</strong><p>文件仅在当前浏览器中处理，不上传服务器。不覆盖原稿，不支持 .rpteam 和 .rplib。转换会保留文字编码；未安装的字体可能由 Axure 替换显示。</p></div>
  </section>`;
}

export function mountAxureWorkspace(root, on) {
  const $ = (id) => root.querySelector(`#${id}`), workspace = $("axureWorkspace");
  let file, worker, download, timer, busy = false, ready = false, revision = 0;
  function status(message, error = false) { $("axureStatus").textContent = message; $("axureStatus").classList.toggle("is-error", error); }
  function controls(value) {
    busy = value;
    for (const id of ["axureFile", "axureDrop", "axureReplace"]) $(id).disabled = value;
    $("axureConvert").disabled = value || !ready;
    $("axureCancel").hidden = !value;
  }
  function stop() { revision++; clearTimeout(timer); worker?.terminate(); worker = undefined; }
  function clearResult() {
    if (download) URL.revokeObjectURL(download);
    download = undefined;
    $("axureDownload").removeAttribute("href");
    $("axureResult").hidden = true;
  }
  function reset(message = "请先选择 .rp 文件。", error = false) {
    stop(); clearResult(); file = undefined; ready = false;
    $("axureFile").value = ""; $("axureDrop").hidden = false;
    $("axureSource").hidden = $("axureReport").hidden = true;
    $("axureFilename").textContent = $("axureMetadata").textContent = "";
    $("axureIssues").replaceChildren();
    $("axureDrop").classList.remove("is-dragging");
    controls(false); status(message, error);
  }
  function watch() { timer = setTimeout(() => reset("处理超时，请重新选择文件。", true), 120000); }
  async function choose(next) {
    if (!next || busy) return;
    reset();
    if (!/\.rp$/i.test(next.name)) return status("请选择独立 Axure .rp 工程。", true);
    if (!next.size || next.size > MAX_BYTES) return status("文件为空或超过 64 MB。", true);
    file = next;
    $("axureFilename").textContent = file.name;
    $("axureSource").hidden = false; $("axureDrop").hidden = true;
    const job = revision;
    controls(true); status("正在检查版本、图层与文字数据…"); watch();
    try {
      const buffer = await next.arrayBuffer();
      if (job !== revision) return;
      worker = new Worker(workerURL);
      worker.onerror = () => { if (job === revision) reset("转换器未能加载，请刷新页面后重试。", true); };
      worker.onmessage = ({ data }) => {
        if (job !== revision) return;
        clearTimeout(timer);
        if (data.type === "error") { reset(data.message, true); return; }
        if (data.type === "ready") {
          const { pages, layers, textRuns, imageWidgets } = data.stats;
          $("axureMetadata").textContent = `RP ${data.version}${pages ? ` · ${pages} 页 · ${layers} 个图层对象 · ${textRuns} 个文字片段 · ${imageWidgets} 个图片控件` : ""}`;
          ready = data.blockers.length === 0;
          $("axureIssues").replaceChildren(...data.blockers.map((message) => { const item = document.createElement("li"); item.textContent = message; return item; }));
          $("axureReport").hidden = ready;
          status(ready ? "通过文件结构检查，可以生成 RP 9 副本。" : "当前文件不支持转换，未生成删减版。", !ready);
        } else if (data.type === "done") {
          download = URL.createObjectURL(new Blob([data.bytes], { type: "application/octet-stream" }));
          $("axureDownload").href = download;
          $("axureDownload").download = `${file.name.replace(/\.rp$/i, "")}-RP9.rp`;
          $("axureResult").hidden = false;
          status("副本已生成，原文件未改动。");
        }
        controls(false);
      };
      worker.postMessage({ type: "read", buffer }, [buffer]);
    } catch { if (job === revision) reset("无法读取文件，请重新选择。", true); }
  }
  for (const id of ["axureDrop", "axureReplace"]) on($(id), "click", () => $("axureFile").click());
  on($("axureFile"), "change", (event) => choose(event.target.files[0]));
  on(workspace, "dragover", (event) => { event.preventDefault(); if (!busy) $("axureDrop").classList.add("is-dragging"); });
  on(workspace, "dragleave", (event) => { if (!workspace.contains(event.relatedTarget)) $("axureDrop").classList.remove("is-dragging"); });
  on(workspace, "drop", (event) => {
    event.preventDefault(); $("axureDrop").classList.remove("is-dragging");
    if (busy) return;
    if (event.dataTransfer.files.length !== 1) return status("每次请选择一个 .rp 文件。", true);
    choose(event.dataTransfer.files[0]);
  });
  on($("axureConvert"), "click", () => {
    if (!ready || busy || !worker) return;
    clearResult(); controls(true); status("正在迁移对象并核对文字、图片数据…"); watch();
    worker.postMessage({ type: "convert" });
  });
  on($("axureCancel"), "click", () => reset("已取消，请重新选择文件。"));
  return reset;
}
