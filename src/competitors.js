import { archive, provenance, companies, products, analyses, notes, jobs, resources, background } from "./competitor-data.mjs";

const esc = (value = "") => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const collections = { companies, products, analyses, notes, jobs, resources };
const tabs = [["companies", "公司档案"], ["products", "产品矩阵"], ["analyses", "公司分析"], ["notes", "行业笔记"], ["jobs", "招聘资料"], ["resources", "合作与工具"], ["source", "来源说明"]];
const labels = Object.fromEntries(tabs);
const tag = (text) => `<span class="ca-tag">${esc(text)}</span>`;
const sourceNote = () => `<p class="ca-detail-source">来源：${esc(provenance.name)} · 原站版本 ${esc(provenance.snapshotDate)} · 迁入 ${esc(provenance.importedDate)}。历史资料，使用前请核验。</p>`;
let cleanup = null;

function render() {
  return `<section class="ca-workspace" aria-label="竞品档案">
    <header class="page-head"><div><h1 class="page-title">竞品档案</h1><p class="page-subtitle">集中存放出海公司、产品矩阵与行业研究，来自繁星出海观察。</p></div><button id="caExport" class="btn secondary" type="button">${icon("upload")} 导出全部档案</button></header>
    <div class="ca-provenance"><span class="ca-source-mark">繁</span><div><strong>繁星出海观察 · 资料迁入</strong><p>原站版本 ${provenance.snapshotDate} · 迁入日期 ${provenance.importedDate} · 保留原有资料，不表示最新核验结果</p></div><a href="${provenance.url}" target="_blank" rel="noopener noreferrer">查看原站 ${icon("arrow")}</a></div>
    <section class="ca-counts" aria-label="已迁入内容统计">${[[companies.length, "公司 / 团队"], [products.length, "产品条目"], [analyses.length + notes.length, "分析与笔记"], [jobs.length, "历史岗位"]].map(([n, label]) => `<div><strong>${n}</strong><span>${label}</span></div>`).join("")}</section>
    <div class="ca-tabs" role="tablist" aria-label="档案分类">${tabs.map(([key, label], i) => `<button id="caTab-${key}" data-ca-tab="${key}" type="button" role="tab" aria-selected="${i === 0}" aria-controls="caPanel" tabindex="${i === 0 ? 0 : -1}">${label}${collections[key] ? `<span>${collections[key].length}</span>` : ""}</button>`).join("")}</div>
    <section id="caPanel" role="tabpanel" aria-labelledby="caTab-companies" tabindex="-1">
      <form id="caFilters" class="ca-filters" role="search"><label class="toolbar-search">${icon("search")}<input id="caQuery" type="search" placeholder="搜索公司、产品或备注" aria-label="搜索当前分类档案" /></label><label id="caFilterLabel" class="ca-select-label">筛选<select id="caFilter" aria-label="筛选当前分类档案"></select></label><button class="btn secondary" id="caReset" type="button">重置</button><span id="caResultCount" class="ca-result-count" role="status" aria-live="polite"></span></form>
      <div id="caContent"></div>
      <nav class="ca-pagination" id="caPagination" aria-label="档案分页"><label>每页 <select id="caPageSize"><option value="12">12 条</option><option value="24">24 条</option><option value="48">48 条</option></select></label><div><button id="caPrevious" class="btn secondary" type="button">上一页</button><span id="caPageInfo"></span><button id="caNext" class="btn secondary" type="button">下一页</button></div></nav>
    </section>
    <p id="caFeedback" class="tool-status" role="status" aria-live="polite"></p>
    <dialog id="caDialog" class="ca-dialog" aria-labelledby="caDetailTitle"><div class="ca-dialog-head"><span id="caDetailType"></span><button id="caDetailClose" class="btn secondary" type="button" autofocus>关闭</button></div><div id="caDetail"></div></dialog>
  </section>`;
}

function mount(root) {
  dispose();
  const controller = new AbortController(), $ = (id) => root.querySelector(`#${id}`);
  const on = (target, event, callback) => target.addEventListener(event, callback, { signal: controller.signal });
  let type = "companies", query = "", filter = "", page = 1, pageSize = 12, exportURL = null, opener = null;
  const options = () => type === "companies" || type === "products" ? companies.map((c) => c.name) : type === "analyses" ? analyses.map((a) => a.company) : type === "notes" ? notes.map((n) => n.tag) : type === "jobs" ? jobs.map((j) => j.city) : resources.map((r) => r.type);
  const optionValue = (item) => type === "companies" ? item.name : type === "products" || type === "analyses" ? item.company : type === "notes" ? item.tag : type === "jobs" ? item.city : item.type;
  function filtered() {
    const needle = query.trim().toLocaleLowerCase();
    return (collections[type] || []).filter((item) => (!filter || optionValue(item) === filter) && (!needle || Object.values(item).filter((v) => typeof v === "string" || Array.isArray(v)).join(" ").toLocaleLowerCase().includes(needle)));
  }
  const detailButton = (item, text = "查看详情") => `<button class="text-btn" type="button" data-ca-open="${esc(item.id)}" aria-label="${esc(text)}：${esc(item.name || item.title)}">${text} ${icon("arrow")}</button>`;
  const table = (headings, rows) => `<div class="data-panel ca-table-scroll"><table class="data-table ca-table"><thead><tr>${headings.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`;
  function list(items) {
    if (type === "companies") return table(["公司 / 团队", "产品", "收录备注", "资料状态", "操作"], items.map((c) => `<tr><td><div class="ca-company">${c.logo ? `<img src="${c.logo}" alt="" loading="lazy" />` : `<span class="ca-company-initial">${esc(c.name.slice(0, 1))}</span>`}<strong>${esc(c.name)}</strong></div></td><td><strong>${c.products.length} 款</strong><p class="ca-cell-note">${esc(c.products.join(" · "))}</p></td><td>${esc(c.note || "原站未补充备注")}</td><td>${tag("历史收录")}</td><td>${detailButton(c, "查看档案")}</td></tr>`));
    if (type === "products") return table(["产品名称", "所属公司 / 团队（原站记录）", "归属备注", "操作"], items.map((p) => `<tr><td><strong>${esc(p.name)}</strong></td><td>${esc(p.company)}</td><td>${esc(p.note || "待持续核验")}</td><td>${detailButton(p, "查看档案")}</td></tr>`));
    if (type === "analyses") return `<p class="ca-boundary">原站现有内容为文章摘要，未提供完整正文。以下保留原题、日期与全部已有摘要。</p><div class="ca-analysis-list">${items.map((a) => `<article class="panel"><div class="ca-card-meta">${tag(a.company)}<span>${esc(a.date)}</span></div><h2>${esc(a.title)}</h2><p>${esc(a.text)}</p><footer><span>原站历史阅读 ${a.reads}</span>${detailButton(a, "查看摘要")}</footer></article>`).join("")}</div>`;
    if (type === "notes") return `<p class="ca-boundary">保留原站封面与标题。原站未提供笔记全文，点赞数为迁入快照。</p><div class="ca-note-grid">${items.map((n) => `<article class="panel"><img src="${n.image}" alt="${esc(n.title)}" loading="lazy" /><div>${tag(n.tag)}<h2>${esc(n.title)}</h2><footer><span>原站 ${n.likes} 赞</span>${detailButton(n, "查看笔记")}</footer></div></article>`).join("")}</div>`;
    if (type === "jobs") return `<p class="ca-boundary">以下为原站历史招聘资料，不代表当前正在招聘。岗位要求、薪酬和联系方式请以招聘方确认结果为准。</p>${table(["公司 / 来源", "岗位", "地点", "方向 / 经验", "操作"], items.map((j) => `<tr><td><strong>${esc(j.company)}</strong>${j.featured ? `<p class="ca-cell-note">原站标注：繁星力荐</p>` : ""}</td><td>${esc(j.title)}</td><td>${esc(j.city)}</td><td>${esc(j.focus)}<p class="ca-cell-note">${esc(j.type)} · ${esc(j.exp)}</p></td><td>${detailButton(j, "查看岗位")}</td></tr>`))}`;
    return `<div class="ca-resource-grid">${items.map((r) => `<article class="panel"><div class="ca-card-meta">${tag(r.type)}${r.image ? `<img src="${r.image}" alt="" loading="lazy" />` : ""}</div><h2>${esc(r.title)}</h2><p>${esc(r.text)}</p><p class="ca-cell-note">${esc(r.tags)}</p>${r.number ? `<p class="ca-cell-note">原站资源规模：${esc(r.number)}（历史描述）</p>` : ""}<footer>${detailButton(r)}${r.url ? `<a class="text-btn" href="${r.url}" target="_blank" rel="noopener noreferrer">访问链接 ${icon("arrow")}</a>` : ""}</footer></article>`).join("")}</div>`;
  }
  function sourceContent() {
    return `<section class="panel ca-source-panel"><h2>迁入范围与数据边界</h2><dl class="ca-facts"><dt>资料来源</dt><dd>${esc(provenance.name)} · 原站版本 ${provenance.snapshotDate}（${provenance.sourceRevision}）</dd><dt>迁入日期</dt><dd>${provenance.importedDate}</dd><dt>已迁入</dt><dd>${companies.length} 个公司 / 团队、${products.length} 个产品条目、${analyses.length} 篇分析摘要、${notes.length} 篇笔记封面、${jobs.length} 条岗位、${resources.length} 项合作与工具资料，以及原站配图。</dd><dt>资料形态</dt><dd>内置共享档案，发布后所有工作台账号看到同一份资料。无需访问原站才能阅读。原站保持不变，非自动同步。</dd><dt>核验边界</dt><dd>${esc(provenance.notice)}</dd><dt>内容完整性</dt><dd>文章仅有原站现存摘要，笔记仅有封面及标题；没有伪造缺失正文。统计按实际条目计算，同名产品的不同公司归属记录分别保留。</dd></dl>
      <h3>原站首页与介绍</h3><p><strong>${esc(background.home.title)}</strong></p><p>${esc(background.home.lead)}</p><p class="ca-cell-note">原站更新提示：${esc(background.home.update)}</p><p>${esc(background.strengthsIntro)}</p><div class="ca-source-strengths">${background.strengths.map(([title, text, bullets]) => `<section><h4>${esc(title)}</h4><p>${esc(text)}</p><ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></section>`).join("")}</div>
      <details><summary>原站历史站点数字（非工作台实时数据）</summary><ul>${background.historicalMetrics.map(([n, label]) => `<li>${esc(label)}：${esc(n)}</li>`).join("")}</ul></details>
      <h3>原站社群与合作说明</h3>${[background.atlas, background.talent, background.resourceNotice, background.serviceNotice, background.contact, background.community, background.contactStatus].map((p) => `<p>${esc(p)}</p>`).join("")}
      <details><summary>原站首页配图</summary><img class="ca-original-visual" src="${background.heroImage}" alt="原站海外社交产品观察视觉" loading="lazy" /></details>${sourceNote()}</section>`;
  }
  function paint() {
    const source = type === "source";
    $("caFilters").hidden = $("caPagination").hidden = source;
    $("caPanel").setAttribute("aria-labelledby", `caTab-${type}`);
    root.querySelectorAll("[data-ca-tab]").forEach((button) => { const active = button.dataset.caTab === type; button.setAttribute("aria-selected", String(active)); button.tabIndex = active ? 0 : -1; });
    if (source) { $("caContent").innerHTML = sourceContent(); return; }
    const matches = filtered(), totalPages = Math.max(1, Math.ceil(matches.length / pageSize));
    page = Math.min(page, totalPages);
    $("caResultCount").textContent = `共 ${matches.length} / ${collections[type].length} 条`;
    $("caContent").innerHTML = matches.length ? list(matches.slice((page - 1) * pageSize, page * pageSize)) : `<section class="panel ca-empty"><h2>没有匹配的${labels[type]}</h2><p>换个关键词或重置筛选，再查看迁入的资料。</p><button class="btn secondary" type="button" data-ca-reset>重置筛选</button></section>`;
    $("caPageInfo").textContent = `${page} / ${totalPages} 页`;
    $("caPrevious").disabled = page <= 1; $("caNext").disabled = page >= totalPages;
  }
  function reset() { query = filter = ""; page = 1; $("caQuery").value = $("caFilter").value = ""; paint(); }
  function selectTab(next, focus = false) {
    if (!labels[next]) return;
    type = next; query = filter = ""; page = 1; $("caQuery").value = "";
    if (type !== "source") {
      const caption = type === "companies" || type === "products" || type === "analyses" ? "全部公司" : type === "jobs" ? "全部地点" : "全部分类";
      $("caFilter").innerHTML = `<option value="">${caption}</option>${[...new Set(options())].map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join("")}`;
      $("caQuery").placeholder = type === "jobs" ? "搜索公司、岗位或完整职位描述" : type === "companies" || type === "products" ? "搜索公司、产品或备注" : "搜索标题、分类或内容";
    }
    paint(); if (focus) $(`caTab-${type}`).focus();
  }
  function openDetail(id, trigger) {
    const item = collections[type]?.find((record) => record.id === id); if (!item) return;
    opener = trigger; $("caDetailType").textContent = labels[type];
    let body = "";
    if (type === "companies") body = `<dl class="ca-facts"><dt>产品条目</dt><dd>${item.products.length} 款（原站记录）</dd><dt>收录备注</dt><dd>${esc(item.note || "原站未补充备注")}</dd></dl><h3>旗下产品矩阵</h3><div class="ca-product-chips">${item.products.map((p) => tag(p)).join("")}</div>`;
    if (type === "products") body = `<dl class="ca-facts"><dt>所属公司 / 团队</dt><dd>${esc(item.company)}</dd><dt>归属备注</dt><dd>${esc(item.note || "原站未补充备注，归属待持续核验")}</dd></dl><button class="btn secondary" type="button" data-ca-company="${item.companyId}">查看所属公司档案</button>`;
    if (type === "analyses") body = `<p class="ca-card-meta">${esc(item.company)} · ${esc(item.date)}</p><h3>原站已有摘要</h3><p class="ca-detail-copy">${esc(item.text)}</p><p class="ca-boundary">原站没有完整正文，当前档案只保留以上全部已有摘要。历史阅读：${item.reads}。</p>`;
    if (type === "notes") body = `<p>${tag(item.tag)} · 原站 ${item.likes} 赞</p><img class="ca-note-cover" src="${item.image}" alt="${esc(item.title)}" /><p class="ca-boundary">原站仅提供封面与标题，没有可迁入的笔记全文。</p>`;
    if (type === "jobs") body = `<dl class="ca-facts"><dt>公司 / 来源</dt><dd>${esc(item.company)}</dd><dt>地点</dt><dd>${esc(item.city)}</dd><dt>岗位方向</dt><dd>${esc(item.focus)}</dd><dt>用工 / 经验</dt><dd>${esc(item.type)} · ${esc(item.exp)}</dd></dl><h3>原站完整岗位描述</h3><p class="ca-detail-copy">${esc(item.desc || item.focus)}</p><p class="ca-boundary">历史招聘资料，非当前在招确认。${esc(background.contactStatus)}</p>`;
    if (type === "resources") body = `${item.image ? `<img class="ca-resource-logo" src="${item.image}" alt="${esc(item.title)}" />` : ""}<p>${tag(item.type)} ${esc(item.tags)}</p><p class="ca-detail-copy">${esc(item.text)}</p>${item.number ? `<p>原站资源规模：${esc(item.number)}（历史描述）</p>` : ""}${item.contact ? `<p>${esc(item.contact)}</p>` : ""}${item.url ? `<a class="btn secondary" href="${item.url}" target="_blank" rel="noopener noreferrer">访问原有链接 ${icon("arrow")}</a>` : `<p class="ca-boundary">${esc(background.contactStatus)}</p>`}`;
    $("caDetail").innerHTML = `<h2 id="caDetailTitle">${esc(item.name || item.title)}</h2>${body}${sourceNote()}`;
    if (!$("caDialog").open) $("caDialog").showModal();
  }
  on($("caQuery"), "input", (event) => { query = event.target.value; page = 1; paint(); });
  on($("caFilter"), "change", (event) => { filter = event.target.value; page = 1; paint(); });
  on($("caFilters"), "submit", (event) => { event.preventDefault(); page = 1; paint(); });
  on($("caReset"), "click", reset);
  on($("caPageSize"), "change", (event) => { pageSize = Number(event.target.value); page = 1; paint(); });
  on($("caPrevious"), "click", () => { page--; paint(); });
  on($("caNext"), "click", () => { page++; paint(); });
  on($("caDetailClose"), "click", () => $("caDialog").close());
  on($("caDialog"), "click", (event) => { if (event.target === $("caDialog")) { const box = $("caDialog").getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) $("caDialog").close(); } });
  on($("caDialog"), "close", () => { if (opener?.isConnected) opener.focus(); });
  on(root, "click", (event) => {
    const tab = event.target.closest("[data-ca-tab]"); if (tab) selectTab(tab.dataset.caTab);
    const detail = event.target.closest("[data-ca-open]"); if (detail) openDetail(detail.dataset.caOpen, detail);
    if (event.target.closest("[data-ca-reset]")) reset();
    const company = event.target.closest("[data-ca-company]");
    if (company) { const id = company.dataset.caCompany; $("caDialog").close(); selectTab("companies"); openDetail(id, $("caTab-companies")); }
  });
  on(root.querySelector(".ca-tabs"), "keydown", (event) => {
    const tab = event.target.closest("[data-ca-tab]"); if (!tab || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault(); const index = tabs.findIndex(([key]) => key === tab.dataset.caTab);
    selectTab(tabs[event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length][0], true);
  });
  on($("caExport"), "click", () => {
    try {
      if (exportURL) URL.revokeObjectURL(exportURL);
      exportURL = URL.createObjectURL(new Blob([JSON.stringify(archive, null, 2)], { type: "application/json;charset=utf-8" }));
      const link = document.createElement("a"); link.href = exportURL; link.download = `竞品档案-繁星出海观察-${provenance.importedDate}.json`; link.click();
      $("caFeedback").textContent = "已导出全部分类资料及来源说明（JSON），图片使用工作台内置路径。";
    } catch { $("caFeedback").textContent = "导出失败，请稍后重试。"; }
  });
  selectTab("companies");
  cleanup = () => { controller.abort(); if ($("caDialog").open) $("caDialog").close(); if (exportURL) URL.revokeObjectURL(exportURL); };
}
function dispose() { cleanup?.(); cleanup = null; }
window.OrbitCompetitors = { render, mount, dispose };
