<div align="center">

<img src="docs/cover.jpg" alt="Garnet Tech Store: four brands, one trusted dealer" width="100%">

<br>

# Garnet. Tech Store

**A fast, image-rich brand showcase for an authorized dealer of Apple, Samsung, Xiaomi and Google.**

<br>

![HTML5](https://img.shields.io/badge/HTML5-e34f26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572b6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-f7df1e?style=for-the-badge&logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/WebGL-Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952b3?style=for-the-badge&logo=bootstrap&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)

![Responsive](https://img.shields.io/badge/Responsive-phone%20%C2%B7%20tablet%20%C2%B7%20desktop%20%C2%B7%20landscape-ff3d71?style=flat-square)
![No backend](https://img.shields.io/badge/Backend-none-success?style=flat-square)
![Console errors](https://img.shields.io/badge/Console%20errors-0-brightgreen?style=flat-square)
![CLS](https://img.shields.io/badge/CLS-%3C%200.01-brightgreen?style=flat-square)
![Prices](https://img.shields.io/badge/Prices-none%20(showcase%20only)-lightgrey?style=flat-square)

</div>

---

## Highlights

| | |
|---|---|
| **Four brands** | Apple, Samsung, Xiaomi and Google, each with its own page, real manufacturer imagery and verified specs. |
| **Foldables** | A dedicated showcase: iPhone Duo, Galaxy Z Fold8 Ultra, Pixel 11 Pro Fold, MIX Flip and a Xiaomi 18 Fold teaser. |
| **Mobile accessories** | UGreen, Baseus, Anker and Xiaomi in their brand colours, plus Garnet's own back covers. |
| **WebGL** | Eight-colour 3D back-cover preview, 3D Garnet shopping bags and an interactive Galaxy S26 Ultra model. Loaded lazily, paused off screen. |
| **Garnet experience** | Premium handover, refreshments, guided demos, warranty claims and appointment booking. |
| **Animated confirmations** | Every form ends in a popup with a reference number and an animated progress tracker. |
| **Performance** | One minified stylesheet and script, trimmed Bootstrap, lazy images, a service worker and offscreen rendering skipped. |

## Pages

| Page | What it shows |
|---|---|
| `index.html` | Hero, brands, foldables, flagship heroes, Xiaomi 18 Fold, Google Pixel, cameras, wearables, accessories, software (iOS, One UI, HyperOS, Android), laptops and tablets, the Garnet experience, visit and enquiry, CodeX credit. |
| `apple.html` `samsung.html` `xiaomi.html` `google.html` | Brand pages: hero, feature sections, software block and the full model range. Apple adds the Mac line-up, Google adds Googlebook and Chromebook. |
| `accessories.html` | Sticky brand switcher, one colour card per brand and the 3D Garnet back-cover studio. |
| `about.html` | Who we are, promises, warranty claim procedure, appointment form, FAQ and image credits. |
| `404.html` | Friendly not-found page. |

## Design language

Dark, high-contrast Mode A showcase design: big type, alternating dark and light bands, drifting gradient light, one crimson primary colour and real photography. Poppins is self-hosted. Only `transform` and `opacity` are animated, and `prefers-reduced-motion` is respected.

| Brand | Accent |
|---|---|
| Garnet | ![#d4174f](https://img.shields.io/badge/-%23d4174f-d4174f?style=flat-square) crimson |
| UGreen | ![#0f8f45](https://img.shields.io/badge/-%23066a33-066a33?style=flat-square) deep green |
| Baseus | ![#ffd21f](https://img.shields.io/badge/-%23ffd21f-ffd21f?style=flat-square) yellow |
| Xiaomi | ![#ff8200](https://img.shields.io/badge/-%23ff8200-ff8200?style=flat-square) orange |
| Anker | ![#0b2a8f](https://img.shields.io/badge/-%230b2a8f-0b2a8f?style=flat-square) deep blue |

## Run locally

```bash
npm install          # only needed to rebuild the CSS and JS
npm run dev          # http://localhost:8080
```

## Build

The HTML loads two generated files, `css/site.min.css` and `js/main.min.js`. After editing anything in `css/` or `js/`, rebuild:

```bash
npm run build        # trims Bootstrap (PurgeCSS), then bundles and minifies with esbuild
```

Three.js stays outside the bundle (`vendor/three/`) and loads only when a 3D section nears the screen.

## Deploy to GitHub Pages

1. Push this folder to a repository.
2. **Settings, Pages**, choose the branch and the folder that contains `index.html`.
3. Replace `https://vimantha-dilshan.github.io/garnet-store/` in `sitemap.xml`, `robots.txt` and the JSON-LD in `index.html` with your real address.
4. If you change images, fonts or vendor files, bump `V` in `sw.js` so returning visitors get the new files.

## Store details

Open `js/config.js` and fill in `phone`, `email`, `address` and `hours`. Empty values are simply hidden. With an `email` set, forms also open the visitor's mail app with the message pre-written.

> Forms have no server. Enquiries and appointments are stored in the visitor's browser and the "emailed" progress step is a front-end demonstration.

## Project structure

```
index.html  apple.html  samsung.html  xiaomi.html  google.html
accessories.html  about.html  404.html
css/    style · components · sections · heroes · animations · responsive · extras   (source)
        bootstrap.lite.css · site.min.css                                            (generated)
js/     data · models · pages · components · blocks · animations · bag-3d · case-3d · device-3d   (source)
        images.js (image manifest) · main.min.js                                     (generated)
assets/ images · fonts · logos · icons · models
vendor/ bootstrap · three (lazy WebGL builds) · draco
docs/   cover.jpg
build.mjs  purge.mjs  sw.js  sitemap.xml  robots.txt  site.webmanifest
```

## Performance and accessibility

- Local measurements: LCP about 170 ms, first load under 750 KB, layout shift near 0, no slow frames while scrolling (Chromium, no server compression).
- Responsive images (`srcset`, WebP), lazy loading and a preloaded hero image.
- Offscreen sections use `content-visibility`, and offscreen animations pause.
- Service worker for fast repeat visits (HTTPS or localhost only).
- Semantic landmarks, skip link, visible focus, labelled forms, live-region status in the confirmation popup.
- Tested at phone portrait and landscape, tablet and desktop widths with no horizontal scroll.

## SEO

Per-page title and description, Open Graph and Twitter tags, `robots.txt`, `sitemap.xml`, and JSON-LD (Store and WebSite, breadcrumbs, FAQ).

## Sources and credits

- **Specifications:** names, dates and key specs checked on 27 December 2026 against manufacturer pages. Anything unverified is left out. The Xiaomi 18 Fold is shown as a pre-launch teaser with no specs.
- **Product images:** courtesy of Apple, Samsung, Xiaomi and Google from their public pages, plus images supplied by the site owner.
- **Lifestyle and accessory photography:** Unsplash, used under the Unsplash License. Accessory photos are generic stock images, not specific brand models.
- **3D:** Garnet bags and back covers are procedural. The Galaxy S26 Ultra model is Samsung's published viewer asset.
- **Libraries:** Bootstrap 5 and Three.js (both MIT).

Please confirm you hold the rights to every product image before going live. Apple, Samsung, Xiaomi, Google, UGreen, Baseus, Anker and related names are trademarks of their owners.

## Known limitations

- No checkout, pricing or live stock.
- Form data never leaves the browser.
- The 3D covers show a generic phone shape, not a specific phone model.

<div align="center">

<sub>Designed and built by <b>CodeX</b></sub>

</div>
