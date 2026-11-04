const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"></use></svg>`;

const docRow = (type, title, subtitle, tag, time) => `
  <div class="doc-row searchable">
    <div class="doc-title">
      <span class="doc-type ${type}">${icon("file")}</span>
      <div><strong>${title}</strong><small>${subtitle}</small></div>
    </div>
    <span class="doc-tag">${tag}</span><span>${time}</span>
    <button class="row-action" aria-label="更多操作">${icon("more")}</button>
  </div>`;

const mockPreview = (version = "V2.4") => `
  <div class="mock-preview">
    <div class="mock-browser">
      <div class="mock-bar"><span></span><span></span><span></span></div>
      <div class="mock-body"><div class="mock-sidebar"></div><div class="mock-content"><div class="mock-cover"></div><div class="mock-lines"><i></i><i></i><i></i><i></i></div></div></div>
    </div>
    <span class="version-pill">${version}</span>
  </div>`;

const dashboardPage = () => `
  <header class="page-head">
    <div><h1 class="page-title">上午好，${escapeHTML(getCurrentUserDisplayName())}</h1><p class="page-subtitle">今天有 3 个产品事项等待你推进，保持节奏。</p></div>
    <button class="btn primary create-btn">${icon("plus")} 新建内容</button>
  </header>
  <section class="stats-grid">
    <article class="stat-card"><span class="stat-icon purple">${icon("layout")}</span><div><small>产品原型</small><div class="stat-number">${getPrototypeCount()}</div></div><em>+ 2 本周</em></article>
    <article class="stat-card"><span class="stat-icon blue">${icon("file")}</span><div><small>产品文档</small><div class="stat-number">38</div></div><em>+ 6 本周</em></article>
    <article class="stat-card"><span class="stat-icon orange">${icon("cycle")}</span><div><small>进行中迭代</small><div class="stat-number">3</div></div><em>68% 完成</em></article>
  </section>
  <section class="dashboard-grid">
    <div class="content-stack">
      <section class="panel">
        <header class="panel-head"><div><h2>最近原型</h2><p>OneBank App · 核心链路重构</p></div><button class="text-btn" data-jump="prototype">查看全部 ${icon("arrow")}</button></header>
        <div class="prototype-feature">
          ${mockPreview()}
          <div class="prototype-info">
            <span class="badge green">评审通过</span>
            <h3>新用户开户流程优化</h3>
            <p>调整实名认证、绑卡及开户完成页的信息层级</p>
            <div class="meta-row"><div class="avatar-group"><span class="avatar small">林</span><span class="avatar small">周</span><span class="avatar small">陈</span></div><span>3 人协作</span><i class="dot-sep"></i><span>今天 09:45 更新</span></div>
          </div>
        </div>
      </section>
      <section class="panel">
        <header class="panel-head"><div><h2>最近文档</h2><p>快速继续你的产品思考</p></div><button class="text-btn" data-jump="document">查看全部 ${icon("arrow")}</button></header>
        <div class="document-list">
          ${docRow("prd","开户流程优化 PRD","林晓 · OneBank App","需求文档","今天 10:24")}
          ${docRow("research","年轻用户理财偏好调研","陈晨 · 增长实验室","用户研究","昨天 17:30")}
          ${docRow("note","V3.2 版本评审纪要","周野 · OneBank App","会议纪要","05 月 29 日")}
        </div>
      </section>
      <section class="panel">
        <header class="panel-head"><div><h2>当前迭代</h2><p>OneBank App · Sprint 24</p></div><button class="text-btn" data-jump="iteration">进入迭代 ${icon("arrow")}</button></header>
        <div class="sprint-content">
          <div class="sprint-progress"><small>整体进度</small><strong>68%</strong><div class="progress-track"><span></span></div><div class="progress-note"><span>已完成 17</span><span>共 25 项</span></div></div>
          <div class="work-breakdown">
            <div class="work-item"><small>待处理</small><strong>4</strong></div><div class="work-item"><small>开发中</small><strong>3</strong></div><div class="work-item"><small>待验收</small><strong>1</strong></div><div class="work-item"><small>已完成</small><strong>17</strong></div>
          </div>
        </div>
      </section>
    </div>
    <aside class="side-stack">
      <section class="panel">
        <header class="panel-head"><div><h2>团队动态</h2><p>与你相关的最近更新</p></div></header>
        <div class="activity-list">
          <div class="activity-item"><span class="avatar">周</span><div><p><strong>周野</strong> 在开户流程原型中回复了你</p><small>14 分钟前</small></div></div>
          <div class="activity-item"><span class="avatar">陈</span><div><p><strong>陈晨</strong> 更新了用户研究结论</p><small>1 小时前</small></div></div>
          <div class="activity-item"><span class="avatar">许</span><div><p><strong>许宁</strong> 完成任务「接入 OCR 识别」</p><small>2 小时前</small></div></div>
          <div class="activity-item"><span class="avatar">安</span><div><p><strong>安然</strong> 提交了 V3.2 验收反馈</p><small>昨天 18:42</small></div></div>
        </div>
      </section>
      <section class="panel">
        <header class="panel-head"><div><h2>近期日程</h2><p>下一个关键节点</p></div></header>
        <div class="agenda-list">
          <div class="agenda-item"><div class="agenda-date"><small>周二</small>02</div><div><strong>开户流程需求终审</strong><p>14:00 · 会议室 3A</p></div></div>
          <div class="agenda-item"><div class="agenda-date"><small>周四</small>04</div><div><strong>Sprint 24 版本验收</strong><p>10:30 · 线上会议</p></div></div>
        </div>
      </section>
    </aside>
  </section>`;

const defaultPrototypeCards = [
  ["新用户开户流程优化","实名认证、绑卡及开户完成页优化","V2.4","green","评审通过","今天 09:45",true],
  ["理财产品详情页改版","收益展示与风险提示信息重构","V1.8","orange","评审中","昨天 16:20",true],
  ["转账结果页体验优化","补充电子回单和分享路径","V1.2","gray","草稿","05 月 28 日",false],
  ["首页资产卡片升级","多账户资产概览及快捷入口","V3.1","green","已上线","05 月 26 日",false],
  ["消息中心重构","通知分类、批量操作和消息设置","V1.0","gray","草稿","05 月 24 日",false],
  ["信用卡还款提醒","自动还款签约与提醒设置流程","V2.0","orange","评审中","05 月 21 日",false],
];
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
const getCreatedPrototypeCards = () => {
  try {
    return JSON.parse(localStorage.getItem("orbit-created-prototypes") || "[]");
  } catch {
    return [];
  }
};
const getPrototypeCards = () => [...getCreatedPrototypeCards(), ...defaultPrototypeCards];
const getPrototypeCount = () => 12 + getCreatedPrototypeCards().length;
const getPrototypeDraftCount = () => 3 + getCreatedPrototypeCards().length;
const savePrototypeCard = (card) => localStorage.setItem("orbit-created-prototypes", JSON.stringify([card, ...getCreatedPrototypeCards()]));

const prototypePage = () => `
  <header class="page-head"><div><h1 class="page-title">产品原型</h1><p class="page-subtitle">集中管理产品方案、版本状态和评审协作。</p></div><button class="btn primary create-btn">${icon("plus")} 新建原型文档</button></header>
  <div class="toolbar">
    <label class="toolbar-search">${icon("search")}<input class="module-search" type="search" placeholder="搜索原型名称" /></label>
    <button class="btn secondary">${icon("filter")} 筛选</button><div class="toolbar-spacer"></div>
    <button class="view-btn active" aria-label="卡片视图">${icon("card")}</button><button class="view-btn" aria-label="列表视图">${icon("list")}</button>
  </div>
  <div class="filter-tabs"><button class="filter-chip active">全部 ${getPrototypeCount()}</button><button class="filter-chip">草稿 ${getPrototypeDraftCount()}</button><button class="filter-chip">评审中 4</button><button class="filter-chip">已完成 5</button></div>
  <section class="prototype-grid">${getPrototypeCards().map(([title,desc,version,color,state,time,star]) => `
    <article class="prototype-card searchable">${mockPreview(escapeHTML(version))}<div class="prototype-card-body"><div class="card-title-row"><h3>${escapeHTML(title)}</h3><button class="star ${star ? "active" : ""}" aria-label="收藏">${icon("star")}</button></div><p>${escapeHTML(desc)}</p><footer class="card-footer"><span class="badge ${color}">${state}</span><span>${time}</span></footer></div></article>`).join("")}</section>
  <div class="empty-state"><strong>没有找到相关原型</strong><span>试试其他关键词。</span></div>`;

const documents = [
  ["prd","开户流程优化 PRD","OneBank App","需求文档","林","林晓","评审中","review","今天 10:24"],
  ["research","年轻用户理财偏好调研","增长实验室","用户研究","陈","陈晨","已完成","done","昨天 17:30"],
  ["note","V3.2 版本评审纪要","OneBank App","会议纪要","周","周野","已完成","done","05 月 29 日"],
  ["prd","首页资产卡片升级说明","OneBank App","需求文档","林","林晓","草稿","draft","05 月 28 日"],
  ["research","开户漏斗数据分析","数据中台","数据分析","安","安然","已完成","done","05 月 26 日"],
  ["note","OCR 能力接入方案","OneBank App","技术方案","许","许宁","评审中","review","05 月 24 日"],
];
const documentPage = () => `
  <header class="page-head"><div><h1 class="page-title">产品文档</h1><p class="page-subtitle">沉淀需求、调研与决策，让产品上下文持续可用。</p></div><button class="btn primary create-btn">${icon("plus")} 新建文档</button></header>
  <div class="toolbar">
    <label class="toolbar-search">${icon("search")}<input class="module-search" type="search" placeholder="搜索文档名称" /></label>
    <button class="btn secondary">${icon("filter")} 类型筛选</button><button class="btn secondary">${icon("calendar")} 更新时间</button>
    <div class="toolbar-spacer"></div><button class="btn secondary">${icon("upload")} 导入文档</button>
  </div>
  <div class="filter-tabs"><button class="filter-chip active">全部 38</button><button class="filter-chip">需求文档 15</button><button class="filter-chip">用户研究 8</button><button class="filter-chip">会议纪要 11</button><button class="filter-chip">其他 4</button></div>
  <section class="data-panel">
    <table class="data-table"><thead><tr><th>文档名称</th><th>类型</th><th>负责人</th><th>状态</th><th>更新时间</th><th></th></tr></thead>
      <tbody>${documents.map(([type,title,space,kind,avatar,owner,status,statusClass,time]) => `<tr class="searchable"><td><div class="doc-title"><span class="doc-type ${type}">${icon("file")}</span><div><strong>${title}</strong><small>${space}</small></div></div></td><td>${kind}</td><td><span class="owner"><span class="avatar">${avatar}</span>${owner}</span></td><td><span class="status-tag ${statusClass}">${status}</span></td><td>${time}</td><td><button class="row-action" aria-label="更多操作">${icon("more")}</button></td></tr>`).join("")}</tbody>
    </table>
    <div class="empty-state"><strong>没有找到相关文档</strong><span>试试其他关键词。</span></div>
  </section>`;

const tasks = [
  ["todo","补充开户失败场景文案","需求 · ONB-242","林","high"],
  ["todo","梳理 OCR 识别异常码","需求 · ONB-246","周",""],
  ["dev","接入身份证 OCR 识别","研发 · ONB-238","许","high"],
  ["dev","调整开户完成页布局","研发 · ONB-241","赵",""],
  ["dev","补充埋点事件上报","研发 · ONB-245","安","low"],
  ["test","实名结果页验收","验收 · ONB-234","林",""],
  ["done","完成银行卡选择器","需求 · ONB-229","陈","low"],
  ["done","统一开户页顶部导航","研发 · ONB-230","赵",""],
];
const taskCard = ([,title,meta,avatar,priority]) => `<article class="task-card searchable"><p>${title}</p><small>${meta}</small><footer class="task-footer"><span class="avatar">${avatar}</span><i class="priority ${priority}"></i></footer></article>`;
const iterationPage = () => `
  <header class="page-head"><div><h1 class="page-title">迭代管理</h1><p class="page-subtitle">追踪版本节奏、事项状态和关键交付节点。</p></div><button class="btn primary create-btn">${icon("plus")} 新建迭代</button></header>
  <section class="sprint-banner"><div><h2>Sprint 24 · 开户体验优化</h2><p>05 月 25 日 - 06 月 05 日 · 还有 4 天结束</p></div><div class="progress-track"><span></span></div><strong>68%</strong><button class="btn secondary">迭代设置</button></section>
  <div class="toolbar"><label class="toolbar-search">${icon("search")}<input class="module-search" type="search" placeholder="搜索迭代事项" /></label><button class="btn secondary">${icon("filter")} 筛选</button><div class="toolbar-spacer"></div><button class="btn secondary">${icon("calendar")} 版本时间线</button></div>
  <section class="kanban">
    ${[["待处理","todo"],["开发中","dev"],["待验收","test"],["已完成","done"]].map(([name,key]) => {
      const list = tasks.filter((task) => task[0] === key);
      return `<div class="kanban-col"><header class="kanban-head"><strong>${name}</strong><span>${list.length}</span></header>${list.map(taskCard).join("")}</div>`;
    }).join("")}
  </section>
  <div class="empty-state"><strong>没有找到相关事项</strong><span>试试其他关键词。</span></div>`;

const accountStorageKey = "orbit-managed-accounts";
const sharedAuth = window.OrbitAuth;
let cloudAccounts = [];
let accountListLoading = false;
let accountListError = "";
let accountRequestVersion = 0;
let accountCreatePending = false;
const getLocalManagedAccounts = () => {
  try {
    const accounts = JSON.parse(localStorage.getItem(accountStorageKey) || "[]");
    return Array.isArray(accounts) ? accounts : [];
  } catch {
    return [];
  }
};
const getManagedAccounts = () => sharedAuth.enabled ? cloudAccounts : getLocalManagedAccounts();
const saveManagedAccounts = (accounts) => localStorage.setItem(accountStorageKey, JSON.stringify(accounts));
const normalizeUsername = (value) => value.trim().toLowerCase();
const getCurrentUserDisplayName = () => currentUser === "admin" ? "管理员" : currentUser || "林晓";
const formatAccountTime = (value) => value ? new Date(value).toLocaleString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }) : "尚未登录";
const accountSettingsPage = () => {
  const accounts = getManagedAccounts();
  const localAccounts = sharedAuth.enabled ? getLocalManagedAccounts() : [];
  const enabledCount = accounts.filter((account) => account.enabled).length + 1;
  const rows = [
    `<tr><td><span class="account-name"><span class="avatar">管</span><span><strong>admin</strong><small>系统管理员</small></span></span></td><td><span class="status-tag done">启用</span></td><td>系统内置</td><td>当前账号</td><td><span class="account-protected">不可操作</span></td></tr>`,
    ...accounts.map((account) => `<tr data-account-row="${escapeHTML(account.id)}"><td><span class="account-name"><span class="avatar">${escapeHTML(account.username.slice(0, 1).toUpperCase())}</span><span><strong>${escapeHTML(account.username)}</strong><small>普通成员</small></span></span></td><td><span class="status-tag ${account.enabled ? "done" : "draft"}">${account.enabled ? "启用" : "已停用"}</span></td><td>${escapeHTML(formatAccountTime(account.createdAt))}</td><td>${escapeHTML(formatAccountTime(account.lastLogin))}</td><td><span class="account-actions"><button class="text-btn" type="button" data-account-action="toggle" data-account-id="${escapeHTML(account.id)}">${account.enabled ? "停用" : "启用"}</button><button class="text-btn danger" type="button" data-account-action="delete" data-account-id="${escapeHTML(account.id)}">删除</button></span></td></tr>`),
  ];
  return `
    <header class="page-head"><div><h1 class="page-title">管理设置</h1><p class="page-subtitle">${sharedAuth.enabled ? "云端统一管理账号，创建后可在其他电脑和浏览器登录。" : "本机演示模式：账号仅在当前浏览器可用，不支持其他电脑登录。"}</p></div><span class="badge ${sharedAuth.enabled ? "green" : ""}">${sharedAuth.enabled ? "云端共享账号" : "仅本机演示"}</span></header>
    <div id="accountNotices">${accountListError ? `<div class="account-notice error" role="alert">${escapeHTML(accountListError)}<button class="text-btn" id="accountRetry" type="button">重试</button></div>` : ""}
    ${localAccounts.length ? `<div class="account-notice"><div><strong>此浏览器有 ${localAccounts.length} 个旧账号可迁移</strong><p>此提醒仅针对旧版本账号，不影响新建云端账号使用。迁移保留原密码和启用状态，只上传加盐密码摘要，不上传明文；已存在的云端账号会跳过，不会覆盖。</p></div><button class="btn secondary" id="accountMigrate" type="button" ${accountListLoading || accountListError ? "disabled" : ""}>迁移本机旧账号</button></div>` : ""}
    </div>
    <section class="account-summary"><article><small>全部账号</small><strong>${accountListLoading ? "--" : accounts.length + 1}</strong></article><article><small>正常启用</small><strong>${accountListLoading ? "--" : enabledCount}</strong></article><article><small>已停用</small><strong>${accountListLoading ? "--" : accounts.length + 1 - enabledCount}</strong></article></section>
    <section class="account-layout">
      <form id="accountCreateForm" class="panel account-create" autocomplete="off">
        <header class="panel-head"><div><h2>创建登录账号</h2><p>${sharedAuth.enabled ? "创建成功后，成员即可在其他电脑登录。" : "仅在此浏览器登录，不能分享给其他电脑。"}</p></div></header>
        <div class="account-form-body">
          <label class="form-label" for="accountUsername">新成员账号<input id="accountUsername" name="newMemberUsername" type="text" maxlength="30" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="accountUsernameHint accountFormError" placeholder="为成员输入新的账号名称" required /></label>
          <p class="account-field-hint" id="accountUsernameHint">3-30 位字母、数字、点、下划线或短横线；admin 已保留，不能重复创建。</p>
          <label class="form-label" for="accountPassword">新成员密码<span class="password-wrap account-password-wrap"><input id="accountPassword" name="newMemberPassword" type="password" minlength="6" maxlength="64" autocomplete="new-password" aria-describedby="accountFormError" placeholder="设置成员密码，至少 6 位" required /><button id="accountPasswordToggle" class="password-toggle" type="button">显示</button></span></label>
          <label class="account-enabled"><input id="accountEnabled" type="checkbox" checked /> 创建后立即启用</label>
          <p id="accountFormError" class="form-error" role="alert"></p>
          <p id="accountFormSuccess" class="account-form-success" role="status" aria-live="polite" hidden></p>
          <button class="btn primary account-submit" type="submit" ${sharedAuth.enabled && (accountListLoading || accountListError) ? "disabled" : ""}>${icon("plus")} 创建账号</button>
          <p class="account-security-note">${sharedAuth.enabled ? "密码经加盐摘要和服务端密钥保护后保存在云端，不保存明文。" : "密码摘要仅保存在当前浏览器，不会同步到其他设备。"}</p>
        </div>
      </form>
      <section class="data-panel account-list">
        <header class="panel-head"><div><h2>登录账号</h2><p>${accountListLoading ? "正在读取云端账号…" : `共 ${accounts.length + 1} 个账号，可启用、停用或删除成员账号。`}</p></div>${sharedAuth.enabled ? '<button class="text-btn" id="accountRefresh" type="button">刷新</button>' : ""}</header>
        <table class="data-table" aria-busy="${accountListLoading}"><thead><tr><th>账号</th><th>状态</th><th>创建时间</th><th>最近登录</th><th>操作</th></tr></thead><tbody>${accountListLoading ? '<tr><td colspan="5">正在加载账号，请稍候…</td></tr>' : accountListError ? '<tr><td colspan="5">账号列表加载失败，请重试。</td></tr>' : rows.join("")}</tbody></table>
      </section>
    </section>
    <div class="account-browser-note"><strong>使用范围说明</strong><span>${sharedAuth.enabled ? "账号由云端统一验证，支持不同设备和浏览器登录。停用或删除账号后，该账号已有登录会话将失效。原型内容和工具文件仍按原方式在本机处理，不会随账号自动同步。" : "尚未连接共享账号服务。当前账号只在此浏览器有效，其他设备无法使用；不要将本机演示账号当作团队账号分发。"}</span></div>`;
};

const pages = {
  dashboard: { title: "工作台", render: dashboardPage },
  prototype: { title: "产品原型", render: prototypePage },
  document: { title: "产品文档", render: documentPage },
  iteration: { title: "迭代管理", render: iterationPage },
  tools: { title: "工具箱", render: () => window.OrbitTools.render() },
  competitors: { title: "竞品档案", render: () => window.OrbitCompetitors.render() },
  settings: { title: "管理设置", render: accountSettingsPage },
};

let currentPage = "dashboard";
let currentUser = null;
let authRevision = 0;
const root = document.querySelector("#pageRoot");
const crumb = document.querySelector("#crumbTitle");
const modal = document.querySelector("#modalBackdrop");
const modalTitle = document.querySelector("#modalTitle");
const modalDescription = document.querySelector("#modalDescription");
const createName = document.querySelector("#createName");
const createDescription = document.querySelector("#createDescription");
const createVersion = document.querySelector("#createVersion");
const prototypeFormFields = document.querySelector("#prototypeFormFields");
const toast = document.querySelector("#toast");
const loginView = document.querySelector("#loginView");
const appShell = document.querySelector("#appShell");
const loginForm = document.querySelector("#loginForm");
const loginUsername = document.querySelector("#loginUsername");
const loginPassword = document.querySelector("#loginPassword");
const loginError = document.querySelector("#loginError");
const rememberLogin = document.querySelector("#rememberLogin");
const adminSettingsNav = document.querySelector("#adminSettingsNav");
const profileAvatar = document.querySelector("#profileAvatar");
const profileName = document.querySelector("#profileName");
const profileRole = document.querySelector("#profileRole");

function getSessionUsername() {
  const value = localStorage.getItem("orbit-authenticated") || sessionStorage.getItem("orbit-authenticated");
  return value === "true" ? "admin" : value;
}

function setSessionUsername(username, persistent) {
  localStorage.removeItem("orbit-authenticated");
  sessionStorage.removeItem("orbit-authenticated");
  (persistent ? localStorage : sessionStorage).setItem("orbit-authenticated", username);
}

function updateCurrentUserUI() {
  const admin = currentUser === "admin";
  adminSettingsNav.hidden = !admin;
  profileAvatar.textContent = admin ? "管" : (currentUser || "用").slice(0, 1).toUpperCase();
  profileName.textContent = admin ? "管理员" : currentUser;
  profileRole.textContent = admin ? "系统管理员" : "团队成员";
}

function isValidSessionUser(username) {
  return username === "admin" || getManagedAccounts().some((account) => account.username === username && account.enabled);
}

function bytesToHex(bytes) {
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashAccountPassword(password, saltHex) {
  const encoder = new TextEncoder();
  const salt = Uint8Array.from(saltHex.match(/.{2}/g), (value) => parseInt(value, 16));
  const material = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" }, material, 256);
  return bytesToHex(bits);
}

function createSalt() {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  return bytesToHex(salt);
}

function showLogin() {
  ++authRevision;
  window.OrbitTools.dispose();
  window.OrbitCompetitors.dispose();
  currentUser = null;
  loginView.classList.remove("auth-hidden");
  appShell.classList.add("auth-hidden");
  loginPassword.value = "";
  loginError.textContent = "";
  document.querySelector("#passwordToggle").textContent = "显示";
  loginPassword.type = "password";
  loginUsername.focus();
}

function showWorkbench() {
  ++authRevision;
  loginView.classList.add("auth-hidden");
  appShell.classList.remove("auth-hidden");
  updateCurrentUserUI();
  render("dashboard");
}

function render(page) {
  if (page === "settings" && currentUser !== "admin") {
    page = "dashboard";
    showToast("仅管理员可以访问管理设置");
  }
  window.OrbitTools.dispose();
  window.OrbitCompetitors.dispose();
  currentPage = page;
  if (page === "settings" && sharedAuth.enabled) {
    accountListLoading = true;
    accountListError = "";
  }
  root.innerHTML = pages[page].render();
  if (page === "settings" && sharedAuth.enabled) refreshCloudAccounts();
  if (page === "tools") window.OrbitTools.mount(root);
  if (page === "competitors") window.OrbitCompetitors.mount(root);
  crumb.textContent = pages[page].title;
  document.querySelector('.nav-item[data-page="prototype"] b').textContent = getPrototypeCount();
  document.querySelectorAll(".nav-item[data-page]").forEach((item) => item.classList.toggle("active", item.dataset.page === page));
  root.scrollTop = 0;
}

async function refreshCloudAccounts() {
  const requestVersion = ++accountRequestVersion;
  accountListLoading = true;
  accountListError = "";
  updateAccountSettingsData();
  try {
    const accounts = await sharedAuth.listAccounts();
    if (requestVersion !== accountRequestVersion || currentUser !== "admin") return;
    cloudAccounts = accounts;
    return true;
  } catch (error) {
    if (requestVersion !== accountRequestVersion || currentUser !== "admin") return;
    if (error.code === "UNAUTHENTICATED") {
      showLogin();
      loginError.textContent = error.message;
      return;
    }
    accountListError = error.message;
    return false;
  } finally {
    if (requestVersion === accountRequestVersion) {
      accountListLoading = false;
      updateAccountSettingsData();
    }
  }
}

function updateAccountSettingsData() {
  if (currentPage !== "settings" || currentUser !== "admin") return;
  const template = document.createElement("template");
  template.innerHTML = accountSettingsPage();
  // Refresh remote data without replacing the form or discarding input in progress.
  for (const selector of ["#accountNotices", ".account-summary", ".account-list"]) {
    root.querySelector(selector)?.replaceWith(template.content.querySelector(selector));
  }
  const submit = root.querySelector('#accountCreateForm button[type="submit"]');
  if (submit) submit.disabled = accountCreatePending || accountListLoading || Boolean(accountListError);
}

function accountFormError(form, message, field) {
  form.querySelector("#accountFormError").textContent = message;
  form.querySelector("#accountFormSuccess").hidden = true;
  if (field) { field.setAttribute("aria-invalid", "true"); field.focus(); }
}

function openModal() {
  const copy = {
    dashboard: ["新建内容", "选择你想要沉淀的产品内容，从一个清晰的名称开始。"],
    prototype: ["新建原型文档", "创建原型文档，后续可持续补充方案并关联评审状态。"],
    document: ["新建产品文档", "创建文档并持续沉淀产品决策上下文。"],
    iteration: ["新建产品迭代", "定义迭代目标和时间范围，开始推进事项。"],
  };
  [modalTitle.textContent, modalDescription.textContent] = copy[currentPage];
  createName.value = "";
  createDescription.value = "";
  createVersion.value = "V1.0";
  prototypeFormFields.classList.toggle("auth-hidden", currentPage !== "prototype");
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  setTimeout(() => createName.focus(), 50);
}
function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}
function showToast(message) {
  toast.querySelector("span").textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}
function runSearch(value) {
  const query = value.trim().toLowerCase();
  const items = [...root.querySelectorAll(".searchable")];
  let visible = 0;
  items.forEach((item) => {
    const hit = !query || item.textContent.toLowerCase().includes(query);
    item.style.display = hit ? "" : "none";
    if (hit) visible += 1;
  });
  const empty = root.querySelector(".empty-state");
  if (empty) empty.style.display = visible ? "none" : "block";
}

document.addEventListener("click", async (event) => {
  const nav = event.target.closest("[data-page]");
  const jump = event.target.closest("[data-jump]");
  if (nav) render(nav.dataset.page);
  if (jump) render(jump.dataset.jump);
  if (event.target.closest(".create-btn")) openModal();
  const star = event.target.closest(".star");
  if (star) {
    star.classList.toggle("active");
    showToast(star.classList.contains("active") ? "已加入收藏" : "已取消收藏");
  }
  const chip = event.target.closest(".filter-chip");
  if (chip) {
    chip.parentElement.querySelectorAll(".filter-chip").forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
  }
  if (event.target.closest("#accountPasswordToggle")) {
    const input = root.querySelector("#accountPassword");
    const showPassword = input.type === "password";
    input.type = showPassword ? "text" : "password";
    event.target.closest("#accountPasswordToggle").textContent = showPassword ? "隐藏" : "显示";
  }
  const accountAction = event.target.closest("[data-account-action]");
  if (event.target.closest("#accountRefresh, #accountRetry") && currentUser === "admin" && sharedAuth.enabled) {
    await refreshCloudAccounts();
  }
  const migrate = event.target.closest("#accountMigrate");
  if (migrate && currentUser === "admin" && sharedAuth.enabled) {
    const accounts = getLocalManagedAccounts();
    if (!window.confirm(`将此浏览器的 ${accounts.length} 个旧账号及加盐密码摘要迁移到 Cloudflare 账号服务？原密码保持可用，已存在的云端账号不会覆盖。`)) return;
    migrate.disabled = true;
    migrate.textContent = "正在迁移…";
    try {
      const result = await sharedAuth.importAccounts(accounts);
      // Keep a local copy until the complete cloud import has been acknowledged.
      localStorage.removeItem(accountStorageKey);
      await refreshCloudAccounts();
      showToast(`迁移完成：新增 ${result.imported} 个，跳过已有 ${result.skipped} 个`);
    } catch (error) {
      showToast(error.message);
      if (migrate.isConnected) { migrate.disabled = false; migrate.textContent = "迁移本机旧账号"; }
    }
  }
  if (accountAction && currentUser === "admin") {
    const accounts = getManagedAccounts();
    const account = accounts.find((item) => item.id === accountAction.dataset.accountId);
    if (!account) return;
    if (sharedAuth.enabled) {
      const action = accountAction.dataset.accountAction;
      if (action === "delete" && !window.confirm(`确认删除账号“${account.username}”吗？删除后该账号无法登录，已有会话将失效。`)) return;
      accountAction.disabled = true;
      try {
        if (action === "toggle") await sharedAuth.updateAccount(account.id, !account.enabled);
        if (action === "delete") await sharedAuth.deleteAccount(account.id);
        await refreshCloudAccounts();
        showToast(`${account.username} 已${action === "delete" ? "删除" : account.enabled ? "停用" : "启用"}`);
      } catch (error) {
        showToast(error.message);
        if (accountAction.isConnected) accountAction.disabled = false;
      }
      return;
    }
    if (accountAction.dataset.accountAction === "toggle") {
      account.enabled = !account.enabled;
      saveManagedAccounts(accounts);
      render("settings");
      showToast(`${account.username} 已${account.enabled ? "启用" : "停用"}`);
    }
    if (accountAction.dataset.accountAction === "delete" && window.confirm(`确认删除账号“${account.username}”吗？删除后将无法登录。`)) {
      saveManagedAccounts(accounts.filter((item) => item.id !== account.id));
      render("settings");
      showToast(`${account.username} 已删除`);
    }
  }
});

document.addEventListener("submit", async (event) => {
  if (!event.target.matches("#accountCreateForm")) return;
  event.preventDefault();
  if (currentUser !== "admin" || accountCreatePending || (sharedAuth.enabled && (accountListLoading || accountListError))) return;
  const form = event.target;
  const usernameInput = form.querySelector("#accountUsername");
  const passwordInput = form.querySelector("#accountPassword");
  const error = form.querySelector("#accountFormError");
  error.textContent = "";
  form.querySelector("#accountFormSuccess").hidden = true;
  for (const input of [usernameInput, passwordInput]) input.removeAttribute("aria-invalid");
  const username = normalizeUsername(usernameInput.value);
  const password = passwordInput.value;
  if (!/^[a-z0-9._-]{3,30}$/.test(username)) {
    accountFormError(form, "账号需为 3-30 位字母、数字、点、下划线或短横线。", usernameInput);
    return;
  }
  if (username === "admin") {
    accountFormError(form, "admin 是已存在的系统管理员账号，请为成员输入一个新的账号名称。", usernameInput);
    return;
  }
  if (getManagedAccounts().some((account) => account.username === username)) {
    accountFormError(form, `账号“${username}”已存在，无需重复创建；请在右侧列表查看，或更换账号名称。`, usernameInput);
    return;
  }
  if (password.length < 6) {
    accountFormError(form, "密码至少需要 6 位。", passwordInput);
    return;
  }
  const submit = form.querySelector("button[type=submit]");
  const enabled = form.querySelector("#accountEnabled").checked;
  accountCreatePending = true;
  submit.disabled = true;
  submit.textContent = "正在创建…";
  for (const input of form.querySelectorAll("input")) input.disabled = true;
  try {
    if (sharedAuth.enabled) {
      const { account } = await sharedAuth.createAccount(username, password, enabled);
      if (!form.isConnected || currentUser !== "admin") return;
      form.reset();
      passwordInput.type = "password";
      form.querySelector("#accountPasswordToggle").textContent = "显示";
      const success = form.querySelector("#accountFormSuccess");
      success.hidden = false;
      success.textContent = `账号“${account.username}”已保存到云端。${account.enabled ? "成员可在其他电脑使用该账号和刚设置的密码登录。" : "当前为停用状态，启用后才能登录。"}`;
      const refreshed = await refreshCloudAccounts();
      if (refreshed === false && success.isConnected) success.textContent += " 账号列表刷新失败，请点击重试；无需重复创建。";
      showToast(`${account.username} 已保存到云端`);
      return;
    }
    const salt = createSalt();
    const account = { id: crypto.randomUUID(), username, salt, passwordHash: await hashAccountPassword(password, salt), enabled, createdAt: new Date().toISOString(), lastLogin: null };
    saveManagedAccounts([...getManagedAccounts(), account]);
    render("settings");
    showToast(`${username} 创建成功`);
  } catch (failure) {
    if (form.isConnected) accountFormError(form, sharedAuth.enabled ? failure.message : "账号创建失败，请刷新页面后重试。");
  } finally {
    accountCreatePending = false;
    if (form.isConnected) {
      submit.disabled = sharedAuth.enabled && (accountListLoading || Boolean(accountListError));
      submit.innerHTML = `${icon("plus")} 创建账号`;
      for (const input of form.querySelectorAll("input")) input.disabled = false;
    }
  }
});

document.addEventListener("input", (event) => {
  if (event.target.matches(".module-search")) runSearch(event.target.value);
  if (event.target.matches("#accountUsername, #accountPassword")) {
    event.target.removeAttribute("aria-invalid");
    const form = event.target.closest("form");
    form.querySelector("#accountFormError").textContent = "";
    form.querySelector("#accountFormSuccess").hidden = true;
  }
});

document.querySelector("#modalClose").addEventListener("click", closeModal);
document.querySelector("#modalCancel").addEventListener("click", closeModal);
document.querySelector("#modalConfirm").addEventListener("click", () => {
  if (!createName.value.trim()) {
    createName.focus();
    createName.style.borderColor = "#e76d76";
    return;
  }
  createName.style.borderColor = "";
  if (currentPage === "prototype") {
    savePrototypeCard([
      createName.value.trim(),
      createDescription.value.trim() || "暂未补充原型文档说明",
      createVersion.value.trim() || "V1.0",
      "gray",
      "草稿",
      "刚刚创建",
      false,
    ]);
    render("prototype");
  }
  closeModal();
  showToast(`${createName.value.trim()} 创建成功`);
});
modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector("#globalSearch").focus();
  }
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const username = normalizeUsername(loginUsername.value);
  const password = loginPassword.value;
  if (sharedAuth.enabled) {
    const submit = loginForm.querySelector("button[type=submit]");
    if (submit.disabled) return;
    if (!username || !password) { loginError.textContent = "请输入账号和密码。"; return; }
    ++authRevision;
    submit.disabled = true;
    loginError.textContent = "正在验证云端账号…";
    try {
      const user = await sharedAuth.login(username, password, rememberLogin.checked);
      currentUser = user.username;
      loginPassword.value = "";
      showWorkbench();
      showToast(`${username} 登录成功`);
    } catch (error) {
      loginError.textContent = error.message;
      loginPassword.focus();
    } finally { submit.disabled = false; }
    return;
  }
  let authenticated = username === "admin" && password === "admin";
  let account = null;
  if (!authenticated) {
    account = getManagedAccounts().find((item) => item.username === username);
    if (account && !account.enabled) {
      loginError.textContent = "该账号已停用，请联系管理员。";
      return;
    }
    if (account) authenticated = account.passwordHash === await hashAccountPassword(password, account.salt);
  }
  if (authenticated) {
    currentUser = username;
    setSessionUsername(username, rememberLogin.checked);
    if (account) {
      account.lastLogin = new Date().toISOString();
      saveManagedAccounts(getManagedAccounts().map((item) => item.id === account.id ? account : item));
    }
    showWorkbench();
    showToast(username === "admin" ? "管理员登录成功" : `${username} 登录成功`);
    return;
  }
  loginError.textContent = "账号或密码错误，请重新输入。";
  loginPassword.focus();
});

document.querySelector("#passwordToggle").addEventListener("click", (event) => {
  const showPassword = loginPassword.type === "password";
  loginPassword.type = showPassword ? "text" : "password";
  event.currentTarget.textContent = showPassword ? "隐藏" : "显示";
});

document.querySelector("#logoutButton").addEventListener("click", async () => {
  if (sharedAuth.enabled) {
    ++accountRequestVersion;
    cloudAccounts = [];
    try { await sharedAuth.logout(); }
    catch { showToast("本机已退出；网络不可用，云端会话将按有效期到期。"); }
  }
  localStorage.removeItem("orbit-authenticated");
  sessionStorage.removeItem("orbit-authenticated");
  showLogin();
});

document.querySelector("#forgotPassword").addEventListener("click", () => {
  loginError.textContent = "请联系管理员核对账号是否启用、是否已迁移到云端，以及登录密码。";
});

async function initializeLogin() {
  if (sharedAuth.enabled) {
    localStorage.removeItem("orbit-authenticated");
    sessionStorage.removeItem("orbit-authenticated");
    document.querySelector("#loginTip").textContent = "云端账号登录：支持不同设备和浏览器。请使用管理员分配的账号。";
    showLogin();
    const setupToken = new URLSearchParams(location.hash.slice(1)).get("setup");
    if (setupToken) {
      history.replaceState(null, "", location.pathname + location.search);
      loginForm.hidden = true;
      const setupForm = document.querySelector("#adminSetupForm");
      setupForm.hidden = false;
      setupForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const password = document.querySelector("#setupPassword").value;
        const confirm = document.querySelector("#setupPasswordConfirm").value;
        const error = document.querySelector("#setupError");
        if (password.length < 12) { error.textContent = "管理员密码至少需要 12 位。"; return; }
        if (password !== confirm) { error.textContent = "两次密码不一致。"; return; }
        const submit = setupForm.querySelector("button[type=submit]");
        if (submit.disabled) return;
        submit.disabled = true;
        error.textContent = "正在初始化管理员…";
        try {
          currentUser = (await sharedAuth.setup(password, setupToken)).username;
          setupForm.reset();
          setupForm.hidden = true;
          loginForm.hidden = false;
          showWorkbench();
          showToast("云端管理员已创建，请在管理设置中创建或迁移成员账号");
        } catch (failure) { error.textContent = failure.message; }
        finally { submit.disabled = false; }
      });
      return;
    }
    const submit = loginForm.querySelector("button[type=submit]");
    submit.disabled = true;
    try {
      const user = await sharedAuth.restore();
      if (user) { currentUser = user.username; showWorkbench(); }
    } catch (error) { loginError.textContent = error.message; }
    finally { submit.disabled = false; }
    return;
  }
  document.querySelector("#loginTip").innerHTML = '仅本机演示，不支持跨设备账号。管理员：<strong>admin</strong> / <strong>admin</strong>';
  const restoredUsername = getSessionUsername();
  if (restoredUsername && isValidSessionUser(restoredUsername)) {
    currentUser = restoredUsername;
    showWorkbench();
    return;
  }
  localStorage.removeItem("orbit-authenticated");
  sessionStorage.removeItem("orbit-authenticated");
  showLogin();
}
initializeLogin();

document.addEventListener("visibilitychange", async () => {
  if (document.hidden || !sharedAuth.enabled || !currentUser) return;
  const revision = authRevision;
  try {
    const user = await sharedAuth.restore();
    if (revision === authRevision && !user) { showLogin(); loginError.textContent = "登录已过期或账号已停用，请重新登录。"; }
  } catch { /* A temporary network failure must not turn into local authentication. */ }
});
