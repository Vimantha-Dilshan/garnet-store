/* models.js: model cards, detail modal and enquiry-form markup */
import { BRANDS, MODELS, imgTag } from "./data.js";
import { icon } from "./icons.js";

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function modelCard(m) {
  const b = BRANDS[m.brand];
  return `
  <article class="mcard mcard--${m.tone} spot" data-fit="${m.fit}" data-id="${m.id}">
    <button type="button" class="mcard__media" style="--pos:${m.pos || "50% 50%"}" data-model="${m.id}" aria-label="View details: ${esc(m.name)}">
      ${imgTag(m.img, `${esc(m.name)}`, { sizes: "(max-width: 575px) 92vw, (max-width: 991px) 45vw, 22vw" })}
    </button>
    ${m.tag ? `<span class="tag mcard__tag">${m.tag}</span>` : ""}
    <div class="mcard__body">
      <p class="mcard__brand">${b.name}</p>
      <h3 class="mcard__name">${esc(m.name)}</h3>
      <p class="mcard__line">${esc(m.line)}</p>
      <div class="mcard__cta">
        <button type="button" class="link-arrow" data-model="${m.id}">Details ${icon("arrow")}</button>
        <button type="button" class="btn-o btn-o--sm" data-enquire="${m.id}">Enquire</button>
      </div>
    </div>
  </article>`;
}

export function renderModels(el, list) {
  if (!el) return;
  el.innerHTML = list.length ? list.map(modelCard).join("") : `<div class="empty-state" style="grid-column:1/-1"><h3>Nothing here yet</h3></div>`;
}

export function detailHTML(m) {
  const b = BRANDS[m.brand];
  const rows = Object.entries(m.specs).map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("");
  return `
  <div class="qv">
    <div class="qv__media qv__media--${m.tone}" data-fit="${m.fit}">${imgTag(m.img, esc(m.name), { sizes: "(max-width: 991px) 95vw, 900px", loading: "eager" })}</div>
    <div class="qv__info">
      <p class="mcard__brand">${b.name}${m.tag ? ` · ${m.tag}` : ""}</p>
      <h2 id="qvTitle" class="h-section" style="font-size:clamp(1.8rem,1.2rem + 2vw,2.8rem)">${esc(m.name)}</h2>
      <p class="muted">${esc(m.line)}</p>
      <table class="spec-table spec-table--sm"><tbody>${rows}${m.colors.length ? `<tr><th scope="row">Colours</th><td>${m.colors.map(esc).join(", ")}</td></tr>` : ""}</tbody></table>
      <div class="d-flex flex-wrap gap-2 pt-1">
        <button type="button" class="btn-g" data-enquire="${m.id}">Enquire about this model ${icon("arrow")}</button>
        <a class="btn-o" href="${b.page}">More from ${b.name}</a>
      </div>
      <p class="demo-note">Authorized dealer. Image courtesy of ${b.name}. Specifications as published by the manufacturer.</p>
    </div>
  </div>`;
}

export function enquiryHTML(selected = "") {
  const opts = Object.values(BRANDS).map((b) => `<optgroup label="${b.name}">${MODELS.filter((m) => m.brand === b.id).map((m) => `<option value="${m.id}"${m.id === selected ? " selected" : ""}>${esc(m.name)}</option>`).join("")}</optgroup>`).join("");
  return `
  <form class="enq" novalidate>
    <div class="row g-3">
      <div class="col-md-6 field"><label for="enqName">Your name</label><input class="input" id="enqName" name="name" autocomplete="name" required><p class="field-msg" data-for="enqName"></p></div>
      <div class="col-md-6 field"><label for="enqContact">Email or phone</label><input class="input" id="enqContact" name="contact" autocomplete="email" required><p class="field-msg" data-for="enqContact"></p></div>
      <div class="col-12 field"><label for="enqModel">Device you are interested in</label><select class="select" id="enqModel" name="model"><option value="">Not sure yet</option>${opts}</select></div>
      <div class="col-12 field"><label for="enqMsg">Message (optional)</label><textarea class="input" id="enqMsg" name="msg" rows="3" style="padding-top:14px"></textarea></div>
    </div>
    <button type="submit" class="btn-g mt-3">Send enquiry ${icon("arrow")}</button>
  </form>`;
}
