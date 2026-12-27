/* device-3d.js
   Lazy WebGL viewer for a manufacturer GLB model (Galaxy S26 Ultra, published by Samsung for its
   product compare viewer). Three.js loads only when the stage nears the viewport; the renderer is
   disposed when it leaves. The <img> inside the stage is the fallback (no WebGL, load error).
   Reduced motion: no auto-rotation, a single still render, drag still allowed. */

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let libPromise = null;
const loadLib = () => (libPromise ||= import("../vendor/three/three-glb.min.js"));

function webglOK() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

export function mountDevice3D(host) {
  if (!host || !webglOK()) return;
  const src = host.dataset.model3d;
  let live = null, visible = false, loading = false;

  async function start() {
    if (live || loading) return;
    loading = true;
    let T;
    try { T = await loadLib(); } catch { loading = false; return; }
    if (!visible) { loading = false; return; }

    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.className = "d3__canvas";

    const scene = new T.Scene();
    const pmrem = new T.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new T.RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();
    const key = new T.DirectionalLight(0xffd3e0, 2.2); key.position.set(-3, 4, 5);
    const rim = new T.DirectionalLight(0x8fa8ff, 2.4); rim.position.set(4, 2, -4);
    scene.add(key, rim, new T.AmbientLight(0xffffff, 0.25));

    const camera = new T.PerspectiveCamera(30, 1, 0.01, 100);
    const draco = new T.DRACOLoader();
    draco.setDecoderPath("vendor/draco/");
    const loader = new T.GLTFLoader();
    loader.setDRACOLoader(draco);

    let gltf;
    try { gltf = await loader.loadAsync(src); } catch { renderer.dispose(); draco.dispose(); envRT.dispose(); loading = false; return; }
    draco.dispose();
    if (!visible) {
      gltf.scene.traverse((o) => { o.geometry?.dispose(); (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m?.dispose()); });
      envRT.dispose(); renderer.dispose(); loading = false; return;
    }

    const model = gltf.scene;
    const box = new T.Box3().setFromObject(model);
    const size = box.getSize(new T.Vector3());
    const center = box.getCenter(new T.Vector3());
    model.position.sub(center);
    const holder = new T.Group();
    holder.add(model);
    scene.add(holder);
    const maxDim = Math.max(size.x, size.y, size.z);
    const fitDist = (maxDim / 2) / Math.tan(T.MathUtils.degToRad(camera.fov / 2));
    camera.position.set(0, 0, fitDist * 1.25);
    camera.near = fitDist / 100; camera.far = fitDist * 10;
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();

    host.appendChild(renderer.domElement);
    const resize = () => {
      const r = host.getBoundingClientRect();
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / Math.max(1, r.height);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(() => { resize(); draw(); });
    ro.observe(host);

    let rotY = -0.55, rotX = 0.08, vel = reduced.matches ? 0 : 0.0035, drag = false, lx = 0, ly = 0, idle = 0;
    const down = (e) => { drag = true; lx = e.clientX; ly = e.clientY; renderer.domElement.setPointerCapture?.(e.pointerId); host.classList.add("is-drag"); };
    const move = (e) => {
      if (!drag) return;
      rotY += (e.clientX - lx) * 0.008; rotX = Math.max(-0.6, Math.min(0.6, rotX + (e.clientY - ly) * 0.005));
      lx = e.clientX; ly = e.clientY; idle = 0; draw();
    };
    const up = () => { drag = false; host.classList.remove("is-drag"); };
    renderer.domElement.addEventListener("pointerdown", down);
    renderer.domElement.addEventListener("pointermove", move);
    renderer.domElement.addEventListener("pointerup", up);
    renderer.domElement.addEventListener("pointercancel", up);

    function draw() {
      holder.rotation.set(rotX, rotY, 0);
      renderer.render(scene, camera);
    }
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!drag) { idle++; if (idle > 90) rotY += vel; }
      draw();
    };
    const play = () => { if (!raf && !reduced.matches && visible && !document.hidden) loop(); };
    const pause = () => { cancelAnimationFrame(raf); raf = 0; };
    const onVis = () => (document.hidden ? pause() : play());
    document.addEventListener("visibilitychange", onVis);

    function cleanup() {
      pause();
      document.removeEventListener("visibilitychange", onVis);
      ro.disconnect();
      scene.traverse((o) => {
        o.geometry?.dispose();
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach((m) => { Object.values(m).forEach((v) => v?.isTexture && v.dispose()); m.dispose(); });
      });
      envRT.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      host.classList.remove("is-live");
    }

    draw();
    host.classList.add("is-live");
    play();
    live = { play, pause, cleanup };
    loading = false;
  }

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) { start(); live?.play(); }
    else if (live) { live.cleanup(); live = null; }
  }, { rootMargin: "200px 0px" }).observe(host);
}
