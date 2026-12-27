/* case-3d.js
   Procedural WebGL scene of five Garnet back covers (three reds, midnight blue, black) with the Garnet wordmark.
   Three.js loads only near the viewport and rendering stops off screen. Drag to spin, swatches pick a colour.
   Reduced motion: still render, drag still works. The poster <img> is the no-WebGL fallback. */

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let libPromise = null;
const loadLib = () => (libPromise ||= import("../vendor/three/three-bag.min.js"));

export const CASES = [
  { id: "garnet-red", name: "Garnet Red", hex: "#d4174f" },
  { id: "scarlet", name: "Scarlet", hex: "#ee2a35" },
  { id: "ruby", name: "Ruby", hex: "#a3122f" },
  { id: "burgundy", name: "Burgundy", hex: "#5c0f26" },
  { id: "baby-pink", name: "Baby Pink", hex: "#f7b9cb", light: true },
  { id: "blush", name: "Blush Rose", hex: "#e98aa6", light: true },
  { id: "midnight", name: "Midnight Blue", hex: "#12255e" },
  { id: "black", name: "Onyx Black", hex: "#0c0c12" },
];

function webglOK() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

function logoTexture(T, light) {
  const c = document.createElement("canvas"); c.width = 768; c.height = 288;
  const g = c.getContext("2d");
  g.textBaseline = "middle"; g.font = "700 150px Poppins, system-ui, sans-serif";
  const w = g.measureText("Garnet").width, d = g.measureText(".").width, x = (c.width - w - d) / 2, y = c.height / 2;
  g.shadowColor = light ? "transparent" : "rgba(0,0,0,0.4)"; g.shadowBlur = 6; g.shadowOffsetY = 3;
  g.fillStyle = light ? "#3a0d1c" : "#ffffff"; g.fillText("Garnet", x, y);
  g.shadowColor = "transparent"; g.fillStyle = light ? "#d4174f" : "#ff3d71"; g.fillText(".", x + w, y);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

function roundRect(T, Cls, w, h, r) {
  const s = new Cls(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/* A back cover only: a plate with a camera cut-out and a raised rim. No phone inside. */
function makeCase(T, c) {
  const W = 1.5, H = 3.1, R = 0.2, PLATE = 0.06, RIM = 0.14, WALL = 0.07;
  const g = new T.Group();
  const mat = new T.MeshPhysicalMaterial({ color: c.hex, roughness: c.light ? 0.5 : 0.4, metalness: 0.02, clearcoat: 0.45, clearcoatRoughness: 0.4, side: T.DoubleSide });

  const plate = roundRect(T, T.Shape, W, H, R);
  const hp = new T.Path(); const pts = roundRect(T, T.Path, 0.74, 0.82, 0.14).getPoints(8).map((p) => p.clone().add({ x: -0.34, y: H / 2 - 0.62, isVector2: true }));
  hp.setFromPoints(pts); plate.holes.push(hp);
  const plateGeo = new T.ExtrudeGeometry(plate, { depth: PLATE, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3, curveSegments: 10 });
  const body = new T.Mesh(plateGeo, mat); g.add(body);

  const ring = roundRect(T, T.Shape, W, H, R);
  const inner = roundRect(T, T.Path, W - WALL * 2, H - WALL * 2, R - WALL * 0.6);
  const ip = new T.Path(); ip.setFromPoints(inner.getPoints(8)); ring.holes.push(ip);
  const rim = new T.Mesh(new T.ExtrudeGeometry(ring, { depth: RIM, bevelEnabled: false, curveSegments: 10 }), mat);
  rim.position.z = -RIM; g.add(rim);

  // small camera-ring trim around the cut-out
  const trimShape = roundRect(T, T.Shape, 0.84, 0.92, 0.18);
  const th = new T.Path(); th.setFromPoints(roundRect(T, T.Path, 0.74, 0.82, 0.14).getPoints(8)); trimShape.holes.push(th);
  const trim = new T.Mesh(new T.ExtrudeGeometry(trimShape, { depth: 0.03, bevelEnabled: false, curveSegments: 8 }), new T.MeshStandardMaterial({ color: c.light ? "#ffffff" : "#ffffff", roughness: 0.35, metalness: 0.6, opacity: 0.9, transparent: true }));
  trim.position.set(-0.34, H / 2 - 0.62, PLATE + 0.02); g.add(trim);

  // small Garnet wordmark, bottom centre
  const logo = new T.Mesh(new T.PlaneGeometry(0.62, 0.23), new T.MeshBasicMaterial({ map: logoTexture(T, !!c.light), transparent: true, depthWrite: false }));
  logo.position.set(0, -H / 2 + 0.34, PLATE + 0.026); g.add(logo);
  g.position.z = -PLATE / 2;
  return g;
}

export function mountCases3D(host) {
  if (!host || !webglOK()) return;
  const swatches = [...document.querySelectorAll("[data-case-pick]")];
  const label = document.querySelector("[data-case-name]");
  let live = null, visible = false, loading = false, selected = 0;

  const select = (i) => {
    selected = i;
    swatches.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
    if (label) label.textContent = CASES[i].name;
    live?.kick();
  };
  swatches.forEach((b, i) => b.addEventListener("click", () => select(i)));
  select(0);

  async function start() {
    if (live || loading) return;
    loading = true;
    let T;
    try { T = await loadLib(); } catch { loading = false; return; }
    if (!visible) { loading = false; return; }
    try { await document.fonts?.load("700 64px Poppins"); } catch { /* optional */ }

    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.72;
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.domElement.className = "case3d__canvas"; renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new T.Scene();
    const pmrem = new T.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new T.RoomEnvironment(), 0.04);
    scene.environment = env.texture; scene.environmentIntensity = 0.4; pmrem.dispose();
    const key = new T.DirectionalLight(0xffe6ec, 1.8); key.position.set(-3, 5, 6);
    const rim = new T.DirectionalLight(0xff6f9a, 1.6); rim.position.set(5, 2, -3);
    scene.add(key, rim, new T.AmbientLight(0xffffff, 0.25));

    const camera = new T.PerspectiveCamera(30, 1, 0.1, 60);
    const items = CASES.map((c) => { const m = makeCase(T, c); scene.add(m); return m; });

    host.appendChild(renderer.domElement); host.classList.add("is-live");

    let w = 0, h = 0, raf = 0, last = 0, yaw = 0, vel = 0, dragging = false, px = 0;
    const cur = items.map(() => ({ x: 0, s: 1, z: 0 }));
    const resize = () => {
      const r = host.getBoundingClientRect();
      if (r.width === w && r.height === h) return;
      w = r.width; h = r.height; renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const span = w / h < 1 ? 4.6 : 10.2;
      camera.position.set(0, 0.1, Math.max(11, span / (2 * Math.tan(Math.PI / 12) * camera.aspect)));
      camera.updateProjectionMatrix();
    };
    const draw = (t) => {
      raf = 0;
      if (!visible || document.hidden) return;
      resize();
      if (!dragging) { vel *= 0.93; yaw += vel; }
      const narrow = w / h < 1;
      let moving = Math.abs(vel) > 0.0004 || dragging;
      items.forEach((m, i) => {
        let rel = i - selected; const N = items.length; if (rel > N / 2) rel -= N; if (rel < -N / 2) rel += N;
        const tx = rel * (narrow ? 2.1 : 1.95);
        const ts = rel === 0 ? 1.15 : 0.88 - Math.min(Math.abs(rel), 3) * 0.05, tz = rel === 0 ? 1.3 : 0;
        const c = cur[i];
        c.x += (tx - c.x) * 0.12; c.s += (ts - c.s) * 0.12; c.z += (tz - c.z) * 0.12;
        if (Math.abs(tx - c.x) > 0.003 || Math.abs(ts - c.s) > 0.003) moving = true;
        m.position.set(c.x, 0, c.z); m.scale.setScalar(c.s);
        m.visible = Math.abs(c.x) < (narrow ? 3.2 : 4.6);
        const sway = reduced.matches ? 0 : Math.sin(t / 1600 + i) * 0.1;
        m.rotation.y = -0.28 + sway + (rel === 0 ? yaw : yaw * 0.4);
        m.rotation.x = reduced.matches ? 0 : Math.sin(t / 2000 + i * 2) * 0.03;
      });
      renderer.render(scene, camera);
      if (!reduced.matches || moving) raf = requestAnimationFrame(draw);
    };
    const kick = () => { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(draw); } };
    const down = (e) => { dragging = true; px = e.clientX; host.setPointerCapture?.(e.pointerId); host.classList.add("is-drag"); kick(); };
    const move = (e) => { if (!dragging) return; const dx = e.clientX - px; px = e.clientX; yaw += dx * 0.01; vel = dx * 0.0025; kick(); };
    const up = () => { dragging = false; host.classList.remove("is-drag"); kick(); };
    host.addEventListener("pointerdown", down); host.addEventListener("pointermove", move);
    host.addEventListener("pointerup", up); host.addEventListener("pointercancel", up);

    live = {
      kick,
      stop() { cancelAnimationFrame(raf); raf = 0; },
    };
    loading = false;
    kick();
  }

  if (!("IntersectionObserver" in window)) { visible = true; start(); return; }
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) { live ? live.kick() : start(); } else live?.stop();
  }, { rootMargin: "200px 0px" }).observe(host);
}
