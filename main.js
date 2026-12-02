// YANYAN / LIVING ARCHIVE — Bilingual toggle (default EN), category filtering & clipboard copy

const TRANSLATIONS = {
  en: {
    nav_work: "Work",
    nav_now: "Now",
    nav_notes: "Notes",
    nav_about: "About",
    nav_contact: "Contact",
    hero_meta_left: "PERSONAL ARCHIVE · BENG DATA SCIENCE · XJTLU TAICANG",
    hero_meta_right: "2026 — ALWAYS IN PROGRESS",
    hero_title: "I build small digital things <em>to understand bigger questions.</em>",
    hero_lead:
      "I am Yanyan Miao, a Data Science undergraduate at Xi'an Jiaotong-Liverpool University (Entrepreneur College, Taicang). I build local-first applications and study networked video streaming, latency trade-offs, and distributed computing on Hadoop and Apache Spark.",
    cta_work: "View Selected Work ↘",
    cta_now: "What I'm Doing Now ↗",
    hero_aside:
      "Not a polished exhibition of finished trophies—more like an active workbench tracking prototypes, benchmarks, and engineering notes.",
    hero_stamp: "STILL FIGURING IT OUT",
    work_kicker: "01 / SELECTED WORK",
    work_title: "Systems, prototypes & tools.",
    filter_all: "All (4)",
    filter_systems: "Systems & ML",
    filter_apps: "Apps & Tools",
    drawer_toggle: "Open project notes",
    p1_status: "VERIFIED BENCHMARKS",
    p1_title: "TCP/UDP Video Streaming & Spark ML",
    p1_summary:
      "End-to-end systems lab comparing custom TCP and MTU-safe UDP JPEG video streaming under emulated packet loss, paired with multi-scale Hadoop MapReduce vs. Apache Spark WordCount benchmarks and a leak-free Spark MLlib classification pipeline.",
    p1_detail_intro: "Measured on Apple Silicon with real packet captures and reproducible pipelines:",
    p1_b1:
      "Video Streaming (Q1): 18-byte MTU-safe UDP fragmentation (<=1,446 B IPv4) cuts jitter 10.5x vs. TCP (0.56 ms vs. 5.91 ms) under 50 ms RTT / 1.5% loss while quantifying fragmentation-amplified frame drops.",
    p1_b2:
      "Hadoop vs. Spark (Q4): On a 50 MB corpus (7.45M words), Spark DataFrame completes in 2.97 s (2.7x faster than Hadoop MR 8.00 s), and cached RDD passes average 0.66 s.",
    p1_b3:
      "Spark MLlib (Q5): Internal 80/20 validation selects Random Forest (depth=3, 20 trees; 100% Val F1), achieving 99.17% blind accuracy (119/120) on held-out test data.",
    p1_link: "Explore GitHub Profile",
    p2_status: "DOCUMENTED",
    p2_title: "OPC Asset Manager",
    p2_summary:
      "A local-first macOS desktop application for organizing fixed assets, consumables, and sensitive credentials using encrypted local storage and system Keychain integration—keeping data entirely under user control.",
    p2_detail:
      "Designed around offline resilience and zero third-party cloud lock-in: supports multi-criteria filtering, depreciation tracking, encrypted backups, and Excel import/export without sending personal records to external servers.",
    p2_link: "View Project Repository",
    p3_status: "LOCAL PROTOTYPE",
    p3_title: "MediaCrawler Workspace",
    p3_summary:
      "A local data-collection workbench turning ad-hoc media scraping scripts into structured tasks, scheduled subscriptions, credential vaults, and browsable local files inside a unified dashboard.",
    p3_detail:
      "Separates task configuration, queue status, media/comment extraction toggles, and cleaned dataset archives so exploratory data pipelines stay observable and repeatable.",
    p3_link: "Read Case Note on Archive",
    p4_status: "BUILDING",
    p4_title: "Mahjong Assistant",
    p4_summary:
      "A mobile utility prototype combining table photo recognition, rapid manual hand editing, missing-suit tracking, shanten calculation, and real-time discard suggestions.",
    p4_detail:
      "Built around a four-step loop—capture table state, verify or adjust tiles in seconds, inspect shanten & wait probabilities, and review river discards—focusing on low-friction mobile interaction.",
    p4_link: "Read Progress Note",
    now_kicker: "02 / NOW",
    now_title: "What's on the desk.",
    now_badge: "CURRENT FOCUS · 2026",
    now_statement: "Turning prototypes into clearer stories.",
    now_sub:
      "Connecting low-level networking & distributed computing measurements with clean, dependable software that people actually enjoy using every day.",
    now_i1_t: "Shipping working sites, systems, and local-first apps",
    now_i1_d:
      "From socket-level TCP/UDP video delivery and Spark ML pipelines to practical desktop and mobile utilities.",
    now_i2_t: "Documenting process, trade-offs, and honest benchmarks",
    now_i2_d:
      "Keeping packet traces, failure modes, and ablation results visible instead of hiding behind polished headlines.",
    now_i3_t: "Building before adopting a grand title",
    now_i3_d:
      "Learning across Data Science, AI, and systems engineering by making concrete things work first.",
    notes_kicker: "03 / NOTES · DRAFTS WELCOME",
    notes_title: "Working notes & fragments.",
    notes_all: "All notes on yanyanm2323.com ↗",
    n1_t: "opc-asset-manager 7.14",
    n1_d: "Notes on building a practical tool without waiting for a dramatic launch day—letting daily friction guide architecture.",
    n2_t: "Local-first is also a product decision",
    n2_d: "Why owning encrypted files locally is not just a backend preference, but a clear promise of trust and speed.",
    n3_t: "Make it useful before giving it a grand name",
    n3_d: "Start from real latency traces, clean interfaces, and working loops; clarity earns its label later.",
    note_read: "Read on Living Archive ↗",
    about_kicker: "04 / ABOUT",
    about_title: "Data Science & Systems Workbench.",
    about_p1:
      "I am <strong>Yanyan Miao</strong>, a <strong>BEng Data Science</strong> undergraduate at the Academy of Artificial Intelligence and Advanced Technology, <strong>Xi'an Jiaotong-Liverpool University (Entrepreneur College, Taicang)</strong>.",
    about_p2:
      "I enjoy turning vague ideas into usable tools—sitting at the intersection of <strong>AI &amp; big data systems</strong>, <strong>video streaming latency analysis</strong>, and thoughtful local-first application engineering. This GitHub Pages site mirrors my Living Archive at <strong>yanyanm2323.com</strong> while highlighting reproducible systems coursework.",
    res_kicker: "SHORT RESUME",
    res_headline: "No grand title yet—just building & measuring.",
    res_f1_l: "Affiliation",
    res_f1_v: "XJTLU Entrepreneur College (Taicang)",
    res_f2_l: "Major",
    res_f2_v: "BEng Data Science",
    res_f3_l: "Focus",
    res_f3_v: "Web · Systems · Streaming · Apps",
    res_f4_l: "Mode & Languages",
    res_f4_v: "Make & think · English / 中文",
    res_cta: "Visit Main Archive ↗",
    foot_kicker: "05 / CONTACT",
    foot_title: "If you'd like to talk.",
    copy_btn: "Copy",
    copied_btn: "Copied",
  },
  zh: {
    nav_work: "作品",
    nav_now: "正在做什么",
    nav_notes: "感悟",
    nav_about: "关于我",
    nav_contact: "联系",
    hero_meta_left: "个人档案 · 数据科学本科 · 西交利物浦大学太仓校区",
    hero_meta_right: "2026 — 持续更新中",
    hero_title: "我做一些小小的数字产品，<em>试着理解一些更大的问题。</em>",
    hero_lead:
      "我是苗严严（Yanyan Miao），西交利物浦大学创业家学院（太仓）数据科学专业本科生。我热衷于打造 Local-first 实用软件，同时探索网络视频流延迟优化、Hadoop 与 Apache Spark 分布式计算及机器学习流水线。",
    cta_work: "查看精选作品 ↘",
    cta_now: "我最近在做什么 ↗",
    hero_aside: "这不是一个完成品展览，更像一份正在编辑的工作台——记录原型、实测基准与真实取舍。",
    hero_stamp: "边做边想 · 持续迭代",
    work_kicker: "01 / 精选作品",
    work_title: "系统实验、原型与实用工具。",
    filter_all: "全部 (4)",
    filter_systems: "系统与机器学习",
    filter_apps: "应用与工具",
    drawer_toggle: "打开项目说明",
    p1_status: "已实测验证",
    p1_title: "TCP/UDP 视频流传输与 Spark ML 系统实验",
    p1_summary:
      "端到端网络与分布式计算实验：在模拟有损链路下对比自定义 TCP 与 MTU 安全分片 UDP 视频流 QoE，并完成多规模 Hadoop MapReduce vs. Apache Spark 词频基准及零数据泄露 Spark MLlib 分类流水线。",
    p1_detail_intro: "基于 Apple Silicon 真实抓包与可复现脚本的实测结果：",
    p1_b1: "视频流传输（Q1）：18 字节报头 MTU 安全 UDP 分片（<=1,446 B IPv4）在 50 ms RTT / 1.5% 丢包下将抖动降至 TCP 的 1/10.5（0.56 ms vs. 5.91 ms），并量化了分片放大丢帧规律。",
    p1_b2: "Hadoop vs. Spark（Q4）：50 MB 语料（745 万词）下 Spark DataFrame 仅需 2.97 s（较 Hadoop MR 8.00 s 提速 2.7 倍），RDD 缓存复用均耗时 0.66 s。",
    p1_b3: "Spark MLlib（Q5）：在训练集内部 80/20 验证划分自动选出深度 3 随机森林（验证 F1 100%），在未触碰测试集上取得 99.17% 盲测准确率（119/120）。",
    p1_link: "查看 GitHub 主页",
    p2_status: "已整理",
    p2_title: "OPC 资产管理",
    p2_summary:
      "面向 macOS 的 Local-first 桌面资产与凭证管理工具，结合本地加密文件与系统钥匙串，让固定资产、低值易耗与隐私记录完全掌握在用户手中。",
    p2_detail:
      "围绕离线可用与零云端锁定设计：支持多维筛选、折旧统计、加密备份与 Excel 导入导出，所有核心数据均保存在本地设备中。",
    p2_link: "查看项目仓库",
    p3_status: "本地原型",
    p3_title: "媒体爬虫工作台",
    p3_summary:
      "将零散的媒体采集脚本整理为任务队列、定时订阅、凭证管理与本地文件浏览的统一数据工作台原型。",
    p3_detail:
      "清晰拆分任务配置、执行队列、评论/媒体抓取开关与清洗结果归档，让探索性数据采集流程直观可见、方便复跑。",
    p3_link: "前往主站阅读说明",
    p4_status: "开发中",
    p4_title: "麻将助手",
    p4_summary:
      "结合牌桌拍照识别、快捷手牌编辑、定缺追踪、向听数计算与实时出牌建议的移动端小工具原型。",
    p4_detail:
      "围绕“拍照识别 → 秒级校正手牌 → 查看向听与听牌建议 → 复盘各家牌河”四步闭环打造轻量化交互体验。",
    p4_link: "查看开发进度说明",
    now_kicker: "02 / 正在做什么",
    now_title: "最近在工作台上忙什么。",
    now_badge: "当前重心 · 2026",
    now_statement: "把原型变成更清楚的故事。",
    now_sub: "把底层网络与分布式系统的真实数据，和干净、顺手、值得信赖的日常软件体验连接在一起。",
    now_i1_t: "持续打磨能跑起来的网站、系统实验与本地优先应用",
    now_i1_d: "涵盖 Socket 级视频流传输、Spark 机器学习管线以及贴近真实场景的桌面与移动工具。",
    now_i2_t: "诚实记录过程、错误与性能取舍",
    now_i2_d: "保留原始抓包、消融对比和边界误差，而不是只展示光鲜的结果数字。",
    now_i3_t: "先把东西做得能用，不急着给自己贴一个很大的标签",
    now_i3_d: "在数据科学、AI 与系统工程之间边做边想，靠具体作品积累判断力。",
    notes_kicker: "03 / 感悟 · 欢迎草稿",
    notes_title: "工作笔记与零散思考。",
    notes_all: "在 yanyanm2323.com 查看全部 ↗",
    n1_t: "opc-asset-manager 7.14",
    n1_d: "不等待所谓“盛大发布日”，让每天真实的痛点推动一个本地工具慢慢成型。",
    n2_t: "Local-first 也是一种产品决定",
    n2_d: "本地加密存储不只是技术选型，更是把速度与数据主权交还给用户的明确承诺。",
    n3_t: "先把东西做得能用，再给它取一个厉害的名字",
    n3_d: "从真实延迟曲线、清晰界面和跑通的闭环出发，名字和定义留给之后。",
    note_read: "前往主站阅读 ↗",
    about_kicker: "04 / 关于我",
    about_title: "数据科学与系统工程工作台。",
    about_p1:
      "我是 <strong>苗严严（Yanyan Miao）</strong>，现就读于 <strong>西交利物浦大学创业家学院（太仓）</strong> 人工智能与先进计算学院 <strong>数据科学（BEng Data Science）</strong> 本科专业。",
    about_p2:
      "我喜欢把模糊的想法做成顺手的工具——工作集中在 <strong>AI 与大数据系统</strong>、<strong>视频流传输延迟分析</strong> 以及克制可靠的 Local-first 应用开发。本 GitHub Pages 主页与个人主站 <strong>yanyanm2323.com</strong> 保持一致视觉风格，并重点呈现可复现的系统工程实践。",
    res_kicker: "简短履历",
    res_headline: "目前没有一个很大的 title——边做边测。",
    res_f1_l: "学校与校区",
    res_f1_v: "西交利物浦大学创业家学院（太仓）",
    res_f2_l: "专业",
    res_f2_v: "数据科学（BEng Data Science）",
    res_f3_l: "关注方向",
    res_f3_v: "网站 · 系统 · 视频流 · 应用",
    res_f4_l: "工作方式与语言",
    res_f4_v: "边做边想 · English / 中文",
    res_cta: "访问主站 Archive ↗",
    foot_kicker: "05 / 联系",
    foot_title: "如果你想和我聊聊。",
    copy_btn: "复制",
    copied_btn: "已复制",
  },
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Default to English on initial open; toggle EN <-> ZH on demand
  let currentLang = "en";
  const langBtn = document.getElementById("lang-toggle");

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.documentElement.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key]) el.innerHTML = dict[key];
    });

    if (langBtn) {
      langBtn.textContent = lang === "en" ? "中" : "EN";
      langBtn.setAttribute("aria-label", lang === "en" ? "Switch to Chinese" : "Switch to English");
    }
  }

  applyLanguage("en");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "zh" : "en");
    });
  }

  // 2. Project category filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const category = btn.getAttribute("data-filter");
      projectItems.forEach((item) => {
        const itemCat = item.getAttribute("data-category");
        item.classList.toggle("hidden", category !== "all" && itemCat !== category);
      });
    });
  });

  // 3. Copy-to-clipboard for email addresses
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = TRANSLATIONS[currentLang].copied_btn;
        setTimeout(() => {
          btn.textContent = TRANSLATIONS[currentLang].copy_btn;
        }, 1400);
      } catch {
        btn.textContent = value;
      }
    });
  });

  // 4. Dynamic copyright year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
