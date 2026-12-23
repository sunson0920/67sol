(() => {
  const CFG = window.SITE_CONFIG || {};
  const chain = (CFG.chains && CFG.chains.ETH) || { buy: "#", chart: "#", explorer: "#" };
  const ca = CFG.ca || "0xcomingsoon";
  const fmtUrl = (tpl) => (tpl || "#").replace("{ca}", encodeURIComponent(ca));

  // Wire Ethereum links
  const buyUrl = fmtUrl(chain.buy);
  ["navBuyBtn", "heroBuyBtn", "mobileBuyBtn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = buyUrl;
  });
  const chartBtn = document.getElementById("heroChartBtn");
  if (chartBtn) chartBtn.href = fmtUrl(chain.chart);
  const scanBtn = document.getElementById("heroScanBtn");
  if (scanBtn) scanBtn.href = fmtUrl(chain.explorer);
  const caEl = document.getElementById("caValue");
  if (caEl) caEl.textContent = ca;

  // Community links (all verified from DexScreener)
  const commList = [
    { label: "Website", url: CFG.websiteUrl },
    { label: "X", url: CFG.xUrl },
    { label: "YouTube", url: CFG.youtubeUrl },
    { label: "TikTok", url: CFG.tiktokUrl },
    { label: "Instagram", url: CFG.instagramUrl },
    { label: "Discord", url: CFG.discordUrl },
    { label: "GitHub", url: CFG.githubUrl },
    { label: "Telegram", url: CFG.telegramUrl },
  ].filter(x => x.url);
  const commWrap = document.getElementById("commLinks");
  if (commWrap) {
    commWrap.innerHTML = commList.map(c =>
      '<a class="comm-link" href="' + c.url + '" target="_blank" rel="noopener noreferrer">' + c.label + ' ↗</a>'
    ).join("");
  }

  // Copy CA
  function copyCa(btn) {
    if (navigator.clipboard) navigator.clipboard.writeText(ca).catch(() => {});
    const prev = btn.textContent;
    btn.textContent = lang === "zh" ? "已复制!" : "Copied!";
    spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.45, 28);
    setTimeout(() => { btn.textContent = prev; }, 1400);
  }
  const copyBtn = document.getElementById("copyCaBtn");
  const mobCopy = document.getElementById("mobileCopyBtn");
  if (copyBtn) copyBtn.addEventListener("click", () => copyCa(copyBtn));
  if (mobCopy) mobCopy.addEventListener("click", () => copyCa(mobCopy));

  // Gallery — STRICTLY 8 original dark-gold artworks (ZERO logo, ZERO banner)
  const artworks = [
    { src: "assets/gallery/01_midnight_drop.jpg?v=5", en: "01 · Midnight 67 / 2027 Drop", zh: "01 · 午夜 67 / 2027 跨年盛典" },
    { src: "assets/gallery/02_liquid_gold_67.jpg?v=5", en: "02 · Liquid Gold 6 & 7", zh: "02 · 液态流金 6 与 7" },
    { src: "assets/gallery/03_alternating_palms.jpg?v=5", en: "03 · The Alternating Palms", zh: "03 · 经典交替手势" },
    { src: "assets/gallery/04_obsidian_splitflap.jpg?v=5", en: "04 · Obsidian 2026 → 2027 Flip", zh: "04 · 黑曜石翻页 2026 → 2027" },
    { src: "assets/gallery/05_ethereum_prism_vault.jpg?v=5", en: "05 · Ethereum Prism Vault", zh: "05 · 以太坊棱镜金库" },
    { src: "assets/gallery/06_streetball_aura.jpg?v=5", en: "06 · 6'7\" Court Aura", zh: "06 · 6尺7寸球场光环" },
    { src: "assets/gallery/07_champagne_embers.jpg?v=5", en: "07 · Midnight Champagne Toast", zh: "07 · 午夜香槟星火" },
    { src: "assets/gallery/08_gold_soundwaves.jpg?v=5", en: "08 · The Beat Drop Ripples", zh: "08 · 节拍声波涟漪" },
  ];

  function buildRow(el, items) {
    if (!el) return;
    const doubled = [...items, ...items];
    el.innerHTML = doubled.map((a, i) =>
      '<div class="gal-item" data-idx="' + artworks.indexOf(a) + '">' +
        '<img src="' + a.src + '" alt="' + a.en + '" loading="lazy" />' +
        '<div class="gal-cap">' + (lang === "zh" ? a.zh : a.en) + '</div>' +
      '</div>'
    ).join("");
  }

  // Lightbox
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  document.addEventListener("click", (e) => {
    const item = e.target.closest && e.target.closest(".gal-item");
    if (item && lb && lbImg && lbCap) {
      const a = artworks[Number(item.dataset.idx) || 0];
      lbImg.src = a.src;
      lbImg.alt = a.en;
      lbCap.textContent = lang === "zh" ? a.zh : a.en;
      lb.hidden = false;
    }
  });
  const closeLb = () => { if (lb) lb.hidden = true; };
  const lbClose = document.getElementById("lbClose");
  if (lbClose) lbClose.addEventListener("click", closeLb);
  if (lb) lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });

  // Interactive 2026 <-> 2027 Year Flip + Firework Burst
  let is2027 = false;
  const flapLast = document.getElementById("flapLast");
  const flipCap = document.getElementById("flipCaption");
  const flipBtn = document.getElementById("flipTriggerBtn");
  const splitStage = document.getElementById("splitFlapBtn");

  function toggleYearFlip() {
    is2027 = !is2027;
    if (flapLast) {
      flapLast.classList.remove("flipping");
      void flapLast.offsetWidth;
      flapLast.classList.add("flipping");
      flapLast.textContent = is2027 ? "7" : "6";
    }
    updateFlipCopy();
    spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.5, 65);
    setTimeout(() => spawnBurst(window.innerWidth * 0.3, window.innerHeight * 0.35, 36), 140);
    setTimeout(() => spawnBurst(window.innerWidth * 0.7, window.innerHeight * 0.35, 36), 240);
  }
  function updateFlipCopy() {
    if (!flipCap || !flipBtn) return;
    if (lang === "zh") {
      flipCap.textContent = is2027
        ? "2027 — 全球同步翻入 7！SIIIIX SEVEEENNN! $67 闪耀以太坊新年。"
        : "2026 — “67” 席卷全球屏幕、球衣与城市墙面的年份。";
      flipBtn.textContent = is2027 ? "翻回 7 → 6 · 回顾 2026" : "翻转 6 → 7 · 开启 2027";
    } else {
      flipCap.textContent = is2027
        ? "2027 — The whole planet flips into 7! SIIIIX SEVEEENNN! $67 ignites Ethereum."
        : "2026 — The year \"67\" conquered every screen, jersey, and city wall.";
      flipBtn.textContent = is2027 ? "Flip 7 → 6 · Rewind 2026" : "Flip 6 → 7 · Enter 2027";
    }
  }
  if (flipBtn) flipBtn.addEventListener("click", toggleYearFlip);
  if (splitStage) splitStage.addEventListener("click", toggleYearFlip);

  // Cast cards burst + highlight
  document.querySelectorAll(".cast-card").forEach(card => {
    card.addEventListener("click", (e) => {
      document.querySelectorAll(".cast-card").forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      spawnBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 42);
    });
  });

  // Hero 3D mouse parallax + Scream badge burst
  const coinHolo = document.getElementById("coinHolo");
  const heroStage = document.getElementById("heroStage");
  if (heroStage && coinHolo) {
    heroStage.addEventListener("mousemove", (e) => {
      const r = heroStage.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      coinHolo.style.transform = "rotateY(" + (nx * 14).toFixed(1) + "deg) rotateX(" + (-ny * 12).toFixed(1) + "deg)";
    });
    heroStage.addEventListener("mouseleave", () => { coinHolo.style.transform = "rotateY(0deg) rotateX(0deg)"; });
  }
  const screamBtn = document.getElementById("screamBtn");
  if (screamBtn) {
    screamBtn.addEventListener("click", (e) => {
      spawnBurst(e.clientX || window.innerWidth * 0.7, e.clientY || window.innerHeight * 0.55, 55);
    });
  }

  // EN / 中文 i18n
  const I18N = {
    zh: {
      nav_story: "叙事", nav_cast: "角色", nav_flip: "2026 → 2027", nav_vault: "艺术馆", nav_buy: "购买指南", nav_cta: "购买 $67",
      hero_title_1: "官方", hero_title_2: "币.",
      hero_manifesto: "<strong>一个梗，一个词，一枚币。</strong> 席卷全球的去中心化文化浪潮——从校园少年到电竞战队再到职业运动员，遍布球衣、直播、贴纸与城市墙面。此刻 <strong>6 = 2026</strong> 翻入 <strong>7 = 2027</strong>，登陆以太坊。",
      copy_btn: "复制", hero_buy: "购买 $67 · Uniswap",
      stat_price: "价格", stat_mcap: "市值", stat_vol: "24小时成交额", stat_liq: "流动性",
      nar_eye: "第一幕 · 文化信号解剖", nar_title: "为何 67 席卷了全世界。",
      nar_sub: "始于魔性热梗，演变为全球通用的真实暗号——无论爱它还是恨它，很快你也会喊出 “SIIIIX SEVEEENNN!”",
      ch1_tag: "2024年12月 · 声音起源", ch1_t: "节拍落下",
      ch1_p: "费城说唱歌手 Skrilla 发布《Doot Doot (6 7)》（2024年12月首曝，2025年2月7日正式发行）。他刻意不赋予“6-7”固定含义，让它成为全网共创的开放符号。",
      ch2_tag: "6尺7寸 · 球场文化", ch2_t: "球衣与高光剪辑",
      ch2_p: "与6尺7寸 NBA 球星 LaMelo Ball 高光剪辑结合（超1020万播放），并由 Overtime Elite 球员 Taylen Kinney（“Mr. 6-7”）推向球场、电竞与直播间。",
      ch3_tag: "2025 · 全球暗号", ch3_t: "年度热词",
      ch3_p: "2025年3月 Maverick Trevillian（“67 Kid”）让交替手势爆红全网；Dictionary.com 将“6-7”评为 2025 年度词汇，官方 $67 链上社区由此诞生。",
      ch4_tag: "2026 → 2027 · 宇宙历法", ch4_t: "午夜年份翻转",
      ch4_p: "6 是 2026 年，7 是 2027 新年。2026年12月31日午夜，全世界将同步从 6 翻入 7——$67 正式登陆以太坊迎接新年。",
      cast_eye: "第二幕 · 3D 动态角色阵容", cast_title: "67 宇宙角色。",
      cast_sub: "点击任意角色触发流金星火爆发，点亮他们在 67 文化中的标志性身份。",
      c1_role: "经典手势 · 全球暗号", c1_name: "街头潮玩 67",
      c1_desc: "双手交替起伏，无需翻译。活跃在 TikTok 爆款视频、贴纸与城市墙面。",
      c2_role: "6尺7寸 · 职业球星与球衣", c2_name: "球场传奇",
      c2_desc: "源自 6尺7寸 篮球高光，一路蔓延至真实球衣、电竞舞台与职业赛场庆祝。",
      c3_role: "以太坊 · 午夜节拍", c3_name: "午夜 DJ",
      c3_desc: "将一切起点的节拍落点，混音推进 2026 → 2027 以太坊新年倒计时。",
      flip_eye: "第三幕 · 6 = 2026 · 7 = 2027", flip_title: "午夜年份翻转碑。",
      flip_sub: "点击黑曜石机械翻页钟，将 2026 翻入 2027 并点燃漫天流金烟花。",
      vault_eye: "第四幕 · 67 艺术金库", vault_title: "黑曜石与流金典藏。",
      vault_sub: "八幅专为 67 文化、以太坊与 2026→2027 跨年打造的原创暗黑流金作品，点击放大欣赏。",
      buy_eye: "第五幕 · 以太坊主网", buy_title: "如何在以太坊加入 $67。",
      st1_t: "准备以太坊钱包", st1_p: "安装 MetaMask 或 Rabby 钱包，并在以太坊主网存入 ETH。",
      st2_t: "核对官方合约地址", st2_p: "上线后从本页面复制验证后的以太坊 CA（当前为 0xcomingsoon）。",
      st3_t: "在 Uniswap 兑换", st3_p: "连接以太坊主网 Uniswap，粘贴合约地址即可用 ETH 兑换 $67。",
      st4_t: "一起呐喊 SIIIIX SEVEEENNN!", st4_p: "加入 X、Discord、YouTube、TikTok、Instagram 与 GitHub 全球社区。",
      comm_label: "官方 67 社区频道",
      disclaimer: "$67（The Official 67 Coin）为社区文化迷因代币，无内在价值或财务回报预期，不构成投资建议。交易前请务必核对合约地址。",
      mob_buy: "购买 $67", mob_copy: "复制 CA"
    }
  };
  const EN_DEFAULTS = {};
  document.querySelectorAll("[data-i18n]").forEach(el => { EN_DEFAULTS[el.dataset.i18n] = el.innerHTML; });

  let lang = "en";
  const langBtn = document.getElementById("langToggle");
  function applyLang(next) {
    lang = next;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      el.innerHTML = lang === "zh" ? (I18N.zh[k] || EN_DEFAULTS[k]) : EN_DEFAULTS[k];
    });
    if (langBtn) langBtn.textContent = lang === "zh" ? "EN" : "中文";
    updateFlipCopy();
    buildRow(document.getElementById("marqueeRow1"), artworks.slice(0, 4));
    buildRow(document.getElementById("marqueeRow2"), artworks.slice(4, 8));
  }
  if (langBtn) langBtn.addEventListener("click", () => applyLang(lang === "en" ? "zh" : "en"));
  applyLang("en");

  // Live DexScreener stats (stays "--" while CA is 0xcomingsoon)
  if (ca && ca !== "0xcomingsoon" && ca.startsWith("0x")) {
    fetch("https://api.dexscreener.com/latest/dex/tokens/" + encodeURIComponent(ca))
      .then(r => r.json())
      .then(d => {
        const p = d && d.pairs && d.pairs[0];
        if (!p) return;
        const fmt = (n) => n ? "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 }) : "--";
        document.getElementById("statPrice").textContent = p.priceUsd ? "$" + p.priceUsd : "--";
        document.getElementById("statMcap").textContent = fmt(p.marketCap || p.fdv);
        document.getElementById("statVol").textContent = fmt(p.volume && p.volume.h24);
        document.getElementById("statLiq").textContent = fmt(p.liquidity && p.liquidity.usd);
      }).catch(() => {});
  }

  // Obsidian Gold Ember + Click Firework Canvas (100% 67-native gold sparks, zero unrelated shapes)
  const canvas = document.getElementById("emberCanvas");
  const ctx = canvas && canvas.getContext("2d");
  let W = 0, H = 0;
  const embers = [];
  const bursts = [];
  function resize() {
    if (!canvas) return;
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  for (let i = 0; i < 55; i++) {
    embers.push({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.8 + 0.5,
      vx: (Math.random() - 0.5) * 0.25, vy: -(Math.random() * 0.35 + 0.12),
      a: Math.random() * 0.55 + 0.15,
      eth: i % 9 === 0
    });
  }

  function spawnBurst(x, y, count) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = Math.random() * 5.2 + 1.4;
      bursts.push({
        x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 1.2,
        life: 1, decay: Math.random() * 0.02 + 0.015,
        r: Math.random() * 2.2 + 1, eth: i % 7 === 0
      });
    }
  }

  function tick() {
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    for (const e of embers) {
      e.x += e.vx; e.y += e.vy;
      if (e.y < -10) { e.y = H + 10; e.x = Math.random() * W; }
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fillStyle = e.eth ? "rgba(150,171,255," + e.a + ")" : "rgba(255,214,107," + e.a + ")";
      ctx.fill();
    }
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx; b.y += b.vy; b.vy += 0.08; b.life -= b.decay;
      if (b.life <= 0) { bursts.splice(i, 1); continue; }
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
      ctx.fillStyle = b.eth ? "rgba(150,171,255," + b.life + ")" : "rgba(255,224,130," + b.life + ")";
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  tick();
})();
