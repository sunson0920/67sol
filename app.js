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
  const caLive = !!ca && ca !== "0xcomingsoon";
  const chartUrl = caLive ? fmtUrl(chain.chart) : "https://dexscreener.com/ethereum";
  const chartBtn = document.getElementById("heroChartBtn");
  if (chartBtn) chartBtn.href = chartUrl;
  ["heroScanBtn", "buyScanBtn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = fmtUrl(chain.explorer);
  });
  const buyChart = document.getElementById("buyChartBtn");
  if (buyChart) buyChart.href = chartUrl;
  document.querySelectorAll("#caValue, .ca-dup").forEach(el => { el.textContent = ca; });

  // Official channels
  const commList = [
    { label: "X", handle: "@67coineth", url: CFG.xUrl || "https://x.com/67coineth" },
    { label: "DexScreener", handle: "Ethereum", url: chartUrl },
  ].filter(x => x.url);
  const commWrap = document.getElementById("commLinks");
  if (commWrap) {
    const ICONS = {
      X: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
      DexScreener: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17.5 8.2 12l3.6 3.4L21 6.5"/><path d="M15.5 6.5H21V12"/><path d="M3 21h18" opacity=".55"/></svg>',
    };
    commWrap.innerHTML = commList.map(c =>
      '<a class="comm-link" href="' + c.url + '" target="_blank" rel="noopener noreferrer"><span class="comm-ico">' + (ICONS[c.label] || '') + '</span><span><b>' + c.label + '</b><small>' + c.handle + '</small></span><i class="comm-go">↗</i></a>'
    ).join("");
  }

  // topbar state
  const topbar = document.getElementById("topbar");
  const onScroll = () => topbar && topbar.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // cursor light beam (rAF coalesced)
  const beam = document.getElementById("beam");
  if (beam && window.matchMedia("(pointer:fine)").matches) {
    let bx = 0, by = 0, bRaf = 0;
    window.addEventListener("pointermove", (e) => {
      bx = e.clientX; by = e.clientY;
      if (!bRaf) {
        bRaf = requestAnimationFrame(() => {
          bRaf = 0;
          beam.style.setProperty("--mx", bx + "px");
          beam.style.setProperty("--my", by + "px");
        });
      }
    }, { passive: true });
  }

  // Canvas: on-demand burst fireworks (zero idle GPU/CPU cost during normal scrolling)
  const canvas = document.getElementById("emberCanvas");
  const ctx = canvas && canvas.getContext("2d");
  let W = 0, H = 0, burstRaf = 0;
  const bursts = [];
  function resize() { if (!canvas) return; W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  window.addEventListener("resize", resize, { passive: true });
  resize();
  function runBursts() {
    burstRaf = 0;
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx; b.y += b.vy; b.vy += 0.08; b.vx *= 0.99; b.life -= b.decay;
      if (b.life <= 0) { bursts.splice(i, 1); continue; }
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
      ctx.fillStyle = b.eth ? "rgba(150,171,255," + b.life + ")" : "rgba(255,224,130," + b.life + ")";
      ctx.fill();
    }
    if (bursts.length > 0 && !document.hidden) burstRaf = requestAnimationFrame(runBursts);
  }
  function spawnBurst(x, y, count) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2, spd = Math.random() * 6 + 1.4;
      bursts.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 1.4, life: 1, decay: Math.random() * 0.02 + 0.012,
        r: Math.random() * 2.4 + 1, eth: i % 7 === 0 });
    }
    if (!burstRaf) burstRaf = requestAnimationFrame(runBursts);
  }
  function fireworkShow() {
    const pts = [[0.5, 0.45], [0.22, 0.3], [0.78, 0.3], [0.35, 0.6], [0.65, 0.6]];
    pts.forEach((p, i) => setTimeout(() => spawnBurst(W * p[0], H * p[1], 70), i * 160));
  }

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

  // Real Video Archive — real clips from the @67officialpage feed on X
  const XV = "assets/xvideos/";
  const xvids = [
    { id: "2135505980314300613", src: XV + "x01_2135505980314300613.mp4", poster: XV + "x01_2135505980314300613_poster.jpg", ar: "1/1", date: "Dec 22, 2026", cap: "Looks good @HTX_Global run it. 🫴 🫴 20267 is going to be a good year. #67park 🥚" },
    { id: "2135533834204762242", src: XV + "x02_2135533834204762242.mp4", poster: XV + "x02_2135533834204762242_poster.jpg", ar: "1/1", date: "Dec 23, 2026", cap: "Good morning, six seven from Minju. The cutest way to start the day 🫴 🫴" },
    { id: "2132164704919486630", src: XV + "x03_2132164704919486630.mp4", poster: XV + "x03_2132164704919486630_poster.jpg", ar: "1/1", date: "Dec 13, 2026", cap: "Stage lights, perfect hands, zero hesitation. Minju knows the move 💜🤏" },
    { id: "2125257234905206995", src: XV + "x04_2125257234905206995.mp4", poster: XV + "x04_2125257234905206995_poster.jpg", ar: "9/16", date: "Nov 24, 2026", cap: "asa with the 67 hands mid-stage. perfect form" },
    { id: "2126737732810702952", src: XV + "x05_2126737732810702952.mp4", poster: XV + "x05_2126737732810702952_poster.jpg", ar: "9/16", date: "Nov 28, 2026", cap: "jersey says 67 and the commentator took it personally" },
    { id: "2135140063067689467", src: XV + "x06_2135140063067689467.mp4", poster: XV + "x06_2135140063067689467_poster.jpg", ar: "4/5", date: "Dec 21, 2026", cap: "TK yelling SIX SEVEN while Nur leans on her shoulder. Pure joy, pure 67 🫴 🫴" },
    { id: "2135443009668079944", src: XV + "x07_2135443009668079944.mp4", poster: XV + "x07_2135443009668079944_poster.jpg", ar: "720/904", date: "Dec 22, 2026", cap: "Wesley doing the six seven with those tiny paws by the Christmas tree. Too cute 🫴 🫴" },
    { id: "2132643702871040457", src: XV + "x08_2132643702871040457.mp4", poster: XV + "x08_2132643702871040457_poster.jpg", ar: "9/16", date: "Dec 15, 2026", cap: "Big kids teaching the little ones the move. Fourth, Gem and their mini-mes keep 67 in the family 💙🤏" },
  ];
  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const xPost = (id) => "https://x.com/67officialpage/status/" + id;
  const grid = document.getElementById("xvidGrid");
  if (grid) {
    grid.innerHTML = xvids.map((v, i) =>
      '<article class="xvid-card" data-idx="' + i + '" style="--ar:' + v.ar + '">' +
        '<button class="xvid-media" type="button" data-idx="' + i + '" aria-label="Play video with sound: ' + esc(v.cap) + '">' +
          '<video data-src="' + v.src + '?v=11" poster="' + v.poster + '" muted loop playsinline preload="none" data-idx="' + i + '"></video>' +
          '<span class="xvid-sheen" aria-hidden="true"></span>' +
          '<span class="xvid-num">' + String(i + 1).padStart(2, "0") + '</span>' +
          '<span class="xvid-live" aria-hidden="true"><i></i>LIVE</span>' +
          '<span class="xvid-expand" aria-hidden="true">🔊 ⤢</span>' +
        '</button>' +
        '<div class="xvid-info">' +
          '<p class="xvid-cap">' + esc(v.cap) + '</p>' +
          '<div class="xvid-meta"><span>' + v.date + '</span><a class="xvid-x" href="' + xPost(v.id) + '" target="_blank" rel="noopener noreferrer">View on X ↗</a></div>' +
        '</div>' +
      '</article>'
    ).join("");
  }


  // v9: row-major masonry columns (keeps 01..08 reading order left-to-right)
  if (grid) {
    const cards = Array.from(grid.querySelectorAll(".xvid-card"));
    const layoutCols = () => {
      const n = window.innerWidth <= 760 ? 2 : (window.innerWidth <= 1100 ? 3 : 4);
      if (grid.dataset.cols === String(n)) return;
      grid.dataset.cols = String(n);
      grid.innerHTML = "";
      const cols = [];
      for (let c = 0; c < n; c++) { const d = document.createElement("div"); d.className = "xvid-col"; grid.appendChild(d); cols.push(d); }
      cards.forEach((card, i) => cols[i % n].appendChild(card));
    };
    layoutCols();
    window.addEventListener("resize", layoutCols);
  }

  // muted autoplay previews: strict viewport cap (max 2 desktop + hover priority, 1 mobile), lazy src
  const reduceMotion = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  const cardVideos = grid ? Array.from(grid.querySelectorAll("video")) : [];
  const safePlay = (v) => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  const ensureSrc = (v) => { if (v.dataset.src && !v.src) { v.src = v.dataset.src; } };
  const lbIsOpen = () => { const l = document.getElementById("lightbox"); return l && !l.hidden; };
  let hoveredVid = null;
  if (grid && cardVideos.length) {
    const vis = new Map();
    const cap = () => (window.innerWidth <= 760 ? 1 : 2);
    const update = () => {
      if (reduceMotion || document.hidden || lbIsOpen()) { cardVideos.forEach(v => { if (!v.paused) v.pause(); }); return; }
      const ranked = cardVideos
        .filter(v => (vis.get(v) || 0) > 0.35)
        .sort((a, b) => (b === hoveredVid ? 2 : vis.get(b)) - (a === hoveredVid ? 2 : vis.get(a)));
      const active = new Set(ranked.slice(0, cap()));
      cardVideos.forEach(v => {
        if (active.has(v)) { ensureSrc(v); if (v.paused) safePlay(v); }
        else if (!v.paused) v.pause();
      });
    };
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => vis.set(en.target, en.isIntersecting ? en.intersectionRatio : 0));
        update();
      }, { threshold: [0, 0.35, 0.65, 1] });
      cardVideos.forEach(v => io.observe(v));
    } else {
      cardVideos.slice(0, cap()).forEach(v => { ensureSrc(v); safePlay(v); });
    }
    window.addEventListener("resize", update, { passive: true });
    document.addEventListener("visibilitychange", update);
    window.__vaultUpdate = update;

    // 3D perspective tilt + specular sheen (cached rect + rAF coalesced)
    if (window.matchMedia("(hover:hover) and (pointer:fine)").matches && !reduceMotion) {
      grid.querySelectorAll(".xvid-card").forEach(card => {
        const vid = card.querySelector("video");
        let rect = null, raf = 0, mx = 0, my = 0;
        card.addEventListener("pointerenter", () => {
          rect = card.getBoundingClientRect();
          if (vid) { hoveredVid = vid; update(); }
        }, { passive: true });
        card.addEventListener("pointermove", (e) => {
          mx = e.clientX; my = e.clientY;
          if (!raf) {
            raf = requestAnimationFrame(() => {
              raf = 0;
              if (!rect) rect = card.getBoundingClientRect();
              const nx = Math.max(0, Math.min(1, (mx - rect.left) / (rect.width || 1)));
              const ny = Math.max(0, Math.min(1, (my - rect.top) / (rect.height || 1)));
              card.classList.add("tilting");
              card.style.transform = "perspective(900px) rotateX(" + ((0.5 - ny) * 10).toFixed(2) + "deg) rotateY(" + ((nx - 0.5) * 12).toFixed(2) + "deg) translateZ(8px)";
              card.style.setProperty("--sx", (nx * 100).toFixed(1) + "%");
              card.style.setProperty("--sy", (ny * 100).toFixed(1) + "%");
            });
          }
        }, { passive: true });
        card.addEventListener("pointerleave", () => {
          if (raf) { cancelAnimationFrame(raf); raf = 0; }
          rect = null;
          card.classList.remove("tilting");
          card.style.transform = "";
          if (hoveredVid === vid) { hoveredVid = null; update(); }
        }, { passive: true });
      });
    }
  }

  // Video lightbox (sound on)
  const lb = document.getElementById("lightbox");
  const lbVideo = document.getElementById("lbVideo");
  const lbCap = document.getElementById("lbCap");
  const lbX = document.getElementById("lbX");
  let lbOpener = null;
  function openLb(i, opener) {
    const v = xvids[i];
    if (!v || !lb || !lbVideo) return;
    cardVideos.forEach(cv => cv.pause());
    if (window.__bgSync) window.__bgSync(true);
    if (window.__coin3dSetPaused) window.__coin3dSetPaused(true);
    lbVideo.poster = v.poster;
    lbVideo.src = v.src + "?v=11";
    lbVideo.muted = false;
    lbVideo.currentTime = 0;
    lbCap.textContent = v.cap;
    lbX.href = xPost(v.id);
    lb.hidden = false;
    document.body.classList.add("lb-open");
    lbOpener = opener || null;
    safePlay(lbVideo);
  }
  const closeLb = () => {
    if (!lb || lb.hidden) return;
    lbVideo.pause();
    lbVideo.removeAttribute("src");
    lbVideo.load();
    lb.hidden = true;
    document.body.classList.remove("lb-open");
    if (lbOpener && lbOpener.focus) lbOpener.focus();
    if (window.__coin3dSetPaused) window.__coin3dSetPaused(false);
    if (window.__bgSync) window.__bgSync(false);
    if (window.__vaultUpdate) window.__vaultUpdate();
  };
  if (grid) grid.addEventListener("click", (e) => {
    if (e.target.closest(".xvid-x")) return;
    const card = e.target.closest(".xvid-card");
    if (card) openLb(Number(card.dataset.idx) || 0, card.querySelector(".xvid-media"));
  });
  const lbClose = document.getElementById("lbClose");
  if (lbClose) lbClose.addEventListener("click", closeLb);
  if (lb) lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb-stage")) closeLb(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });

  // 2026 <-> 2027 flip
  let is2027 = false;
  const flapLast = document.getElementById("flapLast");
  const flapSpan = flapLast && flapLast.querySelector("span");
  const flipCap = document.getElementById("flipCaption");
  const flipBtn = document.getElementById("flipTriggerBtn");
  const splitStage = document.getElementById("splitFlapBtn");
  // v9: mechanical 3D split-flap plates
  const flaps = splitStage ? Array.from(splitStage.querySelectorAll(".flap")) : [];
  flaps.forEach(f => {
    const d = f.querySelector("span") ? f.querySelector("span").textContent : "";
    f.dataset.digit = d;
    f.insertAdjacentHTML("beforeend",
      '<i class="flap-half flap-top" aria-hidden="true"><b>' + d + '</b></i>' +
      '<i class="flap-half flap-bottom" aria-hidden="true"><b>' + d + '</b></i>' +
      '<i class="flap-leaf" aria-hidden="true"><i class="leaf-front"><b>' + d + '</b></i><i class="leaf-back"><b>' + d + '</b></i></i>' +
      '<i class="flap-seam" aria-hidden="true"></i><i class="flap-gloss" aria-hidden="true"></i>');
    if (f.querySelector("span")) f.querySelector("span").style.visibility = "hidden";
    f.classList.add("plated");
  });
  function setHalf(f, part, d) { const el = f.querySelector(part + " b"); if (el) el.textContent = d; }
  function mechFlip(f, nd, delay) {
    const od = f.dataset.digit;
    if (od === nd) return;
    setTimeout(() => {
      if (reduceMotion) {
        setHalf(f, ".flap-top", nd); setHalf(f, ".flap-bottom", nd); f.dataset.digit = nd;
        if (f.querySelector("span")) f.querySelector("span").textContent = nd;
        return;
      }
      const leaf = f.querySelector(".flap-leaf");
      setHalf(f, ".leaf-front", od);
      setHalf(f, ".leaf-back", nd);
      setHalf(f, ".flap-top", nd);      // new digit waits behind the falling top leaf
      setHalf(f, ".flap-bottom", od);   // old bottom stays until the leaf lands
      f.classList.remove("mech-2"); f.classList.add("mech", "mech-1");
      setTimeout(() => {
        f.classList.remove("mech-1"); f.classList.add("mech-2");
        setTimeout(() => {
          setHalf(f, ".flap-bottom", nd);
          f.classList.remove("mech", "mech-2");
          f.dataset.digit = nd;
          if (f.querySelector("span")) f.querySelector("span").textContent = nd;
        }, 500);
      }, 620);
    }, delay);
  }
  function toggleYearFlip() {
    is2027 = !is2027;
    const nd = is2027 ? "7" : "6";
    if (flapLast) mechFlip(flapLast, nd, 0);
    // cascade a quick mechanical tick across the other plates for depth
    flaps.filter(f => f !== flapLast).forEach((f, i) => {
      if (reduceMotion) return;
      setTimeout(() => { const d = f.dataset.digit; f.dataset.digit = ""; mechFlip(f, d, 0); }, 90 * (i + 1));
    });
    updateFlipCopy();
    if (is2027) { if (window.__flipVolley) window.__flipVolley(true); } else if (window.__flipVolley) window.__flipVolley(false);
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
    if (window.__flipVolley) window.__flipVolley(true);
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
      nav_story: "叙事", nav_flip: "2026 → 2027", nav_vault: "视频馆", nav_buy: "购买指南", nav_channels: "官方频道", nav_cta: "购买 $67",
      hero_kicker: "一个梗，一个词，一枚币。",
      hero_title_1: "官方", hero_title_2: "币.",
      hero_manifesto: "从校园少年到电竞战队再到职业运动员，遍布球衣、直播、贴纸与城市墙面。此刻 <strong>6 = 2026</strong> 翻入 <strong>7 = 2027</strong>，登陆以太坊。",
      copy_btn: "复制", coin_hint: "拖动旋转 · 3D", hero_buy: "购买 $67 · Uniswap",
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
      vault_eye: "真实视频档案 · @67OFFICIALPAGE", vault_title: "来自<br /><span class=\"gold-text\">@67officialpage</span> 的现场。",
      vault_sub: "来自 X 官方 67 动态的真实视频，点击任意片段即可开声观看。", vault_more: "在 @67officialpage 查看更多视频 ↗",
      buy_eye: "以太坊主网", buy_title: "如何在以太坊<br />加入 $67。",
      st1_t: "准备以太坊钱包", st1_p: "安装 MetaMask 或 Rabby 钱包，并在以太坊主网存入 ETH。",
      st2_t: "核对官方合约地址", st2_p: "上线后从本页面复制验证后的以太坊 CA（当前为 0xcomingsoon）。",
      st3_t: "在 Uniswap 兑换", st3_p: "连接以太坊主网 Uniswap，粘贴合约地址即可用 ETH 兑换 $67。",
      st4_p: "然后与全球社区一起呐喊 SIIIIX SEVEEENNN!",
      comm_label: "官方 67 社区频道", comm_title: "加入这场<br />文化浪潮。",
      disclaimer: "$67（The Official 67 Coin）为社区文化迷因代币，无内在价值或财务回报预期，不构成投资建议。交易前请务必核对合约地址。",
      mob_buy: "购买 $67", mob_copy: "复制 CA",
      st4_t: "呐喊 SIIIIX SEVEEENNN!",
      comm_title_v12: "加入这场<br /><span class=\"gold-text\">文化浪潮。</span>",
      fin_sub: "从校园少年到电竞战队再到职业运动员。6 = 2026 翻入 7 = 2027，登陆以太坊。SIIIIX SEVEEENNN!"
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

  // v12: unified strict gating for ALL background videos (hero, flip, vault, finale) — at most ONE plays at a time
  const bgVids = Array.from(document.querySelectorAll(".wall-video, .flip-bg"));
  const bgVis = new Map();
  let bgForcePause = false;
  function syncBgVideos(forcePause) {
    if (typeof forcePause === "boolean") bgForcePause = forcePause;
    if (reduceMotion || document.hidden || bgForcePause || lbIsOpen()) {
      bgVids.forEach(v => { if (!v.paused) v.pause(); });
      if (window.__flipFxSync) window.__flipFxSync();
      return;
    }
    let best = null, bestR = 0.05;
    bgVids.forEach(v => {
      const r = bgVis.get(v) || 0;
      if (r > bestR) { bestR = r; best = v; }
    });
    // prefer the currently playing one while it is still well visible (avoid flicker between neighbours)
    const cur = bgVids.find(v => !v.paused);
    if (cur && (bgVis.get(cur) || 0) > 0.2 && (!best || best === cur || bestR < (bgVis.get(cur) || 0) + 0.25)) best = cur;
    bgVids.forEach(v => {
      if (v === best) {
        if (v.dataset.lazySrc && !v.src) { v.src = v.dataset.lazySrc; }
        if (v.paused) safePlay(v);
      } else if (!v.paused) {
        v.pause();
      }
    });
    if (window.__flipFxSync) window.__flipFxSync();
  }
  window.__bgSync = syncBgVideos;
  bgVids.forEach(v => {
    if (reduceMotion) { v.pause(); v.removeAttribute("autoplay"); return; }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(es => {
        es.forEach(en => bgVis.set(en.target, en.isIntersecting ? en.intersectionRatio : 0));
        syncBgVideos();
      }, { threshold: [0, 0.05, 0.2, 0.35, 0.5, 0.65, 0.8, 1] }).observe(v);
    }
  });
  document.addEventListener("visibilitychange", () => syncBgVideos());
  // v12: run finale medallion/orbit animations only while the finale is on screen
  const finEl = document.querySelector(".footer.finale");
  if (finEl && "IntersectionObserver" in window) {
    new IntersectionObserver(es => { finEl.classList.toggle("fin-live", es[0].isIntersecting && !document.hidden); }, { threshold: 0.02 }).observe(finEl);
  } else if (finEl) finEl.classList.add("fin-live");


  // v11: flip stage mouse-tilt parallax (cached rect + rAF coalesced)
  const flipSec = document.getElementById("yearflip");
  const flipBg = flipSec && flipSec.querySelector(".flip-wall");
  if (flipSec && splitStage && window.matchMedia("(hover:hover) and (pointer:fine)").matches && !reduceMotion) {
    let fRect = null, fRaf = 0, fx = 0, fy = 0;
    flipSec.addEventListener("pointerenter", () => { fRect = flipSec.getBoundingClientRect(); }, { passive: true });
    flipSec.addEventListener("pointermove", (e) => {
      fx = e.clientX; fy = e.clientY;
      if (!fRaf) {
        fRaf = requestAnimationFrame(() => {
          fRaf = 0;
          if (!fRect) fRect = flipSec.getBoundingClientRect();
          const nx = Math.max(-1, Math.min(1, ((fx - fRect.left) / (fRect.width || 1) - 0.5) * 2));
          const ny = Math.max(-1, Math.min(1, ((fy - fRect.top) / (fRect.height || 1) - 0.5) * 2));
          splitStage.style.transform = "rotateX(" + (-ny * 9).toFixed(2) + "deg) rotateY(" + (nx * 12).toFixed(2) + "deg)";
          if (flipBg) flipBg.style.transform = "scale(1.06) translate3d(" + (-nx * 14).toFixed(1) + "px," + (-ny * 10).toFixed(1) + "px,0)";
        });
      }
    }, { passive: true });
    flipSec.addEventListener("pointerleave", () => {
      if (fRaf) { cancelAnimationFrame(fRaf); fRaf = 0; }
      fRect = null;
      splitStage.style.transform = "";
      if (flipBg) flipBg.style.transform = "";
    }, { passive: true });
  }

  // v11: story scroll depth parallax (cached layout positions — zero getBoundingClientRect in scroll loop)
  if (!reduceMotion) {
    const pxEls = Array.from(document.querySelectorAll(".chapter-num, .chapter-word, .sec-bgnum"));
    let pxItems = [];
    let vh = window.innerHeight;
    const measurePx = () => {
      vh = window.innerHeight;
      const sy = window.scrollY;
      pxItems = pxEls.map(el => {
        el.style.transform = "";
        const r = el.getBoundingClientRect();
        return {
          el,
          top: r.top + sy,
          h: r.height,
          depth: el.classList.contains("chapter-word") ? -46 : (el.classList.contains("sec-bgnum") ? -70 : 26),
        };
      });
    };
    let ticking = false;
    const runPx = () => {
      const sy = window.scrollY;
      for (let i = 0; i < pxItems.length; i++) {
        const it = pxItems[i];
        const relTop = it.top - sy;
        if (relTop + it.h < -200 || relTop > vh + 200) continue;
        const c = (relTop + it.h * 0.5 - vh * 0.5) / vh;
        it.el.style.transform = "translate3d(0," + (c * it.depth).toFixed(1) + "px,0)";
      }
      ticking = false;
    };
    measurePx();
    runPx();
    window.addEventListener("resize", () => { measurePx(); runPx(); }, { passive: true });
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(runPx); } }, { passive: true });
  }
  // v12: scoped champagne-gold fireworks canvas for #yearflip (pre-rendered glow sprites, no shadowBlur)
  (function flipFx() {
    const sec = document.getElementById("yearflip");
    const cv = document.getElementById("flipFxCanvas");
    if (!sec || !cv) return;
    const g = cv.getContext("2d");
    if (!g) return;
    const mobile = window.innerWidth <= 760;
    const dpr = mobile ? 0.75 : 0.7; // backing buffer below CSS pixels: cheap compositing over the live mosaic
    let W = 0, H = 0;
    function size() {
      const r = sec.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size();
    let rsT = 0;
    window.addEventListener("resize", () => { clearTimeout(rsT); rsT = setTimeout(size, 150); }, { passive: true });

    // glow sprites: [core colour, glow colour]
    const PAL = [
      ["#fffbe8", "255,214,110"],
      ["#fff4cc", "255,196,80"],
      ["#ffffff", "255,236,190"],
      ["#ffe9a8", "240,170,60"],
    ];
    const sprites = PAL.map(([core, glow]) => {
      const c = document.createElement("canvas"); c.width = c.height = 64;
      const x = c.getContext("2d");
      const rg = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      rg.addColorStop(0, core);
      rg.addColorStop(0.18, core);
      rg.addColorStop(0.36, "rgba(" + glow + ",0.75)");
      rg.addColorStop(1, "rgba(" + glow + ",0)");
      x.fillStyle = rg; x.fillRect(0, 0, 64, 64);
      return c;
    });

    const parts = [];   // sparks
    const rockets = []; // rising shells
    const flashes = []; // bloom at burst
    const MAXP = mobile ? 420 : 900;
    let raf = 0, last = 0, visible = false, ambientT = 0, nextAmbient = 1.2, t = 0;

    function burst(x, y, scale, soft) {
      const k = Math.max(0.7, Math.min(1.6, Math.min(W, H * 1.6) / 1000));
      const pal = Math.floor(Math.random() * PAL.length);
      const willow = Math.random() < 0.4;
      const n = Math.round((soft ? 30 : (willow ? 84 : 104)) * (mobile ? 0.6 : 1));
      for (let i = 0; i < n && parts.length < MAXP; i++) {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.2;
        const sp = (willow ? 130 + Math.random() * 230 : 210 + Math.random() * 330) * scale * k * (0.75 + Math.random() * 0.35);
        parts.push({
          x, y, px: x, py: y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          life: 1, decay: willow ? 0.2 + Math.random() * 0.12 : 0.36 + Math.random() * 0.2,
          grav: willow ? 70 : 46, drag: willow ? 0.9 : 1.6,
          size: (willow ? 15 : 17) * scale * k * (0.8 + Math.random() * 0.5),
          s: Math.random() < 0.18 ? 2 : pal, tw: Math.random() * 6.28,
        });
      }
      flashes.push({ x, y, r: 34 * scale * k, life: soft ? 0.5 : 0.9, s: pal });
    }
    function launch(tx, ty, soft) {
      const x0 = tx + (Math.random() - 0.5) * W * 0.08;
      rockets.push({ x: x0, y: H + 10, px: x0, py: H + 10, tx, ty, vy: -(H - ty) * (soft ? 0.95 : 1.15), soft, scale: soft ? 0.7 : 1.1 + Math.random() * 0.45 });
    }
    function volley(grand) {
      if (reduceMotion) { return; }
      const spots = grand
        ? (mobile ? [[0.2, 0.12], [0.8, 0.1], [0.5, 0.06], [0.12, 0.3], [0.88, 0.28], [0.35, 0.16]] : [[0.14, 0.3], [0.86, 0.26], [0.5, 0.1], [0.27, 0.2], [0.73, 0.18], [0.07, 0.52], [0.93, 0.5], [0.4, 0.12], [0.6, 0.34]])
        : [[0.2, 0.3], [0.8, 0.28], [0.5, 0.2]];
      spots.forEach((p, i) => setTimeout(() => {
        if (!visible || document.hidden) return;
        launch(W * p[0], H * p[1], false);
        if (!raf) startLoop();
      }, i * 170));
    }
    window.__flipVolley = volley;

    function step(now) {
      raf = 0;
      if (!visible || document.hidden || lbIsOpen()) { last = 0; g.clearRect(0, 0, W, H); return; }
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now; t += dt;
      g.clearRect(0, 0, W, H);
      g.globalCompositeOperation = "lighter";

      // ambient: drifting champagne sparks + occasional soft distant burst near the horizon edges
      if (!reduceMotion) {
        ambientT += dt;
        if (Math.random() < dt * (mobile ? 6 : 12) && parts.length < MAXP) {
          const side = Math.random() < 0.5;
          const x = side ? Math.random() * W * 0.22 : W - Math.random() * W * 0.22;
          parts.push({ x, y: H * (0.55 + Math.random() * 0.45), px: x, py: 0, vx: (Math.random() - 0.5) * 14, vy: -(18 + Math.random() * 30),
            life: 1, decay: 0.22 + Math.random() * 0.2, grav: -2, drag: 0.2, size: 4 + Math.random() * 4, s: Math.random() < 0.5 ? 0 : 1, tw: Math.random() * 6.28, amb: true });
          parts[parts.length - 1].py = parts[parts.length - 1].y;
        }
        if (ambientT > nextAmbient) {
          ambientT = 0; nextAmbient = 2.6 + Math.random() * 2.4;
          const left = Math.random() < 0.5;
          launch(W * (left ? 0.06 + Math.random() * 0.16 : 0.78 + Math.random() * 0.16), H * (0.14 + Math.random() * 0.3), true);
        }
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.px = r.x; r.py = r.y;
        r.y += r.vy * dt; r.vy += 260 * dt;
        r.x += (r.tx - r.x) * Math.min(1, dt * 3);
        g.globalAlpha = 0.85;
        g.strokeStyle = "rgba(255,226,150,.8)"; g.lineWidth = 1.6;
        g.beginPath(); g.moveTo(r.px, r.py + 26); g.lineTo(r.x, r.y); g.stroke();
        g.drawImage(sprites[0], r.x - 7, r.y - 7, 14, 14);
        if (r.y <= r.ty || r.vy >= -20) { burst(r.x, r.y, r.scale, r.soft); rockets.splice(i, 1); }
      }

      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        f.life -= dt * 2.2; f.r += dt * 220;
        if (f.life <= 0) { flashes.splice(i, 1); continue; }
        const sz = f.r * 3;
        g.globalAlpha = Math.max(0, f.life) * 0.55;
        g.drawImage(sprites[f.s], f.x - sz / 2, f.y - sz / 2, sz, sz);
      }

      g.lineCap = "round";
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life -= p.decay * dt;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        p.px = p.x; p.py = p.y;
        const d = Math.max(0, 1 - p.drag * dt);
        p.vx *= d; p.vy = p.vy * d + p.grav * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        const tw = 0.7 + 0.3 * Math.sin(t * 22 + p.tw);
        g.globalAlpha = Math.min(1, p.life * 1.3) * tw * (p.amb ? 0.7 : 1);
        if (!p.amb) {
          g.strokeStyle = p.s === 2 ? "rgba(255,250,235,.9)" : "rgba(255,214,120,.85)";
          g.lineWidth = Math.max(0.8, p.size * 0.22 * p.life);
          g.beginPath(); g.moveTo(p.px - (p.x - p.px) * 1.6, p.py - (p.y - p.py) * 1.6); g.lineTo(p.x, p.y); g.stroke();
        }
        const sz = p.size * (0.5 + p.life * 0.7);
        g.drawImage(sprites[p.s], p.x - sz / 2, p.y - sz / 2, sz, sz);
      }
      g.globalAlpha = 1;
      g.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(step);
    }
    function startLoop() { if (!raf && visible && !document.hidden && !lbIsOpen()) { last = 0; raf = requestAnimationFrame(step); } }
    function stopLoop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } last = 0; }
    window.__flipFxSync = () => { if (visible && !document.hidden && !lbIsOpen() && !reduceMotion) startLoop(); else stopLoop(); };
    window.__flipFxState = () => ({ running: !!raf, parts: parts.length, rockets: rockets.length });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(es => { visible = es[0].isIntersecting; window.__flipFxSync(); }, { threshold: 0.02 }).observe(sec);
    } else { visible = true; window.__flipFxSync(); }
    document.addEventListener("visibilitychange", () => window.__flipFxSync());
  })();

})();

