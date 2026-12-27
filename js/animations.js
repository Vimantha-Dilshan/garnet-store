/* animations.js: scroll reveals, scroll-driven story stage, marquees, pointer parallax */
const motionOK = document.documentElement.classList.contains("motion-ok");

export function initReveals(root = document) {
  const targets = [...root.querySelectorAll("[data-reveal],[data-reveal-kids],[data-lines],.zoom-in")].filter((el) => !el.dataset.rv);
  targets.forEach((el) => {
    el.dataset.rv = "1";
    if (el.hasAttribute("data-reveal-kids")) [...el.children].forEach((c, i) => c.style.setProperty("--k", Math.min(i, 8)));
    if (el.hasAttribute("data-lines")) el.querySelectorAll(".line").forEach((l, i) => l.style.setProperty("--l", i));
  });
  if (!motionOK || !("IntersectionObserver" in window)) { targets.forEach((t) => t.classList.add("in")); return; }
  /* Once the entrance has played, drop the reveal attribute. Its rules out-rank a card's own hover transform
     and add a transition delay, which made hovers lag. */
  const settle = (el) => setTimeout(() => {
    el.removeAttribute("data-reveal"); el.removeAttribute("data-reveal-kids");
  }, 1900);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); settle(e.target); } });
  }, { threshold: 0, rootMargin: "0px 0px -12% 0px" });
  targets.forEach((t) => io.observe(t));
}

/* Scroll-driven story: progress 0..1 across a pinned section chooses the active scene */
export function initStory(onScene) {
  const sec = document.querySelector("[data-story]");
  if (!sec) return;
  const imgs = [...sec.querySelectorAll(".simg")];
  const steps = [...sec.querySelectorAll("[data-step]")];
  const pinned = () => getComputedStyle(sec.querySelector(".story__pin")).position === "sticky";
  let current = -1;
  const set = (i) => {
    if (i === current) return;
    current = i;
    imgs.forEach((im, k) => im.classList.toggle("is-on", k === i));
    steps.forEach((s, k) => s.classList.toggle("lit", k <= i));
    onScene?.(i);
  };
  const update = () => {
    if (!pinned()) { set(0); sec.style.setProperty("--p", "1"); return; }
    const r = sec.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    sec.style.setProperty("--p", p.toFixed(3));
    set(Math.min(imgs.length - 1, Math.floor(p * imgs.length * 0.999)));
  };
  let ticking = false;
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { update(); ticking = false; }); } }, { passive: true });
  addEventListener("resize", update);
  update();
}

/* Duplicate marquee tracks for a seamless loop */
export function initMarquees() {
  document.querySelectorAll("[data-marquee]").forEach((m) => {
    const track = m.querySelector(".marquee__track");
    if (!track || track.dataset.ready) return;
    const clone = track.cloneNode(true);
    [...clone.children].forEach((c) => { c.setAttribute("aria-hidden", "true"); c.setAttribute("tabindex", "-1"); });
    track.append(...clone.children);
    track.dataset.ready = "1";
  });
}


/* Pause CSS animations in sections that are off screen, so only visible motion costs frame time */
export function initPause() {
  if (!motionOK || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle("is-off", !e.isIntersecting));
  }, { rootMargin: "120px 0px" });
  document.querySelectorAll("main > section, main > aside, .site-footer").forEach((el) => io.observe(el));
}
