(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || {};
  var CA = CFG.ca || "0xcomingsoon";
  var PLACEHOLDER = !CA || /^0xcomingsoon$/i.test(CA);
  var CHAINS = CFG.chains || {};
  var CHAIN_IDS = { ETH: "ethereum", BSC: "bsc", SOL: "solana", BASE: "base" };

  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  var savedChain = null;
  try { savedChain = localStorage.getItem("67_chain_v3"); } catch (e) {}
  var chain = (savedChain && CHAINS[savedChain]) ? savedChain : (CFG.defaultChain || "ETH");

  var savedLang = "en";
  try { savedLang = localStorage.getItem("67_lang_v3") || "en"; } catch (e) {}
  var lang = savedLang === "zh" ? "zh" : "en";
  var activeYear = "2027";

  var I18N = {
    en: {
      nav_flip: "2026 → 2027", nav_story: "Story", nav_meme: "The Meme", nav_gallery: "Gallery", nav_buy: "How to Buy",
      eyebrow: "6 = 2026 · 7 = 2027 · Est. 2025",
      hero_small: "The Official", hero_coin: "Coin",
      hero_sub: "6 is 2026. 7 is New Year 2027. A global meme, gesture, and signal bridging the old year into the next — now on-chain.",
      hero_badge: "3D COIN · 2026 → 2027",
      buy: "Buy $67", follow: "Follow on X", copy: "Copy", copy_ca: "Copy CA", view_chart: "View Chart",
      s_price: "Price", s_mc: "Market Cap", s_vol: "24h Volume", s_liq: "Liquidity", s_chart: "Chart",
      yf_h: "6 → 7: The Year Flip.",
      yf_lead: "6 is the 6 of 2026. 7 is the 7 of New Year 2027. Every midnight countdown from '26 into '27 is literally 6 becoming 7.",
      yf_26_tag: "6 = YEAR 2026",
      yf_26_title: "The year 67 conquered the world",
      yf_26_body: "Throughout 2026, the playful 6-7 hand gesture swept classrooms, stadiums, livestreams, and global timelines — turning two digits into a shared cultural signal.",
      yf_27_tag: "7 = NEW YEAR 2027",
      yf_27_title: "Crossing into 2027 on-chain",
      yf_27_body: "When the clock strikes midnight, 2026 becomes 2027 — 6 becomes 7. The gesture that defined 2026 steps into the New Year as a luminous Ethereum community coin.",
      yf_btn: "Flip 2026 ↔ 2027",
      yf_hint: "Click the clock or tabs to switch chapter",
      yf_vcap: "New Year's Eve 2026 → 2027 · Global 67 Fireworks Celebration",
      st_h: "The meme came first.",
      st_q: "The movement came first. Now 6 (2026) turns into 7 (2027), and the signal lives on-chain.",
      st0_h: "6 = 2026 · 7 = 2027",
      st0_p: "Two digits carry double meaning: the iconic 6-7 hand sign and the exact turn of the calendar from 2026 into New Year 2027. One ticker captures the entire midnight crossover.",
      st1_h: "A gesture everyone knows",
      st1_p: "The Official 67 Coin ($67) is the tokenized form of the global 67 phenomenon: a meme, a gesture, and a signal. The 6 7 hand gesture and emote shows up everywhere, from schools and gaming communities to professional sports and mainstream social media.",
      st2_h: "Word of the Year",
      st2_p: '"67" was named Word of the Year for 2025 by Dictionary.com and meme of the year by KnowYourMeme. It has been mentioned by world leaders and by top creators like MrBeast and iShowSpeed.',
      st3_h: "The original launch",
      st3_p: "$67 originally launched on pump.fun on Solana on September 8, 2025. Mint and freeze authority were revoked, the creator holds 0%, and the community grew to tens of thousands of holders before expanding its multi-chain Ethereum chapter.",
      src_wp: "Source: Official whitepaper ↗", src_oc: "Source: 67coin.com ↗",
      mm_h: "Why the internet can't stop saying it",
      mm1_h: "The 6 7 hand sign", mm1_p: "Two palms up, weighing back and forth. One motion, understood in every language — and now the signature countdown wave into 2027.",
      mm2_h: "Word of the Year", mm2_p: "Dictionary.com's Word of the Year & KnowYourMeme's Meme of the Year.",
      mm3_p: "The rallying cry engraved on the gold rim of the coin itself.",
      mm4_h: "Two years, one ticker", mm4_p: "6 closes 2026. 7 opens 2027. Built for the New Year crossover.",
      mint_k: "SCROLL-REACTIVE COIN MINT", mint_sub: "Tiles lock cleanly into the golden 67 medallion as you scroll past.",
      gal_h: "The 67 × 2027 Archive",
      gal_sub: "Original Ethereum Crystal Dawn & New Year 2027 artworks. Hover to pause, click any piece to inspect full screen.",
      buy_h: "How to buy $67",
      b1_h: "Get a wallet", b1_p: "Install a wallet for your chosen chain (MetaMask, Rabby, or Phantom) and fund it.",
      b2_h: "Copy the CA", b2_p: "Always copy the contract address directly from this site. Never trust look-alikes.",
      b3_h: "Swap", b3_p1: "Open the swap on ", b3_p2: ", paste the CA, and swap for $67.",
      b4_h: "Welcome 2027", b4_p: "Join the community, throw the 6-7 gesture, and cross from 2026 into 2027 together.",
      orig_site: "Original site",
      disc: "$67 is a meme coin with no intrinsic value or expectation of financial return. Nothing here is financial advice. Crypto is volatile; do your own research.",
      copied: "CA copied!", copied_soon: "CA coming soon · copied!"
    },
    zh: {
      nav_flip: "2026 → 2027", nav_story: "故事", nav_meme: "梗文化", nav_gallery: "图库", nav_buy: "如何购买",
      eyebrow: "6 = 2026 · 7 = 2027 · 始于 2025",
      hero_small: "官方", hero_coin: "币",
      hero_sub: "6 代表 2026，7 代表新年 2027。一个跨越国家、语言与年代的全球手势与暗号，如今在链上迎接新年。",
      hero_badge: "3D 金币 · 2026 → 2027",
      buy: "购买 $67", follow: "关注 X", copy: "复制", copy_ca: "复制合约", view_chart: "查看行情",
      s_price: "价格", s_mc: "市值", s_vol: "24小时成交", s_liq: "流动性", s_chart: "行情图",
      yf_h: "6 → 7：跨年翻转。",
      yf_lead: "6 是 2026 的 6，7 是新年 2027 的 7。每一次从 26 迈向 27 的午夜倒计时，都是 6 翻转为 7。",
      yf_26_tag: "6 = 2026 年",
      yf_26_title: "67 席卷全球的一年",
      yf_26_body: "整个 2026 年，标志性的 6-7 双手掂量手势风靡校园、赛场、直播与社交媒体，让两个数字成为全球共同的暗号。",
      yf_27_tag: "7 = 2027 新年",
      yf_27_title: "在以太坊链上迈入 2027",
      yf_27_body: "当午夜钟声敲响，2026 翻转为 2027——6 成为 7。定义 2026 的文化热梗，以闪耀的以太坊社区代币姿态开启 2027 新篇章。",
      yf_btn: "切换 2026 ↔ 2027",
      yf_hint: "点击翻页时钟或上方标签切换篇章",
      yf_vcap: "2026 → 2027 跨年之夜 · 全球 67 金色烟花盛典",
      st_h: "梗文化先于一切。",
      st_q: "文化浪潮先于代币。如今 6（2026）翻转为 7（2027），全球暗号正式上链。",
      st0_h: "6 = 2026 · 7 = 2027",
      st0_p: "两个数字承载双重含义：风靡全网的 6-7 手势，以及日历从 2026 迈向 2027 新年的历史时刻。一个代号定格整个跨年瞬间。",
      st1_h: "人人都懂的手势",
      st1_p: "官方 67 币（$67）是全球 67 现象的链上化身：一个热梗、一个手势、一个暗号。双手交替掂量的 6-7 动作活跃于校园、游戏社区、职业赛场与主流社交平台。",
      st2_h: "年度热词",
      st2_p: "“67”被 Dictionary.com 评为 2025 年度热词，并被 KnowYourMeme 评为年度热梗，曾被多国政要及 MrBeast、iShowSpeed 等顶级创作者提及。",
      st3_h: "最初的启航",
      st3_p: "$67 最早于 2025 年 9 月 8 日在 Solana 的 pump.fun 公平发射，铸造与冻结权限均已放弃，创建者持有 0%，社区持币人数达数万，如今开启以太坊多链新章。",
      src_wp: "来源：官方白皮书 ↗", src_oc: "来源：67coin.com ↗",
      mm_h: "为什么全网都在说 67",
      mm1_h: "6 7 标志手势", mm1_p: "双手掌心向上交替掂量，无需翻译即可读懂——也是迈向 2027 的跨年招牌手势。",
      mm2_h: "年度热词", mm2_p: "Dictionary.com 年度热词 & KnowYourMeme 年度热梗。",
      mm3_p: "铭刻在 67 金币边缘的社区口号。",
      mm4_h: "两年一线，同一代号", mm4_p: "6 为 2026 收官，7 为 2027 启幕，专为跨年而生。",
      mint_k: "滚动铸币拼图", mint_sub: "向下滚动，碎片将精准拼合为完整的 67 金币徽章。",
      gal_h: "67 × 2027 艺术典藏",
      gal_sub: "以太坊晨曦水晶 × 2027 新年原创系列。悬停可暂停，点击任意作品全屏欣赏。",
      buy_h: "如何购买 $67",
      b1_h: "准备钱包", b1_p: "安装对应链的钱包（如 MetaMask、Rabby 或 Phantom）并充值。",
      b2_h: "复制合约地址", b2_p: "请务必仅从本官网复制合约地址，切勿轻信仿盘。",
      b3_h: "兑换代币", b3_p1: "打开 ", b3_p2: " 兑换页面，粘贴合约地址并兑换 $67。",
      b4_h: "共迎 2027", b4_p: "加入社区，摆出 6-7 手势，一起从 2026 迈向 2027。",
      orig_site: "原始官网",
      disc: "$67 为迷因币，不具内在价值，亦不构成任何财务回报预期。本页内容不构成投资建议，加密资产波动剧烈，请自行研究。",
      copied: "已复制合约地址！", copied_soon: "合约即将上线 · 已复制！"
    }
  };

  var GALLERY = [
    { src: "assets/gallery/01_newyear_coin.jpg?v=3", cls: "g-sq", en: "The Official 67 Gold Medallion · Ethereum Crystal Dawn", zh: "官方 67 金币徽章 · 以太坊晨曦水晶" },
    { src: "assets/gallery/02_times_square_67.jpg?v=3", cls: "g-wide", en: "New Year's Eve 2026 → 2027 · Global 67 Fireworks", zh: "2026 → 2027 跨年之夜 · 全球 67 金色烟花" },
    { src: "assets/gallery/03_split_flap_2627.jpg?v=3", cls: "g-wide", en: "6 → 7 Mechanical Split-Flap Year Flip", zh: "6 → 7 机械翻页跨年时钟" },
    { src: "assets/gallery/04_hand_gesture_gold.jpg?v=3", cls: "g-wide", en: "The Iconic 6-7 Gesture · Champagne Gold Confetti", zh: "标志性 6-7 手势 · 香槟金彩纸" },
    { src: "assets/banner.png?v=3", cls: "g-ban", en: "The Official 67 Coin · Global Collage Banner", zh: "官方 67 币 · 全球社区拼贴横幅" },
    { src: "assets/gallery/05_ethereum_crystal.jpg?v=3", cls: "g-wide", en: "Ethereum Crystal Prisms × $67 Gold Medallion", zh: "以太坊水晶棱镜 × $67 金币" },
    { src: "assets/gallery/06_champagne_toast.jpg?v=3", cls: "g-wide", en: "2027 Dawn Champagne Toast", zh: "2027 晨曦香槟举杯" },
    { src: "assets/gallery/07_gold_collector_card.jpg?v=3", cls: "g-wide", en: "67 Collector Pass · 2026 · 2027", zh: "67 典藏金卡 · 2026 · 2027" },
    { src: "assets/gallery/08_firework_skyline.jpg?v=3", cls: "g-wide", en: "Sapphire Sky & Gold Fireworks Over 2027 Skyline", zh: "蓝宝石夜空与 2027 城市金色烟花" },
    { src: "assets/coin.png?v=3", cls: "g-sq", en: "The Official 67 Coin Emblem", zh: "官方 67 币徽标" }
  ];

  function fill(tpl) { return (tpl || "#").replace("{ca}", encodeURIComponent(CA)); }

  function toast(msg) {
    var t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._tm); t._tm = setTimeout(function () { t.classList.remove("show"); }, 1800);
  }

  function applyLang() {
    var dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    var lb = $("#langToggle"); if (lb) lb.textContent = lang === "zh" ? "EN" : "中文";
    updateYearLore();
    $$(".g-cap").forEach(function (c) {
      var idx = Number(c.getAttribute("data-idx"));
      if (GALLERY[idx]) c.textContent = lang === "zh" ? GALLERY[idx].zh : GALLERY[idx].en;
    });
  }

  function applyChain() {
    var c = CHAINS[chain] || {};
    $$(".buy-link").forEach(function (a) { a.href = PLACEHOLDER ? (CFG.xUrl || "#") : fill(c.buy); });
    $$(".chart-link").forEach(function (a) { a.href = PLACEHOLDER ? (CFG.xUrl || "#") : fill(c.chart); });
    $$(".x-link").forEach(function (a) { a.href = CFG.xUrl || "#"; if (!CFG.xUrl) a.style.display = "none"; });
    $$(".tg-link").forEach(function (a) { a.href = CFG.telegramUrl || "#"; if (!CFG.telegramUrl) a.style.display = "none"; });
    $$("[data-dex]").forEach(function (el) { el.textContent = c.dex ? " · " + c.dex : ""; });
    $$("[data-dexname]").forEach(function (el) { el.textContent = c.dex || ""; });
    var bt = $("#chainBadgeText"); if (bt) bt.textContent = (c.name || chain) + " · " + (c.label || chain);
    var bd = $("#chainBadge"); if (bd) bd.dataset.chain = chain;
    document.body.dataset.chain = chain;
    $$("#chainSwitch button").forEach(function (b) { b.classList.toggle("active", b.dataset.chain === chain); });
    var cv = $("#caValue"); if (cv) cv.textContent = CA;
  }

  function buildChainSwitch() {
    var sw = $("#chainSwitch"); if (!sw) return;
    sw.innerHTML = "";
    Object.keys(CHAINS).forEach(function (k) {
      var b = document.createElement("button");
      b.type = "button"; b.dataset.chain = k; b.textContent = CHAINS[k].label || k;
      b.addEventListener("click", function () {
        chain = k;
        try { localStorage.setItem("67_chain_v3", k); } catch (e) {}
        applyChain();
        loadStats();
      });
      sw.appendChild(b);
    });
  }

  function copyCa() {
    var msg = (I18N[lang] || I18N.en)[PLACEHOLDER ? "copied_soon" : "copied"];
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CA).then(function () { toast(msg); }).catch(function () { toast(msg); });
    } else {
      toast(msg);
    }
  }

  /* ===== YEAR FLIP CLOCK ===== */
  function updateYearLore() {
    var d = I18N[lang] || I18N.en;
    var is27 = activeYear === "2027";
    var tag = $("#yfLoreTag"), title = $("#yfLoreTitle"), body = $("#yfLoreBody"), dig = $("#lastDigit");
    if (tag) tag.textContent = is27 ? d.yf_27_tag : d.yf_26_tag;
    if (title) title.textContent = is27 ? d.yf_27_title : d.yf_26_title;
    if (body) body.textContent = is27 ? d.yf_27_body : d.yf_26_body;
    if (dig) dig.textContent = is27 ? "7" : "6";
    var t26 = $("#tab2026"), t27 = $("#tab2027");
    if (t26) t26.classList.toggle("active", !is27);
    if (t27) t27.classList.toggle("active", is27);
  }

  function setYear(yr) {
    if (yr === activeYear) return;
    activeYear = yr;
    var lf = $("#lastFlap");
    if (lf) {
      lf.classList.remove("flipping");
      void lf.offsetWidth;
      lf.classList.add("flipping");
    }
    updateYearLore();
  }

  /* ===== 3D HERO TILT ===== */
  function initHeroTilt() {
    var card = $("#heroTilt");
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    card.addEventListener("mousemove", function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = "rotateY(" + (x * 12).toFixed(2) + "deg) rotateX(" + (-y * 12).toFixed(2) + "deg)";
    });
    card.addEventListener("mouseleave", function () {
      card.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  /* ===== SCROLL-REACTIVE COIN MOSAIC (ALWAYS VISIBLE!) ===== */
  function initCoinMosaic() {
    var canvas = $("#assembleCanvas");
    var card = $("#assembleCard");
    var pctEl = $("#mintPct");
    if (!canvas || !card) return;
    var ctx = canvas.getContext("2d");
    var img = new Image();
    img.src = "assets/coin.png?v=3";
    var N = 5;
    var seeds = [];
    for (var i = 0; i < N * N; i++) {
      var ang = (i * 2.39996) % (Math.PI * 2);
      var rad = 28 + ((i * 19) % 36);
      seeds.push({ dx: Math.cos(ang) * rad, dy: Math.sin(ang) * rad, rot: ((i % 2 === 0 ? 1 : -1) * (0.25 + (i % 5) * 0.08)) });
    }
    function draw(progress) {
      var w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      if (!img.complete || !img.naturalWidth) return;
      var p = Math.max(0.35, Math.min(1, progress)); // always at least 35% assembled, locks cleanly to 100%!
      var ease = 1 - Math.pow(1 - p, 3);
      var pad = 24, size = w - pad * 2, cell = size / N;
      var sw = img.naturalWidth / N, sh = img.naturalHeight / N;
      for (var r = 0; r < N; r++) {
        for (var c = 0; c < N; c++) {
          var s = seeds[r * N + c];
          var tx = pad + c * cell + cell / 2 + s.dx * (1 - ease);
          var ty = pad + r * cell + cell / 2 + s.dy * (1 - ease);
          ctx.save();
          ctx.translate(tx, ty);
          ctx.rotate(s.rot * (1 - ease));
          ctx.drawImage(img, c * sw, r * sh, sw, sh, -cell / 2, -cell / 2, cell + 0.6, cell + 0.6);
          ctx.restore();
        }
      }
      if (pctEl) pctEl.textContent = Math.round(ease * 100) + "%";
    }
    function onScroll() {
      var rect = card.getBoundingClientRect();
      var vh = window.innerHeight || 900;
      var prog = 1 - Math.abs((rect.top + rect.height * 0.5) - vh * 0.55) / (vh * 0.85);
      draw(Math.max(0.45, Math.min(1, prog + 0.35)));
    }
    img.onload = function () { draw(1); onScroll(); };
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ===== TWO-ROW GALLERY + LIGHTBOX ===== */
  var lbIdx = 0;
  function openLightbox(idx) {
    lbIdx = (idx + GALLERY.length) % GALLERY.length;
    var item = GALLERY[lbIdx];
    $("#lbImg").src = item.src;
    $("#lbImg").alt = lang === "zh" ? item.zh : item.en;
    $("#lbCap").textContent = lang === "zh" ? item.zh : item.en;
    $("#lightbox").classList.add("open");
    $("#lightbox").setAttribute("aria-hidden", "false");
  }
  function closeLightbox() {
    $("#lightbox").classList.remove("open");
    $("#lightbox").setAttribute("aria-hidden", "true");
  }

  function buildGallery() {
    var top = $("#marqueeTop"), bot = $("#marqueeBottom");
    if (!top || !bot) return;
    var topItems = [0, 1, 2, 3, 4];
    var botItems = [5, 6, 7, 8, 9];
    function renderRow(el, indices) {
      var doubled = indices.concat(indices);
      el.innerHTML = "";
      doubled.forEach(function (idx) {
        var g = GALLERY[idx];
        var d = document.createElement("div");
        d.className = "g-item " + g.cls;
        d.innerHTML = '<img src="' + g.src + '" alt="' + g.en.replace(/"/g, "&quot;") + '" loading="eager" />' +
                      '<span class="g-cap" data-idx="' + idx + '">' + (lang === "zh" ? g.zh : g.en) + '</span>';
        d.addEventListener("click", function () { openLightbox(idx); });
        el.appendChild(d);
      });
    }
    renderRow(top, topItems);
    renderRow(bot, botItems);
  }

  /* ===== LIVE DEXSCREENER STATS ===== */
  function fmtUsd(n) {
    if (n == null || isNaN(n)) return "--";
    if (n >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
    if (n >= 1e3) return "$" + (n / 1e3).toFixed(1) + "K";
    if (n >= 1) return "$" + n.toFixed(2);
    return "$" + n.toPrecision(4);
  }
  function loadStats() {
    var ids = ["stPrice", "stMc", "stVol", "stLiq"];
    if (PLACEHOLDER) {
      ids.forEach(function (id) { var el = $("#" + id); if (el) el.textContent = "--"; });
      return;
    }
    fetch("https://api.dexscreener.com/latest/dex/tokens/" + encodeURIComponent(CA))
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var pairs = (data && data.pairs) || [];
        var cid = CHAIN_IDS[chain];
        var p = pairs.find(function (x) { return x.chainId === cid; }) || pairs[0];
        if (!p) return;
        $("#stPrice").textContent = fmtUsd(Number(p.priceUsd));
        $("#stMc").textContent = fmtUsd(Number(p.marketCap || p.fdv));
        $("#stVol").textContent = fmtUsd(Number(p.volume && p.volume.h24));
        $("#stLiq").textContent = fmtUsd(Number(p.liquidity && p.liquidity.usd));
      })
      .catch(function () {});
  }

  /* ===== INIT ===== */
  buildChainSwitch();
  buildGallery();
  applyChain();
  applyLang();
  initHeroTilt();
  initCoinMosaic();
  loadStats();

  $("#copyCa") && $("#copyCa").addEventListener("click", copyCa);
  $("#copyCa2") && $("#copyCa2").addEventListener("click", copyCa);
  $("#copyCaMob") && $("#copyCaMob").addEventListener("click", copyCa);
  $("#langToggle") && $("#langToggle").addEventListener("click", function () {
    lang = lang === "en" ? "zh" : "en";
    try { localStorage.setItem("67_lang_v3", lang); } catch (e) {}
    applyLang();
  });

  $("#tab2026") && $("#tab2026").addEventListener("click", function () { setYear("2026"); });
  $("#tab2027") && $("#tab2027").addEventListener("click", function () { setYear("2027"); });
  $("#flipBtn") && $("#flipBtn").addEventListener("click", function () { setYear(activeYear === "2027" ? "2026" : "2027"); });
  $("#splitClock") && $("#splitClock").addEventListener("click", function () { setYear(activeYear === "2027" ? "2026" : "2027"); });
  $("#splitClock") && $("#splitClock").addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setYear(activeYear === "2027" ? "2026" : "2027"); }
  });

  $("#lbClose") && $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbPrev") && $("#lbPrev").addEventListener("click", function () { openLightbox(lbIdx - 1); });
  $("#lbNext") && $("#lbNext").addEventListener("click", function () { openLightbox(lbIdx + 1); });
  $("#lightbox") && $("#lightbox").addEventListener("click", function (e) { if (e.target === this) closeLightbox(); });
  document.addEventListener("keydown", function (e) {
    if (!$("#lightbox").classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lbIdx - 1);
    if (e.key === "ArrowRight") openLightbox(lbIdx + 1);
  });
})();
