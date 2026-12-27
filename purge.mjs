// Builds css/bootstrap.lite.css: Bootstrap reduced to the rules this site uses.
import { PurgeCSS } from "purgecss";
import { writeFileSync } from "node:fs";
const out = await new PurgeCSS().purge({
  content: ["*.html", "js/*.js"],
  css: ["vendor/bootstrap/bootstrap.min.css"],
  safelist: {
    standard: [/^modal/, /^offcanvas/, /^fade/, /^show/, /^collaps/, /^btn-close/, /^d-/, /^position-/, /^visually-hidden/, /^was-/, "hide", "disabled", "active", "dropdown-menu"],
    deep: [/^modal/, /^offcanvas/],
  },
  variables: true, keyframes: true, fontFace: false,
});
writeFileSync("css/bootstrap.lite.css", out[0].css);
console.log("bootstrap.lite.css", out[0].css.length);
