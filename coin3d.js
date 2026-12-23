// v11 — ultra-smooth real-time Three.js 3D $67 gold coin
import * as THREE from './assets/vendor/three.module.min.js';

const canvas = document.getElementById('heroCoin3d');
const stage = document.getElementById('heroStage');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function fallback() {
  if (stage) stage.classList.add('coin3d-fallback');
  if (canvas) canvas.style.display = 'none';
  const fv = stage && stage.querySelector('.hero-coin-vid');
  if (fv) {
    if (fv.dataset.fallbackSrc && !fv.src) fv.src = fv.dataset.fallbackSrc;
    const p = fv.play();
    if (p && p.catch) p.catch(() => {});
  }
}

function studioEnv(renderer) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0, '#fff6df');
  bg.addColorStop(0.42, '#c9a45a');
  bg.addColorStop(0.55, '#3a2c14');
  bg.addColorStop(1, '#0b0907');
  g.fillStyle = bg; g.fillRect(0, 0, 512, 256);
  const box = (x, y, w, h, col) => {
    const rg = g.createRadialGradient(x, y, 0, x, y, Math.max(w, h));
    rg.addColorStop(0, col); rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg; g.fillRect(x - w, y - h, w * 2, h * 2);
  };
  g.fillStyle = '#ffffff';
  g.fillRect(45, 20, 115, 75);
  g.fillRect(320, 15, 90, 60);
  box(260, 60, 80, 60, 'rgba(255,214,130,0.95)');
  box(430, 100, 100, 80, 'rgba(190,205,255,0.8)');
  box(150, 130, 110, 60, 'rgba(255,190,80,0.7)');
  g.fillStyle = '#fff3cc'; g.fillRect(0, 0, 512, 13);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(tex).texture;
  pmrem.dispose();
  tex.dispose();
  return env;
}

function reedTexture() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 32;
  const g = c.getContext('2d');
  g.fillStyle = '#808080'; g.fillRect(0, 0, 1024, 32);
  const n = 160, step = 1024 / n;
  for (let i = 0; i < n; i++) {
    const x = i * step;
    const gr = g.createLinearGradient(x, 0, x + step, 0);
    gr.addColorStop(0, '#3a3a3a');
    gr.addColorStop(0.35, '#d8d8d8');
    gr.addColorStop(0.6, '#f2f2f2');
    gr.addColorStop(1, '#3a3a3a');
    g.fillStyle = gr; g.fillRect(x, 0, step, 32);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  const rg = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  rg.addColorStop(0, 'rgba(255,240,200,1)');
  rg.addColorStop(0.35, 'rgba(255,205,100,0.7)');
  rg.addColorStop(1, 'rgba(255,180,60,0)');
  g.fillStyle = rg; g.fillRect(0, 0, 32, 32);
  return new THREE.CanvasTexture(c);
}

function init() {
  if (!canvas || !stage) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
      stencil: false,
    });
  } catch (e) { fallback(); return; }
  if (!renderer.getContext()) { fallback(); return; }

  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = false;

  const scene = new THREE.Scene();
  scene.environment = studioEnv(renderer);
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
  camera.position.set(0, 0, 7.6);

  const key = new THREE.DirectionalLight(0xfff1cf, 2.2); key.position.set(-3, 4, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffc65a, 2.4); rim.position.set(5, -1, -3); scene.add(rim);
  const fill = new THREE.DirectionalLight(0x9fb2ff, 0.7); fill.position.set(4, 2, 4); scene.add(fill);
  scene.add(new THREE.AmbientLight(0xffe6b0, 0.25));

  const loader = new THREE.TextureLoader();
  const face = loader.load('assets/coin_face.jpg?v=11', () => { needsRender = true; }, undefined, () => {});
  face.colorSpace = THREE.SRGBColorSpace;
  face.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

  const R = 1.55, TH = 0.22, BEV = 0.05;
  const reed = reedTexture();

  const goldEdge = new THREE.MeshStandardMaterial({ color: 0xe9b64a, metalness: 0.95, roughness: 0.24, bumpMap: reed, bumpScale: 0.9, envMapIntensity: 1.35 });
  const goldRim = new THREE.MeshStandardMaterial({ color: 0xf4cb66, metalness: 0.92, roughness: 0.2, envMapIntensity: 1.5 });
  // Share single upright face texture on both sides; fB rotates PI around Y so straight-on back face reads upright "67"
  const faceMat = new THREE.MeshStandardMaterial({ map: face, metalness: 0.42, roughness: 0.3, envMapIntensity: 1.05 });

  const coin = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R, TH, 72, 1, true), goldEdge);
  body.rotation.x = Math.PI / 2;
  coin.add(body);

  const bevGeo = new THREE.CylinderGeometry(R - BEV * 0.9, R, BEV, 72, 1, true);
  const bevF = new THREE.Mesh(bevGeo, goldRim); bevF.rotation.x = Math.PI / 2; bevF.position.z = TH / 2 + BEV / 2; coin.add(bevF);
  const bevB = new THREE.Mesh(bevGeo, goldRim); bevB.rotation.x = -Math.PI / 2; bevB.position.z = -(TH / 2 + BEV / 2); coin.add(bevB);

  const rimGeo = new THREE.TorusGeometry(R - 0.035, 0.045, 10, 72);
  const rimF = new THREE.Mesh(rimGeo, goldRim); rimF.position.z = TH / 2 + BEV; coin.add(rimF);
  const rimB = new THREE.Mesh(rimGeo, goldRim); rimB.position.z = -(TH / 2 + BEV); coin.add(rimB);

  const inGeo = new THREE.TorusGeometry(R - 0.13, 0.012, 6, 72);
  const inF = new THREE.Mesh(inGeo, goldRim); inF.position.z = TH / 2 + BEV + 0.004; coin.add(inF);
  const inB = new THREE.Mesh(inGeo, goldRim); inB.position.z = -(TH / 2 + BEV + 0.004); coin.add(inB);

  const faceGeo = new THREE.CircleGeometry(R - BEV * 0.9, 64);
  const fF = new THREE.Mesh(faceGeo, faceMat); fF.position.z = TH / 2 + BEV + 0.001; coin.add(fF);
  const fB = new THREE.Mesh(faceGeo, faceMat); fB.rotation.y = Math.PI; fB.position.z = -(TH / 2 + BEV + 0.001); coin.add(fB);

  const coinPivot = new THREE.Group();
  const coinSpin = new THREE.Group();
  coinSpin.add(coin);
  coinPivot.add(coinSpin);
  const bob = new THREE.Group();
  bob.add(coinPivot);
  scene.add(bob);

  // Orbiting gold ring arcs (sleek low-poly)
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd978, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false });
  const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xffe9b0, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false });
  const arc1 = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.009, 6, 72, Math.PI * 1.45), ringMat);
  const arc2 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.006, 6, 72, Math.PI * 1.1), ringMat2);
  const orb1 = new THREE.Group(); orb1.rotation.set(1.22, 0.25, 0.3); orb1.add(arc1);
  const orb2 = new THREE.Group(); orb2.rotation.set(-1.05, -0.4, -0.5); orb2.add(arc2);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfff2c8 }));
  dot.position.set(2.25, 0, 0); arc1.add(dot);
  scene.add(orb1, orb2);

  // Static GPU buffer gold dust (rotated as a group — ZERO per-frame buffer uploads)
  const N = window.innerWidth < 760 ? 60 : 96;
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const a = Math.random() * Math.PI * 2, rr = 1.9 + Math.random() * 1.9;
    pos[i * 3] = Math.cos(a) * rr;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 4.4;
    pos[i * 3 + 2] = Math.sin(a) * rr * 0.8 + (Math.random() - 0.5) * 1.2;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    size: 0.075, map: glowTexture(), transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, color: 0xffd98a, opacity: 0.85, sizeAttenuation: true,
  }));
  scene.add(dust);

  let stageRect = { left: 0, top: 0, width: 1, height: 1 };
  function updateRect() { stageRect = stage.getBoundingClientRect(); }
  function resize() {
    updateRect();
    const w = Math.max(1, Math.round(stageRect.width)), h = Math.max(1, Math.round(stageRect.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    needsRender = true;
  }
  window.addEventListener('resize', resize, { passive: true });

  // Interaction state
  let spinY = -0.35, vel = 0, dragging = false, lastX = 0, lastT = 0;
  let tiltX = 0, tiltY = 0, tiltTX = 0, tiltTY = 0;
  const AUTO = 0.42;
  canvas.style.touchAction = 'pan-y';
  canvas.addEventListener('pointerenter', updateRect, { passive: true });
  canvas.addEventListener('pointerdown', (e) => {
    updateRect();
    dragging = true; lastX = e.clientX; lastT = performance.now(); vel = 0;
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    canvas.classList.add('grabbing');
  });
  canvas.addEventListener('pointermove', (e) => {
    const nx = ((e.clientX - stageRect.left) / (stageRect.width || 1) - 0.5) * 2;
    const ny = ((e.clientY - stageRect.top) / (stageRect.height || 1) - 0.5) * 2;
    if (!dragging) { tiltTY = nx * 0.38; tiltTX = ny * 0.28; return; }
    const now = performance.now();
    const dx = e.clientX - lastX;
    const dt = Math.max(8, now - lastT) / 1000;
    spinY += dx * 0.011;
    vel = dx * 0.011 / dt;
    lastX = e.clientX; lastT = now;
  }, { passive: true });
  const endDrag = () => { dragging = false; canvas.classList.remove('grabbing'); vel = Math.max(-14, Math.min(14, vel)); };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  stage.addEventListener('pointerleave', () => { tiltTX = 0; tiltTY = 0; });

  // Pre-allocated stats object (zero per-frame GC)
  const stats = {
    spinY, frames: 0, w: 0, h: 0, calls: 0, triangles: 0, textures: 0, dpr,
    setSpinY(rad) {
      spinY = rad; vel = 0; tiltX = tiltY = tiltTX = tiltTY = 0;
      coinSpin.rotation.y = spinY;
      coinPivot.rotation.set(0, 0, 0);
      renderer.render(scene, camera);
      stats.spinY = spinY;
    },
  };
  window.__heroCoin3d = stats;

  let visible = true, extPaused = false, running = false, rafId = 0, needsRender = true;
  let last = performance.now(), t = 0;
  let slowAccum = 0, slowCount = 0, lowered = false;

  function stop() {
    running = false;
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }

  function frame(now) {
    rafId = 0;
    if (!visible || extPaused || document.hidden) { running = false; return; }
    const rawMs = now - last;
    const dt = Math.min(0.05, Math.max(0.001, rawMs / 1000));
    last = now;

    // Adaptive quality for weak/software GPUs
    if (!lowered && stats.frames > 10 && rawMs < 500) {
      slowAccum += rawMs; slowCount++;
      if (slowAccum >= 1500) {
        if (slowAccum / slowCount > 65) {
          lowered = true;
          dpr = 1;
          renderer.setPixelRatio(1);
          resize();
          dustGeo.setDrawRange(0, Math.floor(N / 2));
          stats.dpr = 1;
        }
        slowAccum = 0; slowCount = 0;
      }
    }

    if (!reduce) t += dt;
    if (!dragging) {
      spinY += vel * dt;
      vel *= Math.pow(0.08, dt);
      if (!reduce) spinY += AUTO * dt;
    }
    tiltX += (tiltTX - tiltX) * Math.min(1, dt * 6);
    tiltY += (tiltTY - tiltY) * Math.min(1, dt * 6);
    coinSpin.rotation.y = spinY;
    coinPivot.rotation.x = tiltX;
    coinPivot.rotation.y = tiltY;
    bob.position.y = Math.sin(t * 0.9) * 0.07;
    bob.rotation.z = Math.sin(t * 0.6) * 0.025;
    arc1.rotation.z += dt * 0.35;
    arc2.rotation.z -= dt * 0.25;
    orb1.rotation.z = Math.sin(t * 0.3) * 0.15;
    dust.rotation.y += dt * 0.08;
    dust.position.y = Math.sin(t * 0.5) * 0.12;

    renderer.render(scene, camera);

    stats.spinY = spinY;
    stats.frames++;
    stats.w = canvas.width;
    stats.h = canvas.height;
    stats.calls = renderer.info.render.calls;
    stats.triangles = renderer.info.render.triangles;
    stats.textures = renderer.info.memory.textures;

    rafId = requestAnimationFrame(frame);
  }

  function start() {
    if (!running && visible && !extPaused && !document.hidden) {
      running = true;
      last = performance.now();
      rafId = requestAnimationFrame(frame);
    }
  }

  window.__coin3dSetPaused = (p) => {
    extPaused = !!p;
    if (extPaused) stop();
    else start();
  };

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => {
      visible = es[0].isIntersecting;
      if (visible) start();
      else stop();
    }, { threshold: 0.02 }).observe(stage);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stop(); fallback(); });

  resize();
  stage.classList.add('coin3d-on');
  start();
}

try { init(); } catch (e) { console.warn('3D coin fallback', e); fallback(); }
