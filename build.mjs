// Minifies and bundles the site's own CSS and JS (run `npm i` then `npm run build`).
// Output: css/site.min.css and js/main.min.js. Three.js stays a lazy, separate download.
import { build } from "esbuild";

await build({
  entryPoints: ["css/site.entry.css"], bundle: true, minify: true, outfile: "css/site.min.css",
  external: ["../assets/*"], legalComments: "none",
});
await build({
  entryPoints: ["js/main.js"], bundle: true, minify: true, format: "esm", outfile: "js/main.min.js",
  external: ["../vendor/*"], legalComments: "none", target: "es2020",
});
console.log("built css/site.min.css and js/main.min.js");
