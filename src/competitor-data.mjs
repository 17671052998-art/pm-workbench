import { companies as sourceCompanies, jobs as sourceJobs } from "./competitor-source.mjs";

export const provenance = {
  name: "繁星出海观察",
  url: "https://17671052998-art.github.io/fanxing-overseas-observer/",
  sourceRevision: "92dbd14",
  snapshotDate: "2026-09-10",
  importedDate: "2026-11-04",
  description: "聚焦中东社交与海外语聊，把产品、增长与商业化的变化，整理成可用判断。",
  notice: "原站历史资料迁入，不代表当前经营、招聘或合作状态；公司归属、岗位与数字仍需核验。原站未提供的正文和联系方式没有补写。",
};
const asset = (path) => path ? `./assets/competitors/${path.replace(/^\/assets\//, "")}` : "";

export const companies = sourceCompanies.map((company, i) => ({ ...company, id: `company-${i + 1}`, logo: asset(company.logo) }));
export const products = companies.flatMap((company) => company.products.map((name, i) => ({ id: `${company.id}-product-${i + 1}`, name, company: company.name, companyId: company.id, note: company.note })));
export const jobs = sourceJobs.map((job, i) => ({ ...job, id: `job-${i + 1}` }));
export const notes = [
  { id: "note-1", image: asset("/assets/notes/latest-1.webp"), tag: "产品观察", title: "13万美元大R挂首页，不怕被竞品挖走吗？", likes: 22 },
  { id: "note-2", image: asset("/assets/notes/latest-2.webp"), tag: "行业访谈", title: "TopTop资深产品Ray，说透了什么叫本地化", likes: 34 },
  { id: "note-3", image: asset("/assets/notes/latest-3.webp"), tag: "公司观察", title: "一年营收150亿的欢聚，为什么复制不出第二", likes: 64 },
];
export const analyses = [
  { id: "analysis-1", company: "广州核芯互乐科技有限公司", date: "2026年9月5日", title: "广州核芯互乐深度研究：Hawa、Binmo背后，一家中东语聊公司的“社交+游戏”转型", text: "广州核芯互乐科技有限公司成立于2020年6月15日，注册地址位于广州天河棠下。最新招聘平台工商信息显示，注册资本133.34万元，公司性质为有限责任公司（外商投资、非独资），当前经营状态正常。", reads: 17 },
  { id: "analysis-2", company: "深圳音果互娱", date: "2026年9月4日", title: "深圳音果互娱深度研究：Falla背后的中东语聊生意，如何把小体量用户做成高流水", text: "深圳音果互娱网络科技有限公司成立于2020年11月17日，总部位于深圳南山区深圳湾科技生态园。公司主营海外泛娱乐社交业务，核心团队成员来自YY语音、金山软件。", reads: 11 },
  { id: "analysis-3", company: "赤子城科技", date: "2026年9月4日", title: "赤子城科技深度研究：从工具出海到全球社交矩阵，如何做成年收近70亿的出海公司", text: "赤子城科技创办于2009年，2013年正式开启全球化，2019年在香港交易所主板上市。公司产品已覆盖150多个国家和地区，累计服务全球用户超过10亿。", reads: 3 },
  { id: "analysis-4", company: "杭州富聊科技有限公司", date: "2026年9月4日", title: "杭州富聊科技深度研究：从「聊天赚钱」到Chamet出海，一家社交公司的13年生死录", text: "杭州富聊科技有限公司成立于2013年7月19日，早期核心产品“富聊”主打有偿聊天，后来逐步转向海外视频社交。", reads: 5 },
  { id: "analysis-5", company: "深圳市视波信息科技有限公司", date: "2026年9月4日", title: "深圳视波公司研究：中东语聊出海，Whisper如何做到千万级用户？", text: "深圳市视波信息科技有限公司成立于2020年，是一家明显以海外市场为核心的泛娱乐社交公司，核心产品 Whisper 主打多人语音社交。", reads: 11 },
];
export const resources = [
  { id: "resource-1", type: "实用工具", title: "沉浸式翻译", image: asset("/assets/immersive-translate.png"), tags: "翻译 / 阅读工具", text: "网页双语对照与沉浸式阅读，适合检索海外产品信息和资料。", contact: "推荐人：盖伦", url: "https://immersivetranslate.com/zh-Hans/" },
  { id: "resource-2", type: "实用工具", title: "VibeHub 产品术语", image: asset("/assets/vibehub.png"), tags: "产品 / Vibe Coding", text: "用可视化图解理解产品概念、使用场景与边界，更准确地向 AI 表达需求。", contact: "推荐人：繁星", url: "https://vibe-hub.org/topics/product" },
  { id: "resource-3", type: "合作链接", title: "极瞬动画有限公司", image: asset("/assets/jishun-animation.png"), tags: "成品礼物 · 定制设计 · 动画制作", text: "成品直播礼物，承接各类定制设计。欢迎了解直播互动礼物与视觉内容合作方案。", url: "https://jsgift.top/" },
  ...[
    ["产品", "180+", "社交、语聊、直播、AI 陪伴与游戏化产品负责人。", "增长 · 匹配 · 社区 · 商业化"],
    ["运营", "260+", "内容、活动、用户运营与公会生态的一线操盘者。", "内容 · 活动 · 社群 · 公会"],
    ["市场", "120+", "品牌、投放、出海本地化和创作者合作资源。", "品牌 · 投放 · KOL · 出海"],
    ["支付", "", "支付接入、收单、风控与结算相关的服务商及从业者。", "收单 · 风控 · 结算 · 合规"],
    ["游戏", "", "休闲游戏、社交玩法、发行与游戏化运营相关资源。", "玩法 · 发行 · 运营 · 变现"],
    ["设计", "", "品牌视觉、动效、直播礼物与产品体验设计资源。", "视觉 · 动效 · UI/UX · 礼物"],
    ["投放", "", "效果广告、素材创意、代理与海外渠道相关资源。", "买量 · 素材 · 代理 · 归因"],
    ["RTC", "", "音视频、实时互动与语聊直播基础设施相关资源。", "音视频 · SDK · 云服务 · 互动"],
  ].map(([title, number, text, tags], i) => ({ id: `resource-${i + 4}`, type: "合作资源", title, number, text, tags })),
  ...[
    ["广告合作", "面向出海社交、语聊、直播与泛娱乐品牌，提供与行业读者相匹配的广告展示与专题传播。", "品牌露出 · 专题内容 · 资源页推荐"],
    ["品牌宣传", "将产品、团队或新市场动作梳理为可信、易读的行业表达，适合新品发布、招聘和品牌认知建设。", "品牌故事 · 产品观察 · 招聘宣传"],
    ["内容共创", "围绕产品、增长、运营和海外市场，共同完成有行业价值的内容，不做生硬植入。", "访谈 · 案例拆解 · 圆桌与直播"],
    ["研究与交流", "围绕产品图谱与行业观察，也可发起定向研究或小范围讨论。", "定向研究 · 行业交流 · 闭门讨论"],
  ].map(([title, text, tags], i) => ({ id: `resource-${i + 12}`, type: "合作方式", title, text, tags })),
];
export const background = {
  heroImage: asset("/assets/hero-portrait.webp"),
  home: { title: "聚焦中东社交与海外语聊", lead: "把产品、增长与商业化的变化，整理成可用判断。", update: "小红书笔记更新 · 9月10日周四 16:32" },
  historicalMetrics: [["685", "累计访问"], ["47", "今日访问"], ["480", "微信群人数"], ["850", "红书群人数"], ["1230", "小红书粉丝"]],
  strengthsIntro: "我的核心优势，来自一线的长期积累。研究、内容与资源连接并不是孤立的服务，而是在出海社交行业中持续观察、核验与沉淀下来的工作方法。",
  strengths: [
    ["行业研究", "把零散信息梳理为可用的行业判断。", ["产品矩阵与机制拆解", "市场与本地化观察", "标注来源、时间与边界"]],
    ["资源连接", "围绕明确问题，连接合适的人与团队。", ["产品、运营与市场资源", "定向交流与人才推荐", "合作需求的初步匹配"]],
    ["内容表达", "把复杂问题讲成行业愿意看的内容。", ["小红书行业观察", "产品案例与专题拆解", "访谈、共创与品牌表达"]],
    ["长期跟踪", "持续记录变化，而不是一次性罗列信息。", ["产品与公司动态更新", "已确认 / 待核验状态", "发现变化后持续补充"]],
  ],
  atlas: "欢迎提交公司与产品线索，审核后会补充到图谱。原站归属与状态持续核验。",
  talent: "面向出海社交、语聊、直播与泛娱乐团队，按地点与职能筛选岗位和人才。原站开放求职信息为 0 条。",
  resourceNotice: "覆盖产品、运营、市场与基础服务，按具体问题匹配合适的连接。按明确需求做定向连接，不公开个人信息。",
  serviceNotice: "可按目标、周期与预算组合，不承诺脱离内容质量的曝光。",
  contact: "广告宣传、内容共创、资源连接与行业交流。先说清问题，再判断是否值得合作。来信时请附上品牌 / 产品、希望达成的目标、目标市场与预计时间，我会尽快回复适合的合作方式。",
  community: "繁星出海观察交流群：聚焦出海社交、语聊与泛娱乐产品。原站社群二维码尚未配置。合作、访谈、内容共创，或者只是想交换一个判断，都欢迎来找我。",
  contactStatus: "商务联系方式待配置；招聘信息的联系方式：请通过繁星出海观察进一步沟通。",
};

export const archive = { schemaVersion: 1, provenance, companies, products, analyses, notes, jobs, resources, background };
