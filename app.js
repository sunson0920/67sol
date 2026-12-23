(() => {
  const CFG = window.SITE_CONFIG || {};
  const chain = (CFG.chains && CFG.chains.ETH) || { buy: "#", chart: "#", explorer: "#" };
  const ca = CFG.ca || "0xcomingsoon";
  const fmtUrl = (tpl) => (tpl || "#").replace("{ca}", encodeURIComponent(ca));
  let lang = "en";

  const buyUrl = fmtUrl(chain.buy);
  ["navBuyBtn", "heroBuyBtn", "mobileBuyBtn", "buySectionBtn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = buyUrl;
  });
  const chartBtn = document.getElementById("heroChartBtn");
  if (chartBtn) chartBtn.href = fmtUrl(chain.chart);
  const scanBtn = document.getElementById("heroScanBtn");
  if (scanBtn) scanBtn.href = fmtUrl(chain.explorer);
  document.querySelectorAll("#caValue, .ca-dup").forEach(el => { el.textContent = ca; });

  // Official channels (verified from DexScreener)
  const commList = [
    { label: "Website", handle: "67coin.com", url: CFG.websiteUrl },
    { label: "X", handle: "@67officialpage", url: CFG.xUrl },
    { label: "Telegram", handle: "TheOfficial67Coin", url: CFG.telegramUrl },
    { label: "YouTube", handle: "@67officialpage", url: CFG.youtubeUrl },
    { label: "TikTok", handle: "@67officialpage", url: CFG.tiktokUrl },
    { label: "Instagram", handle: "@67officialpage", url: CFG.instagramUrl },
    { label: "Discord", handle: "67community", url: CFG.discordUrl },
    { label: "GitHub", handle: "67community", url: CFG.githubUrl },
  ].filter(x => x.url);
  const commWrap = document.getElementById("commLinks");
  if (commWrap) {
    commWrap.innerHTML = commList.map(c =>
      '<a class="comm-link" href="' + c.url + '" target="_blank" rel="noopener noreferrer"><span><b>' + c.label + '</b><small>' + c.handle + '</small></span><i>↗</i></a>'
    ).join("");
  }

  // topbar state
  const topbar = document.getElementById("topbar");
  const onScroll = () => topbar && topbar.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // cursor light beam
  const beam = document.getElementById("beam");
  if (beam && window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener("pointermove", (e) => {
      beam.style.setProperty("--mx", e.clientX + "px");
      beam.style.setProperty("--my", e.clientY + "px");
    }, { passive: true });
  }

  // Canvas: gold embers + burst fireworks
  const canvas = document.getElementById("emberCanvas");
  const ctx = canvas && canvas.getContext("2d");
  let W = 0, H = 0;
  const embers = [], bursts = [];
  function resize() { if (!canvas) return; W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  window.addEventListener("resize", resize);
  resize();
  for (let i = 0; i < 70; i++) {
    embers.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + 0.5,
      vx: (Math.random() - 0.5) * 0.25, vy: -(Math.random() * 0.35 + 0.12), a: Math.random() * 0.55 + 0.15, eth: i % 9 === 0 });
  }
  function spawnBurst(x, y, count) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2, spd = Math.random() * 6 + 1.4;
      bursts.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 1.4, life: 1, decay: Math.random() * 0.02 + 0.012,
        r: Math.random() * 2.4 + 1, eth: i % 7 === 0 });
    }
  }
  function fireworkShow() {
    const pts = [[0.5, 0.45], [0.22, 0.3], [0.78, 0.3], [0.35, 0.6], [0.65, 0.6]];
    pts.forEach((p, i) => setTimeout(() => spawnBurst(W * p[0], H * p[1], 70), i * 160));
  }
  function tick() {
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    for (const e of embers) {
      e.x += e.vx; e.y += e.vy;
      if (e.y < -10) { e.y = H + 10; e.x = Math.random() * W; }
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fillStyle = e.eth ? "rgba(150,171,255," + e.a + ")" : "rgba(255,214,107," + e.a + ")";
      ctx.fill();
    }
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx; b.y += b.vy; b.vy += 0.08; b.vx *= 0.99; b.life -= b.decay;
      if (b.life <= 0) { bursts.splice(i, 1); continue; }
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
      ctx.fillStyle = b.eth ? "rgba(150,171,255," + b.life + ")" : "rgba(255,224,130," + b.life + ")";
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  tick();

  // Copy CA
  function copyCa(btn) {
    if (navigator.clipboard) navigator.clipboard.writeText(ca).catch(() => {});
    const prev = btn.textContent;
    btn.textContent = lang === "zh" ? "已复制!" : "Copied!";
    const r = btn.getBoundingClientRect();
    spawnBurst(r.left + r.width / 2, r.top, 30);
    setTimeout(() => { btn.textContent = prev; }, 1400);
  }
  const copyBtn = document.getElementById("copyCaBtn");
  const mobCopy = document.getElementById("mobileCopyBtn");
  if (copyBtn) copyBtn.addEventListener("click", () => copyCa(copyBtn));
  if (mobCopy) mobCopy.addEventListener("click", () => copyCa(mobCopy));
  document.querySelectorAll(".copy-dup").forEach(b => b.addEventListener("click", () => copyCa(b)));

  // Gallery — original dark-gold artworks only (no logo, no banner)
  const artworks = [
    { src: "assets/gallery/01_midnight_drop.jpg?v=6", en: "01 · Midnight 67 / 2027 Drop", zh: "01 · 午夜 67 / 2027 跨年盛典" },
    { src: "assets/gallery/02_liquid_gold_67.jpg?v=6", en: "02 · Liquid Gold 6 & 7", zh: "02 · 液态流金 6 与 7" },
    { src: "assets/gallery/03_alternating_palms.jpg?v=6", en: "03 · The Alternating Palms", zh: "03 · 经典交替手势" },
    { src: "assets/gallery/04_obsidian_splitflap.jpg?v=6", en: "04 · Obsidian 2026 → 2027 Flip", zh: "04 · 黑曜石翻页 2026 → 2027" },
    { src: "assets/gallery/05_ethereum_prism_vault.jpg?v=6", en: "05 · Ethereum Prism Vault", zh: "05 · 以太坊棱镜金库" },
    { src: "assets/gallery/06_streetball_aura.jpg?v=6", en: "06 · 6'7\" Court Aura", zh: "06 · 6尺7寸球场光环" },
    { src: "assets/gallery/07_champagne_embers.jpg?v=6", en: "07 · Midnight Champagne Toast", zh: "07 · 午夜香槟星火" },
    { src: "assets/gallery/08_gold_soundwaves.jpg?v=6", en: "08 · The Beat Drop Ripples", zh: "08 · 节拍声波涟漪" },
  ];
  const row1 = artworks.slice(0, 4), row2 = artworks.slice(4, 8);
  function buildRow(el, items) {
    if (!el) return;
    // repeat items so each half is wider than ultrawide screens, then double for seamless loop
    let half = [];
    while (half.length < 8) half = half.concat(items);
    const loop = half.concat(half);
    el.innerHTML = loop.map(a =>
      '<div class="gal-item" data-idx="' + artworks.indexOf(a) + '">' +
        '<img src="' + a.src + '" alt="' + a.en.replace(/"/g, "&quot;") + '" loading="lazy" />' +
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
      lbImg.src = a.src; lbImg.alt = a.en;
      lbCap.textContent = lang === "zh" ? a.zh : a.en;
      lb.hidden = false;
    }
  });
  const closeLb = () => { if (lb) lb.hidden = true; };
  const lbClose = document.getElementById("lbClose");
  if (lbClose) lbClose.addEventListener("click", closeLb);
  if (lb) lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });

  // 2026 <-> 2027 flip
  let is2027 = false;
  const flapLast = document.getElementById("flapLast");
  const flapSpan = flapLast && flapLast.querySelector("span");
  const flipCap = document.getElementById("flipCaption");
  const flipBtn = document.getElementById("flipTriggerBtn");
  const splitStage = document.getElementById("splitFlapBtn");
  function toggleYearFlip() {
    is2027 = !is2027;
    if (flapSpan) {
      flapSpan.classList.remove("flipping");
      void flapSpan.offsetWidth;
      flapSpan.classList.add("flipping");
      setTimeout(() => { flapSpan.textContent = is2027 ? "7" : "6"; }, 280);
    }
    updateFlipCopy();
    fireworkShow();
  }
  function updateFlipCopy() {
    if (!flipCap || !flipBtn) return;
    if (lang === "zh") {
      flipCap.textContent = is2027 ? "2027 — 全球同步翻入 7！SIIIIX SEVEEENNN! $67 闪耀以太坊新年。" : "2026 — “67” 席卷全球屏幕、球衣与城市墙面的年份。";
      flipBtn.textContent = is2027 ? "翻回 7 → 6 · 回顾 2026" : "翻转 6 → 7 · 开启 2027";
    } else {
      flipCap.textContent = is2027 ? "2027 — The whole planet flips into 7! SIIIIX SEVEEENNN! $67 ignites Ethereum." : "2026 — The year \"67\" conquered every screen, jersey, and city wall.";
      flipBtn.textContent = is2027 ? "Flip 7 → 6 · Rewind 2026" : "Flip 6 → 7 · Enter 2027";
    }
  }
  if (flipBtn) flipBtn.addEventListener("click", toggleYearFlip);
  if (splitStage) {
    splitStage.addEventListener("click", toggleYearFlip);
    splitStage.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleYearFlip(); } });
  }
  const screamBtn = document.getElementById("screamBtn");
  if (screamBtn) screamBtn.addEventListener("click", (e) => {
    fireworkShow();
    const el = screamBtn;
    el.classList.remove("shout");
    spawnBurst(e.clientX || W / 2, e.clientY || H / 2, 40);
  });

  // Countdown to Jan 1, 2027 00:00 UTC
  const target = Date.UTC(2027, 0, 1, 0, 0, 0);
  const cd = { d: document.getElementById("cdD"), h: document.getElementById("cdH"), m: document.getElementById("cdM"), s: document.getElementById("cdS") };
  function updateCountdown() {
    let diff = Math.max(0, target - Date.now()) / 1000;
    const d = Math.floor(diff / 86400); diff -= d * 86400;
    const h = Math.floor(diff / 3600); diff -= h * 3600;
    const m = Math.floor(diff / 60);
    const s = Math.floor(diff - m * 60);
    const p = (n) => String(n).padStart(2, "0");
    if (cd.d) cd.d.textContent = String(d);
    if (cd.h) cd.h.textContent = p(h);
    if (cd.m) cd.m.textContent = p(m);
    if (cd.s) cd.s.textContent = p(s);
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Hero coin pointer tilt
  const coinTilt = document.getElementById("coinTilt");
  const heroStage = document.getElementById("heroStage");
  if (heroStage && coinTilt) {
    heroStage.addEventListener("mousemove", (e) => {
      const r = heroStage.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      coinTilt.style.transform = "rotateY(" + (nx * 16).toFixed(1) + "deg) rotateX(" + (-ny * 14).toFixed(1) + "deg)";
    });
    heroStage.addEventListener("mouseleave", () => { coinTilt.style.transform = ""; });
  }

  // EN / 中文
  const I18N = {
    zh: {
      nav_story: "叙事", nav_flip: "2026 → 2027", nav_vault: "艺术馆", nav_buy: "购买指南", nav_channels: "官方频道", nav_cta: "购买 $67",
      hero_kicker: "一个梗，一个词，一枚币。",
      hero_title_1: "官方", hero_title_2: "币.",
      hero_manifesto: "从校园少年到电竞战队再到职业运动员，遍布球衣、直播、贴纸与城市墙面。此刻 <strong>6 = 2026</strong> 翻入 <strong>7 = 2027</strong>，登陆以太坊。",
      copy_btn: "复制", hero_buy: "购买 $67 · Uniswap",
      stat_price: "价格", stat_mcap: "市值", stat_vol: "24小时成交额", stat_liq: "流动性",
      nar_eye: "01 — 04 · 67 的故事", nar_title: "为何 67<br />席卷了全世界。",
      nar_sub: "始于魔性热梗，演变为全球通用的真实暗号——从校园少年到电竞战队，甚至职业运动员。",
      ch1_tag: "2024年12月 · 节拍落下", ch1_t: "节拍落下",
      ch1_p: "费城说唱歌手 Skrilla 发布《Doot Doot (6 7)》（2024年12月首曝，2025年2月7日正式发行）。他刻意不赋予“6-7”固定含义，让它成为全网共创的开放符号。",
      ch2_tag: "6尺7寸 · 球场文化", ch2_t: "球场",
      ch2_p: "与6尺7寸 NBA 球星 LaMelo Ball 高光剪辑结合（超1020万播放），并由 Overtime Elite 球员 Taylen Kinney（“Mr. 6-7”）推向球场、电竞与直播间。",
      ch3_tag: "2025 · 年度热词", ch3_t: "年度热词",
      ch3_p: "2025年3月 Maverick Trevillian（“67 Kid”）让交替手势爆红全网；Dictionary.com 将“6-7”评为 2025 年度词汇，官方 $67 链上社区由此诞生。",
      ch4_tag: "2026 → 2027 · 宇宙翻转", ch4_t: "宇宙翻转",
      ch4_p: "6 是 2026 年，7 是 2027 新年。2026年12月31日午夜，全世界将同步从 6 翻入 7——$67 正式登陆以太坊迎接新年。",
      flip_eye: "6 = 2026 · 7 = 2027", flip_title: "午夜<br />年份翻转。",
      flip_sub: "点击黑曜石机械翻页钟，将 2026 翻入 2027 并点燃漫天流金烟花。",
      cd_d: "天", cd_h: "时", cd_m: "分", cd_s: "秒", cd_label: "距离 2027 · UTC",
      vault_eye: "67 艺术金库", vault_title: "黑曜石与<br />流金典藏。",
      vault_sub: "八幅专为 67 文化、以太坊与 2026→2027 跨年打造的原创暗黑流金作品，点击放大欣赏。",
      buy_eye: "以太坊主网", buy_title: "如何在以太坊<br />加入 $67。",
      st1_t: "准备以太坊钱包", st1_p: "安装 MetaMask 或 Rabby 钱包，并在以太坊主网存入 ETH。",
      st2_t: "核对官方合约地址", st2_p: "上线后从本页面复制验证后的以太坊 CA（当前为 0xcomingsoon）。",
      st3_t: "在 Uniswap 兑换", st3_p: "连接以太坊主网 Uniswap，粘贴合约地址即可用 ETH 兑换 $67。",
      st4_p: "然后与全球社区一起呐喊 SIIIIX SEVEEENNN!",
      comm_label: "官方 67 社区频道", comm_title: "加入这场<br />文化浪潮。",
      disclaimer: "$67（The Official 67 Coin）为社区文化迷因代币，无内在价值或财务回报预期，不构成投资建议。交易前请务必核对合约地址。",
      mob_buy: "购买 $67", mob_copy: "复制 CA"
    }
  };
  const EN_DEFAULTS = {};
  document.querySelectorAll("[data-i18n]").forEach(el => { EN_DEFAULTS[el.dataset.i18n] = el.innerHTML; });
  const langBtn = document.getElementById("langToggle");
  function applyLang(next) {
    lang = next;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      el.innerHTML = lang === "zh" ? (I18N.zh[k] || EN_DEFAULTS[k]) : EN_DEFAULTS[k];
    });
    document.documentElement.lang = lang === "zh" ? "zh" : "en";
    if (langBtn) langBtn.textContent = lang === "zh" ? "EN" : "中文";
    updateFlipCopy();
    buildRow(document.getElementById("marqueeRow1"), row1);
    buildRow(document.getElementById("marqueeRow2"), row2);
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
})();
