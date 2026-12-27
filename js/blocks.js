/* blocks.js: reusable page blocks injected into placeholders (operating systems, Mac line-up). */
import { icon } from "./icons.js";
import { imgTag } from "./data.js";

const arrow = icon("arrow");

const OS = {
  apple: {
    cls: "oscard--ios", brand: "Apple · on iPhone", name: "iOS", href: "apple.html#ios",
    img: "apple/apple-18pro-colors", alt: "iPhone 18 Pro in its colour finishes",
    line: "The software behind iPhone. Fluid, private and made to work with every Apple device you own.",
    feats: ["Apple Intelligence built in", "Continuity with Mac, iPad, Apple Watch and AirPods", "Privacy and security by design", "iMessage, FaceTime and iCloud"],
    on: ["iPhone 18 Pro", "iPhone Duo", "iPhone 17"],
  },
  samsung: {
    cls: "oscard--oneui", brand: "Samsung · on Galaxy", name: "One UI", href: "samsung.html#oneui",
    img: "samsung/samsung-galaxy-s26-ultra", alt: "Galaxy S26 Ultra camera module in Cobalt Violet",
    line: "Samsung's Android experience, shaped for big screens, foldables and the whole Galaxy family.",
    feats: ["Galaxy AI features", "Samsung Knox security", "Flex mode and multitasking on foldables", "Works with Galaxy Watch, Buds, Tab and Book"],
    on: ["Galaxy S26 Ultra", "Z Fold8 Ultra", "Z Flip8"],
  },
  xiaomi: {
    cls: "oscard--hyperos", brand: "Xiaomi · on Xiaomi", name: "HyperOS", href: "xiaomi.html#hyperos",
    img: "xiaomi/xiaomi-18-pro-max-dark", alt: "Xiaomi 18 Pro Max in a dark scene",
    line: "Xiaomi's own operating system, built to connect your phone, Pad, watch and more.",
    feats: ["Xiaomi HyperConnect across your devices", "Smooth, responsive everyday performance", "Powers Xiaomi phones, Pad and wearables"],
    on: ["Xiaomi 18 Pro", "MIX Flip", "Pad 8 Pro"],
  },
  google: {
    cls: "oscard--android", brand: "Google · on Pixel", name: "Android", href: "google.html#android",
    img: "google/google-pixel-11", alt: "Google Pixel 11 camera bar",
    line: "The pure Android experience on Pixel. Clean, fast and secure, with Gemini built in and 7 years of OS and security updates (Google).",
    feats: ["Pure Android, as Google designed it", "Gemini built in", "7 years of OS and security updates", "Titan M3 security chip"],
    on: ["Pixel 11", "Pixel 11 Pro", "Pixel 11 Pro Fold"],
  },
};

function card(o, i, wide) {
  return `<article class="oscard ${o.cls}" data-reveal style="--i:${i}">
    <div class="oscard__media">${imgTag(o.img, o.alt, { sizes: wide ? "(max-width: 991px) 92vw, 48vw" : "(max-width: 767px) 92vw, 32vw" })}</div>
    <div class="oscard__body">
      <span class="oscard__brand">${o.brand}</span>
      <h3 class="oscard__name">${o.name}</h3>
      <p class="oscard__line">${o.line}</p>
      <ul class="oscard__feats">${o.feats.map((f) => `<li>${f}</li>`).join("")}</ul>
      <div class="oscard__on" aria-label="Runs on">${o.on.map((d) => `<span>${d}</span>`).join("")}</div>
    </div></article>`;
}

function row(o, i) {
  return `<article class="osrow ${o.cls.replace("oscard", "osrow")}" data-reveal>
    <div class="osrow__txt">
      <span class="osrow__brand">${o.brand}</span>
      <h3 class="osrow__name" aria-label="${o.name}">${o.name}</h3>
      <p class="osrow__line">${o.line}</p>
      <a class="osrow__link" href="${o.href}">Explore ${o.name} ${arrow}</a>
    </div>
    <figure class="osrow__img">${imgTag(o.img, o.alt, { sizes: "(max-width: 991px) 92vw, 52vw" })}</figure></article>`;
}

/* <div data-os="all|apple|samsung|xiaomi"></div> */
export function mountOS(host) {
  const which = host.dataset.os || "all";
  const one = which !== "all" && OS[which];
  const o = one ? OS[which] : null;
  host.className = `osx${one ? " osx--one" : ""}`;
  host.id = host.id || "os";
  host.setAttribute("aria-labelledby", "osTitle");
  host.innerHTML = `
    <span class="os-glow os-glow--a" aria-hidden="true"></span><span class="os-glow os-glow--b" aria-hidden="true"></span>
    <div class="wrap">
      <div class="osx__head">
        <p class="ph__eyebrow" data-reveal><span class="ph__brand">${one ? `${o.name} on ${o.brand.split(" · ")[0]}` : "iOS · One UI · HyperOS · Android"}</span></p>
        <h2 class="h-mega" id="osTitle" data-lines style="font-size:clamp(2.6rem,1rem + 5.6vw,6rem)"><span class="line" style="--l:0"><span>${one ? `Meet ${o.name}.` : "Great hardware."}</span></span><span class="line" style="--l:1"><span class="grad-text">${one ? "Software you will love." : "Smarter software."}</span></span></h2>
        <p class="lead" data-reveal>${one ? "Every device we sell ships with the maker's own software. Here is what it brings to your day." : "Every brand has its own operating system. Ask us to show you iOS on iPhone, One UI on Galaxy, HyperOS on Xiaomi and pure Android on Pixel, side by side."}</p>
      </div>
      ${one ? `<div class="osx__cards" data-reveal-kids>${card(o, 0, true)}</div>` : `<div class="osx__rows">${Object.values(OS).map(row).join("")}</div>`}
      <p class="osx__note">Features vary by device, model and region. iOS is a trademark of Cisco in the U.S. and other countries and is used under licence by Apple. One UI and Galaxy AI are trademarks of Samsung. HyperOS is a trademark of Xiaomi. Android, Pixel and Gemini are trademarks of Google LLC.</p>
    </div>`;
}

/* Mac line-up for the Apple page */
const MACS = [
  { id: "macbook-neo", small: "MacBook Neo", name: "Neo", p: "The most accessible Mac. A18 Pro in four bright finishes.", chip: "A18 Pro · 13-inch", img: "apple/apple-macbook-neo-colors", alt: "MacBook Neo in several colours", light: true },
  { id: "macbook-air", small: "MacBook Air", name: "Air", p: "Thin, light and powered by Apple M5 in 13-inch and 15-inch.", chip: "Apple M5 · 13 and 15-inch", img: "apple/apple-macbook-air", alt: "MacBook Air with its display on", light: true },
  { id: "macbook-pro", small: "MacBook Pro", name: "Pro", p: "For the heaviest work. M5 Pro and M5 Max, in Space Black and Silver.", chip: "M5 Pro · M5 Max", img: "apple/apple-macbook-pro", alt: "MacBook Pro in Space Black and Silver", light: false },
];

export function mountMacs(host) {
  host.innerHTML = MACS.map((m, i) => `<button type="button" class="mac${m.light ? " mac--light" : ""}" data-model="${m.id}" data-reveal style="--i:${i}">
    <span class="mac__media">${imgTag(m.img, m.alt, { sizes: "(max-width: 767px) 92vw, 32vw" })}</span>
    <span class="mac__body"><small>${m.small}</small><h3>${m.name}</h3><p>${m.p}</p><span class="mac__chip">${m.chip}</span></span></button>`).join("");
}
