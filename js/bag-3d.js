/* bag-3d.js
   A small procedural WebGL scene: three premium Garnet paper shopping bags (garnet red and white).
   Three.js loads only when the stage nears the viewport and the renderer stops while it is off screen.
   Drag to turn the bags. Reduced motion: one still render, drag still works. The poster <img> is the fallback. */

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let libPromise = null;
const loadLib = () => (libPromise ||= import("../vendor/three/three-bag.min.js"));

const RED = "#c4133f", RED_DEEP = "#7a1535", PAPER = "#f7f5f2";

function webglOK() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

/* "Garnet." wordmark printed on the bag face (canvas texture) */
function faceTexture(T, bg, ink, dot, size = 1024) {
  const c = document.createElement("canvas");
  c.width = size; c.height = Math.round(size * 1.25);
  const g = c.getContext("2d");
  g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height);
  // faint paper grain
  for (let i = 0; i < 2600; i++) {
    g.fillStyle = `rgba(${ink === "#fff" ? "255,255,255" : "0,0,0"},${Math.random() * 0.025})`;
    g.fillRect(Math.random() * c.width, Math.random() * c.height, 2, 2);
  }
  g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `700 ${size * 0.2}px Poppins, system-ui, sans-serif`;
  const word = "Garnet";
  const w = g.measureText(word).width, d = g.measureText(".").width;
  const x0 = c.width / 2 - (w + d) / 2;
  g.textAlign = "left";
  g.fillStyle = ink; g.fillText(word, x0, c.height * 0.5);
  g.fillStyle = dot; g.fillText(".", x0 + w, c.height * 0.5);
  g.textAlign = "center";
  g.font = `600 ${size * 0.034}px Poppins, system-ui, sans-serif`;
  g.fillStyle = ink; g.globalAlpha = 0.7;
  g.fillText("A U T H O R I Z E D   D E A L E R", c.width / 2, c.height * 0.5 + size * 0.15);
  g.globalAlpha = 1;
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makeBag(T, { w, h, d, paper, ink, dot, ribbon, tex }) {
  const bag = new T.Group();
  const body = new T.Mesh(
    new T.RoundedBoxGeometry(w, h, d, 3, 0.025),
    [
      new T.MeshStandardMaterial({ color: paper, roughness: 0.85 }),
      new T.MeshStandardMaterial({ color: paper, roughness: 0.85 }),
      new T.MeshStandardMaterial({ color: paper, roughness: 0.9 }),
      new T.MeshStandardMaterial({ color: paper, roughness: 0.9 }),
      new T.MeshStandardMaterial({ map: tex, roughness: 0.78 }),
      new T.MeshStandardMaterial({ color: paper, roughness: 0.85 }),
    ],
  );
  body.position.y = h / 2;
  bag.add(body);

  // darker folded rim so the top reads as an open bag
  const rim = new T.Mesh(new T.BoxGeometry(w * 0.94, 0.012, d * 0.82), new T.MeshStandardMaterial({ color: "#14040a", roughness: 1 }));
  rim.position.y = h + 0.002;
  bag.add(rim);

  // twisted-paper / ribbon handles
  const mat = new T.MeshPhysicalMaterial({ color: ribbon, roughness: 0.4, sheen: 1, sheenRoughness: 0.4, sheenColor: new T.Color("#ffffff") });
  const hh = h * 0.34, hx = w * 0.2;
  [d * 0.2, -d * 0.2].forEach((z) => {
    const curve = new T.CatmullRomCurve3([
      new T.Vector3(-hx, h, z), new T.Vector3(-hx * 1.05, h + hh * 0.75, z), new T.Vector3(0, h + hh * 1.05, z),
      new T.Vector3(hx * 1.05, h + hh * 0.75, z), new T.Vector3(hx, h, z),
    ]);
    const tube = new T.Mesh(new T.TubeGeometry(curve, 28, 0.016, 8, false), mat);
    bag.add(tube);
  });
  return bag;
}

export function mountBag3D(host) {
  if (!host || !webglOK()) return;
  let live = null, visible = false, loading = false;

  async function start() {
    if (live || loading) return;
    loading = true;
    let T;
    try { T = await loadLib(); } catch { loading = false; return; }
    if (!visible) { loading = false; return; }
    try { await document.fonts?.load("700 64px Poppins"); } catch { /* font optional */ }

    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.85;
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.domElement.className = "bag3d__canvas";
    renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new T.Scene();
    const pmrem = new T.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new T.RoomEnvironment(), 0.04);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.5;
    pmrem.dispose();
    const key = new T.DirectionalLight(0xffe3ea, 1.5); key.position.set(-3, 5, 4);
    const rim = new T.DirectionalLight(0xff7aa0, 1.2); rim.position.set(4, 2, -3);
    scene.add(key, rim, new T.AmbientLight(0xffffff, 0.2));

    const camera = new T.PerspectiveCamera(30, 1, 0.1, 50);
    camera.position.set(0, 1.7, 8.6);
    camera.lookAt(0, 1.2, 0);

    const textures = [
      faceTexture(T, RED, "#fff", "#ffd1de"),
      faceTexture(T, PAPER, RED, RED),
      faceTexture(T, RED_DEEP, "#fff", "#ff8fb0"),
    ];
    const group = new T.Group();
    const a = makeBag(T, { w: 1.3, h: 1.65, d: 0.55, paper: RED, ribbon: "#ffffff", tex: textures[0] });
    a.position.set(-1.6, 0, 0.1); a.rotation.y = 0.38;
    const b = makeBag(T, { w: 1.55, h: 2.05, d: 0.62, paper: PAPER, ribbon: RED, tex: textures[1] });
    b.position.set(0.1, 0, 0.55); b.rotation.y = -0.12;
    const c = makeBag(T, { w: 1.05, h: 1.3, d: 0.46, paper: RED_DEEP, ribbon: "#ffffff", tex: textures[2] });
    c.position.set(1.75, 0, -0.1); c.rotation.y = -0.5;
    group.add(a, b, c);
    scene.add(group);

    // soft contact shadow (no shadow maps, cheap)
    const sc = document.createElement("canvas"); sc.width = sc.height = 256;
    const sg = sc.getContext("2d");
    const grd = sg.createRadialGradient(128, 128, 8, 128, 128, 128);
    grd.addColorStop(0, "rgba(0,0,0,0.65)"); grd.addColorStop(1, "rgba(0,0,0,0)");
    sg.fillStyle = grd; sg.fillRect(0, 0, 256, 256);
    const st = new T.CanvasTexture(sc);
    const shadow = new T.Mesh(new T.PlaneGeometry(6.2, 2.6), new T.MeshBasicMaterial({ map: st, transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.set(0, 0.002, 0.2);
    scene.add(shadow);

    host.appendChild(renderer.domElement);
    host.classList.add("is-live");

    let w = 0, h = 0, raf = 0, last = 0;
    let dragging = false, px = 0, vel = 0, yaw = 0;
    const resize = () => {
      const r = host.getBoundingClientRect();
      if (r.width === w && r.height === h) return;
      w = r.width; h = r.height;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w / h < 0.9 ? 11 : 8.6;
      camera.updateProjectionMatrix();
    };
    const draw = (t) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min((t - last) / 1000 || 0.016, 0.05); last = t;
      resize();
      if (!dragging) { vel *= 0.94; yaw += vel; }
      const sway = reduced.matches ? 0 : Math.sin(t / 1800) * 0.16;
      group.rotation.y = yaw + sway;
      a.position.y = reduced.matches ? 0 : Math.sin(t / 1300) * 0.03;
      b.position.y = reduced.matches ? 0 : Math.sin(t / 1500 + 1) * 0.03;
      c.position.y = reduced.matches ? 0 : Math.sin(t / 1100 + 2) * 0.03;
      renderer.render(scene, camera);
      if (!reduced.matches || dragging || Math.abs(vel) > 0.0005) raf = requestAnimationFrame(draw);
    };
    const kick = () => { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(draw); } };

    const down = (e) => { dragging = true; px = e.clientX; host.setPointerCapture?.(e.pointerId); host.classList.add("is-drag"); kick(); };
    const move = (e) => { if (!dragging) return; const dx = e.clientX - px; px = e.clientX; yaw += dx * 0.008; vel = dx * 0.002; kick(); };
    const up = () => { dragging = false; host.classList.remove("is-drag"); kick(); };
    host.addEventListener("pointerdown", down);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerup", up);
    host.addEventListener("pointercancel", up);

    live = {
      kick,
      stop() { cancelAnimationFrame(raf); raf = 0; },
      dispose() {
        this.stop();
        host.removeEventListener("pointerdown", down); host.removeEventListener("pointermove", move);
        host.removeEventListener("pointerup", up); host.removeEventListener("pointercancel", up);
        scene.traverse((o) => { o.geometry?.dispose(); (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m?.map?.dispose(); m?.dispose(); }); });
        textures.forEach((t) => t.dispose()); st.dispose(); env.dispose();
        renderer.dispose(); renderer.domElement.remove(); host.classList.remove("is-live");
      },
    };
    loading = false;
    kick();
  }

  if (!("IntersectionObserver" in window)) { visible = true; start(); return; }
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) { live ? live.kick() : start(); }
    else if (live) { live.stop(); }
  }, { rootMargin: "200px 0px" }).observe(host);
}
