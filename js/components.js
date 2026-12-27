/* components.js: shared site chrome (header, footer, modals) and global interactions */
import { icon } from "./icons.js";
import { BRANDS, byId, imgTag } from "./data.js";
import { STORE } from "./config.js";
import { detailHTML, enquiryHTML, esc } from "./models.js";

const NAV = [
  ["index.html", "Home", "home"],
  ["apple.html", "Apple", "apple"],
  ["samsung.html", "Samsung", "samsung"],
  ["xiaomi.html", "Xiaomi", "xiaomi"],
  ["google.html", "Google", "google"],
  ["accessories.html", "Accessories", "accessories"],
  ["about.html", "About", "about"],
];
const page = document.body.dataset.page || "home";

const brandHTML = `<a class="brand" href="index.html" aria-label="Garnet, authorized dealer"><span class="brand__word">Garnet<b>.</b></span> <small>authorized dealer</small></a>`;

const headerHTML = () => `
  <div class="topbar band-ink"><div class="wrap topbar__in"><span><b>Authorized dealer</b> for Apple, Samsung, Xiaomi and Google<span class="d-lg d-none d-lg-inline"> · Genuine, brand-new products</span></span><button type="button" data-enquire="">Enquire in store</button></div></div>
  <header class="site-header" id="siteHeader">
    <div class="wrap site-header__in">
      ${brandHTML}
      <nav class="nav" aria-label="Primary">${NAV.map(([h, l, k]) => `<a href="${h}"${k === page ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav>
      <div class="hdr-actions">
        <button type="button" class="btn-g btn-g--sm hdr-cta" data-enquire="">Enquire</button>
        <button class="icon-btn menu-toggle" type="button" data-open="mobileNav" aria-label="Open menu">${icon("menu")}</button>
      </div>
    </div>
  </header>`;

const mobileNavHTML = () => `
  <div class="offcanvas offcanvas-start mnav" tabindex="-1" id="mobileNav" aria-label="Menu">
    <div class="offcanvas-header">${brandHTML}<button type="button" class="btn-close-g" data-bs-dismiss="offcanvas" aria-label="Close menu">${icon("close")}</button></div>
    <div class="offcanvas-body">
      ${NAV.map(([h, l, k]) => `<a class="mnav__link" href="${h}"${k === page ? ' aria-current="page"' : ""}>${l}${icon("arrow")}</a>`).join("")}
      <button type="button" class="btn-g mt-4" data-enquire="" data-bs-dismiss="offcanvas">Enquire in store</button>
      <span class="demo-note d-block mt-auto pt-4">Authorized dealer for Apple, Samsung, Xiaomi and Google.</span>
    </div>
  </div>`;

const contactLines = () => [
  STORE.address && `<li>${icon("pin")} ${esc(STORE.address)}</li>`,
  STORE.phone && `<li>${icon("headset")} <a href="tel:${esc(STORE.phone.replace(/\s/g, ""))}">${esc(STORE.phone)}</a></li>`,
  STORE.email && `<li>${icon("mail")} <a href="mailto:${esc(STORE.email)}">${esc(STORE.email)}</a></li>`,
  STORE.hours && `<li>${icon("clock")} ${esc(STORE.hours)}</li>`,
].filter(Boolean).join("");

const footerHTML = () => `
  <footer class="site-footer band-ink">
    <div class="mesh" aria-hidden="true"><span class="b1"></span><span class="b3"></span></div>
    <span class="ft-glow" aria-hidden="true"></span>
    <div class="wrap above">
      ${document.body.dataset.page === "home" ? "" : `<div class="ft-cta"><div><h2>Come and see it in person.</h2><p>Hold the device, compare the cameras and ask us anything. We are an authorized dealer for Apple, Samsung, Xiaomi and Google.</p></div><div class="ft-cta__btns"><button type="button" class="btn-g btn-g--light" data-enquire="">Enquire in store ${icon("arrow")}</button><a class="btn-o" href="index.html#visit">Visit us</a></div></div>`}
      <div class="footer-grid">
        <div class="stack">
          ${brandHTML}
          <p class="muted" style="max-width:40ch">Garnet Tech Store is an authorized dealer for Apple, Samsung, Xiaomi and Google. Genuine products, expert advice.</p>
          ${contactLines() ? `<ul class="contact-list">${contactLines()}</ul>` : ""}
          <button type="button" class="btn-g btn-g--sm" data-enquire="">Enquire in store</button>
        </div>
        <div><h3>Apple</h3><ul><li><a href="apple.html">iPhone</a></li><li><a href="apple.html#mac">MacBook Air and Pro</a></li><li><a href="apple.html#ipad">iPad</a></li></ul></div>
        <div><h3>Samsung</h3><ul><li><a href="samsung.html">Galaxy S</a></li><li><a href="samsung.html#foldables">Z Fold and Flip</a></li><li><a href="samsung.html#book">Galaxy Book</a></li></ul></div>
        <div><h3>Xiaomi</h3><ul><li><a href="xiaomi.html">Xiaomi 18 and 17</a></li><li><a href="xiaomi.html#flip">MIX Flip foldable</a></li><li><a href="xiaomi.html#pad">Xiaomi Pad</a></li></ul></div>
        <div><h3>Google</h3><ul><li><a href="google.html">Pixel 11 and 11 Pro</a></li><li><a href="google.html#fold">Pixel 11 Pro Fold</a></li><li><a href="google.html#laptops">Googlebook and Chromebook</a></li><li><a href="google.html#wear">Watch and Buds</a></li></ul></div>
        <div><h3>Accessories</h3><ul><li><a href="accessories.html#ugreen">UGreen</a></li><li><a href="accessories.html#baseus">Baseus</a></li><li><a href="accessories.html#anker">Anker</a></li><li><a href="accessories.html#garnet">Garnet covers</a></li></ul></div>
        <div><h3>Software</h3><ul><li><a href="apple.html#ios">iOS</a></li><li><a href="samsung.html#oneui">One UI</a></li><li><a href="xiaomi.html#hyperos">HyperOS</a></li><li><a href="google.html#android">Pure Android</a></li></ul></div>
      </div>
      <p class="footer-word" aria-hidden="true">Garnet</p>
      <div class="footer-base"><span>© <span id="yr">2026</span> Garnet Tech Store. Apple, Samsung, Xiaomi, Google and product names are trademarks of their owners.</span><span><a href="about.html#credits">Image credits</a> · <a href="about.html#faq">Questions</a></span></div>
    </div>
  </footer>`;

const bs = () => window.bootstrap;
const openModal = (id) => { const el = document.getElementById(id); if (el && bs()) bs().Modal.getOrCreateInstance(el).show(); return el; };

export function mountEnquiry(host, modelId = "", { inline = false } = {}) {
  host.innerHTML = enquiryHTML(modelId);
  const form = host.querySelector("form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const name = String(f.get("name") || "").trim();
    const contact = String(f.get("contact") || "").trim();
    const fields = { enqName: [name.length >= 2, "Please enter your name."], enqContact: [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact) || /^[+\d][\d\s()-]{6,}$/.test(contact), "Enter a valid email address or phone number."] };
    let first = null;
    for (const [id, [ok, msg]] of Object.entries(fields)) {
      const input = form.querySelector("#" + id);
      input.setAttribute("aria-invalid", String(!ok));
      form.querySelector(`[data-for="${id}"]`).textContent = ok ? "" : msg;
      if (!ok && !first) first = input;
    }
    if (first) { first.focus(); return; }
    const m = byId(String(f.get("model") || ""));
    const text = `Enquiry from ${name} (${contact})${m ? ` about ${m.name}` : ""}.${f.get("msg") ? "\n\n" + f.get("msg") : ""}`;
    try {
      const all = JSON.parse(localStorage.getItem("garnet.enquiries.v1") || "[]");
      all.push({ at: new Date().toISOString(), name, contact, model: m?.id || "", msg: String(f.get("msg") || "") });
      localStorage.setItem("garnet.enquiries.v1", JSON.stringify(all.slice(-20)));
    } catch { /* storage unavailable */ }
    if (STORE.email) { location.href = `mailto:${STORE.email}?subject=${encodeURIComponent("Enquiry" + (m ? `: ${m.name}` : ""))}&body=${encodeURIComponent(text)}`; }
    form.reset();
    const done = () => showReceipt({ kind: "enquiry", name, contact, rows: [["Device", m ? m.name : "Not sure yet"], ["Message", String(f.get("msg") || "").trim() || "No message"]] });
    const modal = host.closest(".modal");
    if (modal && bs()) { modal.addEventListener("hidden.bs.modal", done, { once: true }); bs().Modal.getInstance(modal)?.hide(); } else done();
  });
}

export function mountAppointment(host) {
  const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  const min = today.toISOString().slice(0, 10);
  const slots = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];
  const brands = Object.values(BRANDS).map((b) => `<option>${b.name}</option>`).join("");
  host.innerHTML = `<form class="enq" novalidate>
    <p class="kicker" style="--accent:var(--crimson)">Appointment</p>
    <h3 class="h-card mt-2 mb-3" style="font-size:clamp(1.5rem,1.2rem + 1.2vw,2rem);letter-spacing:-0.035em">Reserve your time</h3>
    <div class="row g-3">
      <div class="col-md-6 field"><label for="aptName">Your name</label><input class="input" id="aptName" name="name" autocomplete="name" required><p class="field-msg" data-for="aptName"></p></div>
      <div class="col-md-6 field"><label for="aptContact">Email or phone</label><input class="input" id="aptContact" name="contact" autocomplete="email" required><p class="field-msg" data-for="aptContact"></p></div>
      <div class="col-md-6 field"><label for="aptReason">Reason</label><select class="select" id="aptReason" name="reason"><option>Hands-on demo</option><option>Set-up help</option><option>Purchase advice</option><option>Warranty claim</option></select></div>
      <div class="col-md-6 field"><label for="aptBrand">Brand</label><select class="select" id="aptBrand" name="brand"><option>Not sure yet</option>${brands}</select></div>
      <div class="col-md-6 field"><label for="aptDate">Preferred date</label><input class="input" id="aptDate" name="date" type="date" min="${min}" required><p class="field-msg" data-for="aptDate"></p></div>
      <div class="col-md-6 field"><label for="aptTime">Preferred time</label><select class="select" id="aptTime" name="time">${slots.map((t) => `<option>${t}</option>`).join("")}</select></div>
      <div class="col-12 field"><label for="aptNote">Notes (optional)</label><textarea class="input" id="aptNote" name="note" rows="2" style="padding-top:14px"></textarea></div>
    </div>
    <button type="submit" class="btn-g mt-3">Request appointment ${icon("arrow")}</button>
  </form>`;
  const form = host.querySelector("form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const name = String(f.name || "").trim(), contact = String(f.contact || "").trim();
    const checks = { aptName: [name.length >= 2, "Please enter your name."], aptContact: [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact) || /^[+\d][\d\s()-]{6,}$/.test(contact), "Enter a valid email address or phone number."], aptDate: [!!f.date && f.date >= min, "Choose a date from today."] };
    let first = null;
    for (const [id, [ok, msg]] of Object.entries(checks)) {
      const input = form.querySelector("#" + id);
      input.setAttribute("aria-invalid", String(!ok));
      form.querySelector(`[data-for="${id}"]`).textContent = ok ? "" : msg;
      if (!ok && !first) first = input;
    }
    if (first) { first.focus(); return; }
    const text = `Appointment request from ${name} (${contact}): ${f.reason}, ${f.brand}, ${f.date} at ${f.time}.${f.note ? "\n\n" + f.note : ""}`;
    try {
      const all = JSON.parse(localStorage.getItem("garnet.appointments.v1") || "[]");
      all.push({ at: new Date().toISOString(), name, contact, reason: f.reason, brand: f.brand, date: f.date, time: f.time, note: String(f.note || "") });
      localStorage.setItem("garnet.appointments.v1", JSON.stringify(all.slice(-20)));
    } catch { /* storage unavailable */ }
    if (STORE.email) location.href = `mailto:${STORE.email}?subject=${encodeURIComponent("Appointment request")}&body=${encodeURIComponent(text)}`;
    form.reset();
    showReceipt({ kind: "appointment", name, contact, rows: [["Reason", f.reason], ["Brand", f.brand], ["Date", new Date(f.date + "T00:00").toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long" })], ["Time", f.time]] });
  });
}

const maskContact = (c) => {
  if (c.includes("@")) { const [u, d] = c.split("@"); return `${u.slice(0, 2)}${"•".repeat(Math.max(2, u.length - 2))}@${d}`; }
  return c.replace(/\d(?=(?:\D*\d){3})/g, "•");
};
const refNo = () => "GT-" + Date.now().toString(36).slice(-4).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
let rcptTimers = [];

function showReceipt({ kind, name, contact, rows }) {
  const el = document.getElementById("receiptModal"); if (!el || !bs()) return;
  rcptTimers.forEach(clearTimeout); rcptTimers = [];
  const email = contact.includes("@");
  const first = esc(name.split(" ")[0]);
  const ref = refNo();
  const steps = [
    ["Received", "Your " + (kind === "appointment" ? "request" : "enquiry") + " is in"],
    ["Reviewed", "Our team has checked the details"],
    ["Specialist assigned", kind === "appointment" ? "Booked into our appointment diary" : "A device specialist has your enquiry"],
    [email ? "Emailed" : "Texted", `Details sent to ${esc(maskContact(contact))}`],
  ];
  const title = kind === "appointment" ? "Appointment requested" : "Enquiry received";
  el.querySelector(".rcpt__body").innerHTML = `
    <div class="rcpt__top">
      <svg class="rcpt__tick" viewBox="0 0 80 80" aria-hidden="true"><circle class="rcpt__ring" cx="40" cy="40" r="34"/><path class="rcpt__check" d="M24 41l11 11 21-23"/></svg>
      <p class="rcpt__kick">Thank you, ${first}</p>
      <h2 class="rcpt__title" id="rcptTitle">${title}.</h2>
      <p class="rcpt__sub">Reference <b>${ref}</b>. We will reply within one business day.</p>
    </div>
    <dl class="rcpt__rows">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(String(v))}</dd></div>`).join("")}<div><dt>Contact</dt><dd>${esc(maskContact(contact))}</dd></div></dl>
    <ol class="rcpt__track" aria-label="Progress"><span class="rcpt__line"><i></i></span>${steps.map(([t, d], i) => `<li data-i="${i}"><span class="rcpt__dot">${i === 3 ? icon("mail") : i + 1}</span><b>${t}</b><small>${d}</small></li>`).join("")}</ol>
    <p class="rcpt__live" role="status" aria-live="polite"></p>
    <div class="rcpt__foot"><button type="button" class="btn-g" data-bs-dismiss="modal">Done</button><a class="btn-o" href="index.html#visit" data-bs-dismiss="modal">Visit the store</a></div>`;
  const items = [...el.querySelectorAll(".rcpt__track li")], line = el.querySelector(".rcpt__line i"), live = el.querySelector(".rcpt__live");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const set = (n) => {
    items.forEach((li, i) => li.classList.toggle("is-done", i <= n));
    line.style.transform = matchMedia("(max-width: 575px)").matches ? `scaleY(${n / (items.length - 1)})` : `scaleX(${n / (items.length - 1)})`;
    live.textContent = n === 3 ? `Done. ${steps[3][1]}.` : steps[n][0] + ".";
  };
  el.classList.remove("is-run"); void el.offsetWidth; el.classList.add("is-run");
  if (reduce) set(3);
  else { set(0); [1, 2, 3].forEach((n) => rcptTimers.push(setTimeout(() => set(n), 900 + n * 1100))); }
  bs().Modal.getOrCreateInstance(el).show();
}

function openEnquiry(modelId = "") {
  const body = document.getElementById("enqBody");
  mountEnquiry(body, modelId);
  openModal("enquiryModal");
  setTimeout(() => body.querySelector("input")?.focus(), 400);
}

export function initChrome() {
  document.getElementById("site-header").outerHTML = headerHTML();
  const foot = document.getElementById("site-footer");
  if (foot) foot.outerHTML = footerHTML();

  const layer = document.createElement("div");
  layer.innerHTML = `
    ${mobileNavHTML()}
    <div class="modal fade modal-g" id="modelModal" tabindex="-1" aria-labelledby="qvTitle" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-xl modal-dialog-scrollable"><div class="modal-content"><button type="button" class="btn-close-g" data-bs-dismiss="modal" aria-label="Close details">${icon("close")}</button><div id="modelBody"></div></div></div></div>
    <div class="modal fade modal-g modal-mega" id="enquiryModal" tabindex="-1" aria-labelledby="enqTitle" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-xl"><div class="modal-content"><button type="button" class="btn-close-g" data-bs-dismiss="modal" aria-label="Close enquiry">${icon("close")}</button>
      <div class="mega">
        <div class="mega__form">
          <p class="kicker">Authorized dealer</p><h2 id="enqTitle" class="h-section mt-2 mb-2" style="font-size:clamp(1.9rem,1.2rem + 2vw,2.8rem)">Enquire in store</h2><p class="muted mb-4">Tell us what you are looking for and we will help you choose the right device.</p>
          <div id="enqBody"></div>
        </div>
        <aside class="mega__side" aria-hidden="true">
          ${imgTag("apple/apple-duo-dark", "", { sizes: "100vw" })}
          <div class="mega__over"><p class="mega__big">Hold it.<br><span>Compare it.</span><br>Take it home.</p><ul class="mega__brands"><li>Apple</li><li>Samsung</li><li>Xiaomi</li></ul></div>
        </aside>
      </div></div></div></div>
    <div class="modal fade rcpt" id="receiptModal" tabindex="-1" aria-labelledby="rcptTitle" aria-hidden="true"><div class="modal-dialog modal-dialog-centered"><div class="modal-content"><button type="button" class="btn-close-g" data-bs-dismiss="modal" aria-label="Close">${icon("close")}</button><span class="rcpt__glow" aria-hidden="true"></span><div class="rcpt__body"></div></div></div></div>
    <div class="modal fade cxm" id="codexModal" tabindex="-1" aria-labelledby="cxmTitle" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-xl"><div class="modal-content"><button type="button" class="btn-close-g" data-bs-dismiss="modal" aria-label="Close">${icon("close")}</button>
      <span class="cxm__aurora" aria-hidden="true"><i></i><i></i><i></i></span><span class="cxm__grid" aria-hidden="true"></span>
      <div class="cxm__hero">
        <div class="cxm__stage" aria-hidden="true"><span class="cxm__halo"></span><span class="cxm__ring cxm__ring--1"></span><span class="cxm__ring cxm__ring--2"></span><img class="cxm__logo" src="assets/logos/codex-480.webp" width="380" height="124" alt=""></div>
        <div class="cxm__copy">
          <p class="cxm__eyebrow"><i></i>Meet CodeX</p>
          <h2 class="cxm__title" id="cxmTitle">Software, crafted end&nbsp;to&nbsp;end <span>by CodeX.</span></h2>
          <p class="cxm__lead">CodeX is the software company founded by Vimantha Dilshan. We design, build and run products across every layer, from the interface to the cloud. This website is one of them.</p>
          <div class="cxm__ctas"><a class="cxm__btn" href="mailto:vimantha.0323@gmail.com?subject=Project%20with%20CodeX">Start a project with CodeX ${icon("arrow")}</a><a class="cxm__ghost" href="https://vimantha-dilshan.github.io/vimantha.github.io/" target="_blank" rel="noopener">See the work</a></div>
        </div>
      </div>
      <div class="cxm__sig">
        <span class="cxm__avatar"><img src="assets/images/founder-192.webp" srcset="assets/images/founder-192.webp 192w, assets/images/founder-288.webp 288w" sizes="96px" width="96" height="96" alt="Vimantha Dilshan, founder of CodeX" loading="lazy"></span>
        <div class="cxm__who"><p>Founded by</p><b>Vimantha Dilshan</b></div>
        <ul class="cxm__links"><li><a href="https://vimantha-dilshan.github.io/vimantha.github.io/" target="_blank" rel="noopener">Portfolio</a></li><li><a href="https://www.linkedin.com/in/vimantha-dilshan" target="_blank" rel="noopener">LinkedIn</a></li><li><a href="https://github.com/vimantha-dilshan" target="_blank" rel="noopener">GitHub</a></li></ul>
      </div>
    </div></div></div>`;
  document.body.append(...layer.children);
  document.getElementById("yr")?.replaceChildren(String(new Date().getFullYear()));

  const header = document.getElementById("siteHeader");
  const onScroll = () => header.classList.toggle("is-solid", scrollY > 8);
  addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true });
  onScroll();

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-codex]")) { e.preventDefault(); openModal("codexModal"); return; }
    const t = e.target.closest("[data-model],[data-enquire],[data-open]");
    if (!t) return;
    if (t.dataset.open) { const el = document.getElementById(t.dataset.open); if (el && bs()) bs().Offcanvas.getOrCreateInstance(el).show(); return; }
    if (t.dataset.model) {
      document.getElementById("modelBody").innerHTML = detailHTML(byId(t.dataset.model));
      openModal("modelModal");
      return;
    }
    if (t.hasAttribute("data-enquire")) {
      const open = document.querySelector(".modal.show");
      const go = () => openEnquiry(t.dataset.enquire);
      if (open && bs()) { open.addEventListener("hidden.bs.modal", go, { once: true }); bs().Modal.getInstance(open).hide(); } else go();
    }
  });

  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("pointermove", (e) => {
      const s = e.target.closest?.(".spot");
      if (!s) return;
      const r = s.getBoundingClientRect();
      s.style.setProperty("--mx", `${e.clientX - r.left}px`);
      s.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
  }
}
