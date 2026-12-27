/* pages.js: page controllers (home, brand pages, about) */
import { BRANDS, MODELS, TYPES, ofBrand, imgTag } from "./data.js";
import { renderModels } from "./models.js";
import { STORE } from "./config.js";
import { icon } from "./icons.js";
import { mountOS, mountMacs } from "./blocks.js";
import { initPause, initReveals, initMarquees, initStory } from "./animations.js";
import { mountDevice3D } from "./device-3d.js";
import { mountEnquiry, mountAppointment } from "./components.js";
import { mountBag3D } from "./bag-3d.js";
import { mountCases3D } from "./case-3d.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = (el, s) => { if (el) el.innerHTML = s; };
const motionOK = document.documentElement.classList.contains("motion-ok");

/* <div data-img="folder/name" data-alt="…" data-sizes="…" data-eager> gets a responsive <img> */
function hydrateImages(root = document) {
  $$("[data-img]", root).forEach((el) => {
    if (el.querySelector(":scope > img")) return;
    el.insertAdjacentHTML("afterbegin", imgTag(el.dataset.img, el.dataset.alt || "", { sizes: el.dataset.sizes || "100vw", loading: el.hasAttribute("data-eager") ? "eager" : "lazy", fetchpriority: el.hasAttribute("data-eager") ? "high" : undefined }));
  });
}

/* ======================================================================= HOME */
function spotlight() {
  const win = $(".spot-window");
  if (!win) return;
  const slides = $$(".spot-slide", win), tabs = $$(".spot-tab", win);
  const DUR = 6000;
  let cur = 0, timer = 0, paused = false;
  win.style.setProperty("--dur", `${DUR}ms`);
  const go = (i) => {
    cur = i;
    slides.forEach((s, k) => { s.classList.toggle("is-on", k === i); s.setAttribute("aria-hidden", String(k !== i)); s.querySelectorAll("button").forEach((b) => (b.tabIndex = k === i ? 0 : -1)); });
    tabs.forEach((t, k) => { t.setAttribute("aria-selected", String(k === i)); const bar = t.querySelector("i"); if (bar) { bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; } });
  };
  const next = () => go((cur + 1) % slides.length);
  const start = () => { if (!motionOK || timer) return; timer = setInterval(() => { if (!paused && !document.hidden) next(); }, DUR); };
  const setPaused = (v) => { paused = v; tabs.forEach((t) => t.classList.toggle("is-paused", v)); };
  tabs.forEach((t, i) => t.addEventListener("click", () => { clearInterval(timer); timer = 0; go(i); start(); }));
  win.addEventListener("pointerenter", () => setPaused(true));
  win.addEventListener("pointerleave", () => setPaused(false));
  win.addEventListener("focusin", () => setPaused(true));
  win.addEventListener("focusout", () => setPaused(false));
  if (!motionOK) tabs.forEach((t) => t.classList.add("is-paused"));
  go(0); start();
}

function gridlights() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  $$("[data-gridlight]").forEach((sec) => {
    let raf = 0, ex = 0, ey = 0;
    sec.addEventListener("pointermove", (e) => {
      ex = e.clientX; ey = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = sec.getBoundingClientRect();
        sec.style.setProperty("--mx", `${ex - r.left}px`);
        sec.style.setProperty("--my", `${ey - r.top}px`);
      });
    }, { passive: true });
    sec.addEventListener("pointerenter", () => sec.classList.add("is-pointer"));
    sec.addEventListener("pointerleave", () => sec.classList.remove("is-pointer"));
  });
}

function pillbar() {
  const bar = $("#pillbar");
  if (!bar) return;
  const links = $$("a[data-spy]", bar);
  const targets = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  const hero = $(".hx");
  let ticking = false;
  const update = () => {
    ticking = false;
    bar.classList.toggle("is-on", hero.getBoundingClientRect().bottom < 80 && $("#visit").getBoundingClientRect().top > innerHeight * 0.4);
    const mid = innerHeight * 0.35;
    let active = null;
    targets.forEach((t) => { if (t.getBoundingClientRect().top <= mid) active = t; });
    links.forEach((a) => {
      const on = active && a.getAttribute("href") === "#" + active.id;
      a.classList.toggle("is-active", !!on);
      if (on && bar.classList.contains("is-on")) {
        const inner = a.parentElement, l = a.offsetLeft, w = a.offsetWidth;
        if (l < inner.scrollLeft || l + w > inner.scrollLeft + inner.clientWidth) inner.scrollTo({ left: l - 16, behavior: "smooth" });
      }
    });
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

function home() {
  html($("#marqueeTrack"), MODELS.map((m) => `<button type="button" class="marquee__item" data-model="${m.id}"><b>${BRANDS[m.brand].name}</b> ${m.name.replace(BRANDS[m.brand].name + " ", "")}</button>`).join(""));

  /* Range with device-type filter */
  const grid = $("#rangeGrid");
  html($("#rangeChips"), TYPES.map((t, i) => `<button class="chip" type="button" data-type="${t.id}" aria-pressed="${i === 0}">${t.label}</button>`).join(""));
  const draw = (type) => { renderModels(grid, MODELS.filter((m) => type === "all" || m.type === type)); initReveals(grid.parentElement); };
  draw("all");
  $("#rangeChips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    $$(".chip", $("#rangeChips")).forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
    draw(b.dataset.type);
  });

  const info = [["pin", "Address", STORE.address], ["clock", "Opening hours", STORE.hours], ["headset", "Phone", STORE.phone], ["mail", "Email", STORE.email]];
  html($("#visitInfo"), info.map(([ic, label, v]) => `<div class="vinfo">${icon(ic)}<div><small>${label}</small><b>${v || "Shared when you enquire"}</b></div></div>`).join(""));
  mountEnquiry($("#visitForm"), "", { inline: true });

  spotlight();
  gridlights();
  pillbar();
  initStory();
  initMarquees();
  mountDevice3D($("[data-model3d]"));
  mountBag3D($("[data-bag3d]"));
}

/* ============================================================== BRAND PAGES */
function brand(id) {
  $$("[data-macs]").forEach(mountMacs);
  renderModels($("#lineup"), ofBrand(id));
  initMarquees();
}

export function initPage(name) {
  $$("[data-os]").forEach(mountOS);
  $$("[data-appointment]").forEach(mountAppointment);
  hydrateImages();
  if (name === "home") home();
  else if (BRANDS[name]) brand(name);
  else if (name === "accessories") { mountCases3D($("[data-case3d]")); initMarquees(); }
  hydrateImages();
  initReveals();
  initPause();
}
