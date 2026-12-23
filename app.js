(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || {};
  var CA = (CFG.ca || "0xcomingsoon").trim();
  var PLACEHOLDER = !CA || CA.toLowerCase() === "0xcomingsoon";
  var CHAINS = CFG.chains || {};
  var chain = CHAINS[CFG.defaultChain] ? CFG.defaultChain : "ETH";
  try { var saved = localStorage.getItem("67_chain_eth"); if (saved && CHAINS[saved]) chain = saved; } catch (e) {}

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- i18n ---------- */
  var I18N = {
    en: {
      nav_story: "Story", nav_meme: "The Meme", nav_gallery: "Gallery", nav_buy: "How to Buy",
      buy: "Buy $67", follow: "Follow on X", copy: "Copy", copy_ca: "Copy CA", view_chart: "View Chart",
      eyebrow: "The global 67 phenomenon · Est. 2025", hero_small: "The Official", hero_coin: "Coin",
      hero_sub: "A meme, a gesture, and a signal that spread across countries, languages and age groups. Now it's on-chain.",
      price: "Price", mcap: "Market Cap", vol: "24h Volume", liq: "Liquidity", chart: "Chart",
      assemble_kicker: "Scroll to mint the coin",
      story_title: "The meme came first.", story_lead: "The movement came first. The token is how people choose to participate on-chain.",
      s1_t: "A gesture everyone knows", s1_p: "The Official 67 Coin ($67) is the tokenized form of the global 67 phenomenon: a meme, a gesture, and a signal. The 6 7 hand gesture and emote shows up everywhere, from schools and gaming communities to professional sports and mainstream social media.",
      s2_t: "Word of the Year", s2_p: "“67” was named Word of the Year for 2025 by Dictionary.com and meme of the year by KnowYourMeme. It has been mentioned by world leaders and by top creators like MrBeast and iShowSpeed.",
      s3_t: "The original launch", s3_p: "$67 launched on pump.fun on Solana on September 8, 2025. Mint and freeze authority are revoked, the creator holds 0%, and the community counts tens of thousands of holders.",
      src_wp: "Source: Official whitepaper ↗", src_dex: "Source: DexScreener ↗", src_data: "Source: on-chain data ↗",
      meme_title: "Why the internet can't stop saying it",
      m1_t: "The 6 7 hand sign", m1_p: "Two palms up, weighing back and forth. One motion, understood in every language.",
      m2_t: "Word of the Year", m2_p: "Dictionary.com's pick for 2025.",
      m3_t: "#67 TO 67 BILLION", m3_p: "The rallying cry engraved on the coin itself.",
      m4_t: "Tap the coin", taps: "taps", tap_hint: "Go on, say it: six seven!", tap_more: "SIX SEVEN!", tap_max: "67 TO 67 BILLION!",
      gallery_title: "The 67 crowd",
      buy_title: "How to buy $67",
      b1_t: "Get a wallet", b1_p: "Install a wallet for your chosen chain and fund it.",
      b2_t: "Copy the CA", b2_p: "Always copy the contract address from this site. Never trust look-alikes.",
      b3_t: "Swap", b3_p: "Open the swap on", b3_p2: ", paste the CA, and swap for $67.",
      b4_t: "Do the 6 7", b4_p: "Join the community and throw the gesture.",
      orig_site: "Original site",
      disclaimer: "$67 is a meme coin with no intrinsic value or expectation of financial return. Nothing here is financial advice. Crypto is volatile; do your own research.",
      copied: "CA copied!", soon: "CA coming soon"
    },
    zh: {
      nav_story: "故事", nav_meme: "梗文化", nav_gallery: "图库", nav_buy: "如何购买",
      buy: "购买 $67", follow: "关注 X", copy: "复制", copy_ca: "复制合约", view_chart: "查看图表",
      eyebrow: "全球 67 现象 · 始于 2025", hero_small: "官方", hero_coin: "币",
      hero_sub: "一个跨越国家、语言和年龄层传播的梗、手势与暗号。现在，它上链了。",
      price: "价格", mcap: "市值", vol: "24小时交易量", liq: "流动性", chart: "图表",
      assemble_kicker: "滚动铸造金币",
      story_title: "梗，先于一切。", story_lead: "运动先出现，代币只是人们选择在链上参与的方式。",
      s1_t: "人人都懂的手势", s1_p: "The Official 67 Coin ($67) 是全球 67 现象的代币化形态：一个梗、一个手势、一个暗号。6 7 手势和表情无处不在，从学校、游戏社区到职业体育和主流社交媒体。",
      s2_t: "年度词汇", s2_p: "“67” 被 Dictionary.com 评为 2025 年度词汇，并被 KnowYourMeme 评为年度梗。多国领导人以及 MrBeast、iShowSpeed 等顶级创作者都提到过它。",
      s3_t: "最初的发行", s3_p: "$67 于 2025 年 9 月 8 日在 Solana 上通过 pump.fun 发行。铸币权和冻结权均已放弃，创建者持仓为 0%，社区拥有数万名持有者。",
      src_wp: "来源：官方白皮书 ↗", src_dex: "来源：DexScreener ↗", src_data: "来源：链上数据 ↗",
      meme_title: "为什么全网都停不下来",
      m1_t: "6 7 手势", m1_p: "双手掌心向上，来回掂量。一个动作，所有语言都懂。",
      m2_t: "年度词汇", m2_p: "Dictionary.com 评选的 2025 年度词汇。",
      m3_t: "#67 TO 67 BILLION", m3_p: "刻在金币上的口号。",
      m4_t: "点击金币", taps: "次点击", tap_hint: "来吧，喊出来：six seven!", tap_more: "SIX SEVEN!", tap_max: "67 TO 67 BILLION!",
      gallery_title: "67 大军",
      buy_title: "如何购买 $67",
      b1_t: "准备钱包", b1_p: "安装对应链的钱包并充值。",
      b2_t: "复制合约地址", b2_p: "请务必从本网站复制合约地址，谨防仿冒。",
      b3_t: "兑换", b3_p: "打开", b3_p2: " 兑换页面，粘贴合约地址，兑换 $67。",
      b4_t: "比个 6 7", b4_p: "加入社区，一起比出 6 7 手势。",
      orig_site: "原始官网",
      disclaimer: "$67 是一种迷因币，没有内在价值，也不承诺任何财务回报。本站内容不构成财务建议。加密货币波动剧烈，请自行研究。",
      copied: "已复制合约地址！", soon: "合约地址即将公布"
    }
  };
  var lang = "en";
  try { var sl = localStorage.getItem("67_lang"); if (sl === "zh" || sl === "en") lang = sl; } catch (e) {}
  function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
  function applyLang() {
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    var lt = $("#langToggle"); if (lt) lt.textContent = lang === "zh" ? "EN" : "中文";
  }
  var langBtn = $("#langToggle");
  if (langBtn) langBtn.addEventListener("click", function () {
    lang = lang === "zh" ? "en" : "zh";
    try { localStorage.setItem("67_lang", lang); } catch (e) {}
    applyLang();
  });

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(msg) {
    var el = $("#toast"); if (!el) return;
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove("show"); }, 1800);
  }

  /* ---------- links & chain ---------- */
  function fill(tpl) { return (tpl || "#").replace("{ca}", PLACEHOLDER ? "" : CA); }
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
  var sw = $("#chainSwitch");
  if (sw) {
    Object.keys(CHAINS).forEach(function (k) {
      var b = document.createElement("button");
      b.type = "button"; b.dataset.chain = k; b.textContent = CHAINS[k].label || k;
      b.addEventListener("click", function () {
        chain = k; try { localStorage.setItem("67_chain_eth", k); } catch (e) {}
        applyChain(); loadStats();
      });
      sw.appendChild(b);
    });
  }
  function copyCa() {
    var done = function () { toast(PLACEHOLDER ? t("soon") + " · " + t("copied") : t("copied")); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CA).then(done, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = CA; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta); done();
    }
  }
  ["#copyCa", "#copyCa2", "#copyCa3"].forEach(function (s) { var b = $(s); if (b) b.addEventListener("click", copyCa); });

  /* ---------- live stats (DexScreener) ---------- */
  var CHAIN_IDS = { SOL: "solana", BSC: "bsc", ETH: "ethereum", BASE: "base" };
  function fmtUsd(n) {
    n = Number(n); if (!isFinite(n)) return "--";
    if (n >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
    if (n >= 1e3) return "$" + (n / 1e3).toFixed(1) + "K";
    return "$" + n.toFixed(2);
  }
  function fmtPrice(p) {
    var n = Number(p); if (!isFinite(n)) return "--";
    if (n >= 1) return "$" + n.toFixed(3);
    if (n >= 0.001) return "$" + n.toFixed(5);
    return "$" + n.toPrecision(3);
  }
  function setStats(p, m, v, l) {
    $("#stPrice").textContent = p; $("#stMcap").textContent = m; $("#stVol").textContent = v; $("#stLiq").textContent = l;
  }
  function loadStats() {
    if (PLACEHOLDER) { setStats("--", "--", "--", "--"); return; }
    fetch("https://api.dexscreener.com/latest/dex/tokens/" + encodeURIComponent(CA))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var id = CHAIN_IDS[chain];
        var pairs = (d.pairs || []).filter(function (p) { return p.chainId === id && p.baseToken && p.baseToken.address.toLowerCase() === CA.toLowerCase(); });
        if (!pairs.length) { setStats("--", "--", "--", "--"); return; }
        pairs.sort(function (a, b) { return ((b.liquidity && b.liquidity.usd) || 0) - ((a.liquidity && a.liquidity.usd) || 0); });
        var best = pairs[0];
        var vol = pairs.reduce(function (s, p) { return s + ((p.volume && p.volume.h24) || 0); }, 0);
        var liq = pairs.reduce(function (s, p) { return s + ((p.liquidity && p.liquidity.usd) || 0); }, 0);
        setStats(fmtPrice(best.priceUsd), fmtUsd(best.marketCap || best.fdv), fmtUsd(vol), fmtUsd(liq));
      })
      .catch(function () { setStats("--", "--", "--", "--"); });
  }

  /* ---------- ticker ---------- */
  var tt = $("#tickerTrack");
  if (tt) {
    var words = ["SIX SEVEN", "THE OFFICIAL 67 COIN", "$67", "#67 TO 67 BILLION", "EST. 2025", "6 7"];
    var html = "";
    for (var r = 0; r < 2; r++) for (var i = 0; i < 6; i++) words.forEach(function (w) { html += "<span>" + w + "</span>"; });
    tt.innerHTML = html;
  }

  /* ---------- confetti ---------- */
  var cf = $("#confetti");
  if (cf && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var colors = ["#c9d1f7", "#eef1ff", "#8c9eff", "#a78bfa", "#dfe4f5"];
    for (var j = 0; j < 36; j++) {
      var p = document.createElement("i");
      p.style.left = Math.random() * 100 + "%";
      p.style.background = colors[j % colors.length];
      p.style.animationDuration = 6 + Math.random() * 8 + "s";
      p.style.animationDelay = -Math.random() * 10 + "s";
      p.style.transform = "rotate(" + Math.random() * 360 + "deg)";
      cf.appendChild(p);
    }
  }

  /* ---------- hero coin: tilt + click flip ---------- */
  var coin = $("#heroCoin");
  if (coin) {
    var stage = coin.parentElement;
    stage.addEventListener("mousemove", function (e) {
      var rct = stage.getBoundingClientRect();
      var x = (e.clientX - rct.left) / rct.width - 0.5, y = (e.clientY - rct.top) / rct.height - 0.5;
      coin.style.transform = "rotateY(" + x * 24 + "deg) rotateX(" + -y * 24 + "deg)";
    });
    stage.addEventListener("mouseleave", function () { coin.style.transform = ""; });
    coin.addEventListener("click", function () { coin.classList.remove("flip"); void coin.offsetWidth; coin.classList.add("flip"); });
    coin.addEventListener("animationend", function (e) { if (e.animationName === "coinflip") coin.classList.remove("flip"); });
  }

  /* ---------- tap coin ---------- */
  var taps = 0, tapBtn = $("#tapCoin");
  if (tapBtn) tapBtn.addEventListener("click", function () {
    taps++; $("#tapCount").textContent = taps;
    var msg = $("#tapMsg");
    msg.textContent = taps % 67 === 0 ? t("tap_max") : (taps % 6 === 0 || taps % 7 === 0 ? t("tap_more") : t("tap_hint"));
    tapBtn.animate([{ transform: "scale(1)" }, { transform: "scale(.88) rotate(-10deg)" }, { transform: "scale(1)" }], { duration: 220 });
  });

  /* ---------- scroll assemble: logo tiles fly in ---------- */
  var tilesWrap = $("#tiles"), assemble = $("#assemble");
  var tiles = [];
  if (tilesWrap) {
    var N = window.innerWidth < 700 ? 5 : 7;
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var d = document.createElement("div");
      d.className = "tile";
      var size = 100 / N;
      d.style.width = size + "%"; d.style.height = size + "%";
      d.style.left = x * size + "%"; d.style.top = y * size + "%";
      d.style.backgroundSize = N * 100 + "% " + N * 100 + "%";
      d.style.backgroundPosition = (N > 1 ? (x / (N - 1)) * 100 : 0) + "% " + (N > 1 ? (y / (N - 1)) * 100 : 0) + "%";
      d.style.setProperty("--n", N * 100 + "%");
      var ang = Math.random() * Math.PI * 2, dist = 60 + Math.random() * 60;
      tiles.push({ el: d, dx: Math.cos(ang) * dist, dy: Math.sin(ang) * dist, rot: (Math.random() - 0.5) * 540, delay: Math.random() * 0.35 });
      tilesWrap.appendChild(d);
    }
  }
  function ease(v) { return 1 - Math.pow(1 - v, 3); }
  function onScroll() {
    if (!assemble) return;
    var rect = assemble.getBoundingClientRect();
    var total = rect.height - window.innerHeight;
    var prog = Math.min(1, Math.max(0, -rect.top / total));
    tiles.forEach(function (ti) {
      var lp = Math.min(1, Math.max(0, (prog - ti.delay * 0.6) / 0.6));
      var e = ease(lp);
      ti.el.style.transform = "translate(" + ti.dx * (1 - e) + "vw," + ti.dy * (1 - e) + "vh) rotate(" + ti.rot * (1 - e) + "deg) scale(" + (0.4 + 0.6 * e) + ")";
      ti.el.style.opacity = Math.min(1, lp * 2);
    });
    var logo = $("#assembleLogo"), title = $("#assembleTitle");
    var fade = Math.min(1, Math.max(0, (prog - 0.75) / 0.2));
    if (logo) logo.style.opacity = fade * 0.25;
    tilesWrap.style.opacity = 1 - fade * 0.75;
    if (title) { title.style.opacity = fade; title.style.transform = "scale(" + (0.7 + 0.3 * fade) + ")"; }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  applyLang();
  applyChain();
  loadStats();
  onScroll();
  if (!PLACEHOLDER) setInterval(loadStats, 60000);
})();
