/* data.js: brands and featured models.
   Model names, dates and key specs were checked against manufacturer pages and Wikipedia on 27 Dec 2026.
   Anything that could not be verified is left out. No prices are shown: this site advertises the brands. */
import { IMAGES } from "./images.js";

export const BRANDS = {
  apple: {
    id: "apple", name: "Apple", page: "apple.html",
    tagline: ["Designed to be", "loved."],
    blurb: "iPhone 18 Pro and iPhone Duo, MacBook Neo, MacBook Air and MacBook Pro, iPad Pro and iPad Air. The full Apple experience, from an authorized dealer.",
    source: "https://www.apple.com/",
  },
  samsung: {
    id: "samsung", name: "Samsung", page: "samsung.html",
    tagline: ["Galaxy,", "unfolded."],
    blurb: "Galaxy S26 and S26 Ultra, the foldable Z Fold8 Ultra and Z Flip8, and Galaxy Book6, with Galaxy AI built in.",
    source: "https://www.samsung.com/",
  },
  xiaomi: {
    id: "xiaomi", name: "Xiaomi", page: "xiaomi.html",
    tagline: ["Flagship power,", "sharper vision."],
    blurb: "Xiaomi 18 Pro Max, the MIX Flip foldable, the Leica-engineered 17 Ultra, Redmi Note 15 Pro+ and the Xiaomi Pad 8 Pro.",
    source: "https://www.mi.com/global/",
  },
  google: {
    id: "google", name: "Google", page: "google.html",
    tagline: ["Pure Pixel,", "pure Android."],
    blurb: "Pixel 11, Pixel 11 Pro and the Pixel 11 Pro Fold, Pixel Watch 5 and Pixel Buds, Googlebook laptops and Chromebooks, all with Gemini and a pure Android experience.",
    source: "https://store.google.com/",
  },
};

export const TYPES = [
  { id: "all", label: "All devices" },
  { id: "phone", label: "Smartphones" },
  { id: "laptop", label: "Laptops" },
  { id: "tablet", label: "Tablets" },
  { id: "wearable", label: "Earbuds and watches" },
];

/* tone: surface the image was designed for. fit: cover (full photo) or contain (cut-out on a lit stage). */
const M = (id, brand, name, type, img, o) => ({ id, brand, name, type, img, fit: "cover", tone: "light", ...o });

export const MODELS = [
  M("iphone-18-pro", "apple", "iPhone 18 Pro", "phone", "apple/apple-iphone-18-pro-family", {
    tag: "New", tone: "light", fit: "contain",
    line: "A20 Pro. 48MP triple camera. Now in Burgundy.",
    specs: { Chip: "A20 Pro", Display: "6.3-inch OLED (Pro Max: 6.9-inch)", Camera: "48MP main, 48MP ultra-wide, 48MP 4x telephoto", Battery: "Up to 24 hours video (Apple)", Storage: "256GB to 2TB", Announced: "9 Sep 2026" },
    colors: ["Black", "Silver", "Glacier", "Burgundy"],
  }),
  M("iphone-duo", "apple", "iPhone Duo", "phone", "apple/apple-iphone-duo-front", {
    tag: "New", tone: "light", fit: "contain",
    line: "Apple's first foldable iPhone, with a 7.6-inch inner display.",
    specs: { Chip: "A20 Pro", Display: "7.6-inch inner, 5.4-inch outer OLED", Camera: "48MP dual camera", Battery: "Up to 24 hours video (Apple)", Storage: "256GB to 2TB", Announced: "9 Sep 2026" },
    colors: ["Night Sky", "Star White"],
  }),
  M("iphone-17", "apple", "iPhone 17", "phone", "apple/apple-iphone-17-colors", {
    tone: "light",
    line: "A19 and a dual 48MP camera, in five finishes.",
    specs: { Chip: "A19", Camera: "48MP dual camera", Storage: "256GB and 512GB", Announced: "9 Sep 2025" },
    colors: ["Black", "White", "Mist Blue", "Sage", "Lavender"],
  }),
  M("macbook-neo", "apple", "MacBook Neo", "laptop", "apple/apple-macbook-neo-colors", {
    tag: "New", tone: "light",
    line: "The most accessible Mac, in four bright finishes.",
    specs: { Chip: "A18 Pro", Display: "13-inch", Memory: "8GB", Storage: "256GB or 512GB", Announced: "4 Mar 2026" },
    colors: ["Silver", "Blush", "Citrus", "Indigo"],
  }),
  M("macbook-air", "apple", "MacBook Air M5", "laptop", "apple/apple-macbook-air", {
    tone: "light",
    line: "Apple M5 in a 13-inch or 15-inch Air, up to 18 hours of video.",
    specs: { Chip: "Apple M5", Memory: "16GB or 24GB (up to 32GB)", Storage: "512GB to 4TB", Battery: "Up to 18 hours video (Apple)", Announced: "3 Mar 2026" },
    colors: ["Sky Blue", "Silver", "Starlight", "Midnight"],
  }),
  M("macbook-pro", "apple", "MacBook Pro", "laptop", "apple/apple-macbook-pro", {
    tone: "dark", fit: "contain",
    line: "The pro Mac in 14-inch and 16-inch, with M5 Pro and M5 Max.",
    specs: { Chip: "M5 Pro or M5 Max", Display: "Liquid Retina XDR", Finishes: "Space Black and Silver", Note: "Also available with the PROLED XDR display. Ask in store for configurations." },
    colors: ["Space Black", "Silver"],
  }),
  M("macbook-pro-proled", "apple", "MacBook Pro with PROLED XDR", "laptop", "apple/apple-macbook-pro-proled", {
    tag: "New", tone: "dark", fit: "contain",
    line: "MacBook Pro with the new PROLED XDR display.",
    specs: { Display: "PROLED XDR", Note: "Specifications vary by configuration. Ask in store for details." },
    colors: [],
  }),
  M("ipad-pro", "apple", "iPad Pro M5", "tablet", "apple/apple-ipad-pro", {
    tone: "dark",
    line: "Tandem OLED and Apple M5, in 11-inch and 13-inch.",
    specs: { Chip: "Apple M5", Display: "Tandem OLED", Memory: "12GB or 16GB", Storage: "256GB to 2TB", Announced: "15 Oct 2025" },
    colors: ["Silver", "Space Black"],
  }),
  M("ipad-air", "apple", "iPad Air M4", "tablet", "apple/apple-ipad-air-tilt", {
    tag: "New", tone: "dark", fit: "contain",
    line: "Apple M4 power in a light, colourful iPad Air.",
    specs: { Chip: "Apple M4", Display: "11-inch or 13-inch", Memory: "12GB", Storage: "128GB to 1TB", Announced: "2 Mar 2026" },
    colors: ["Blue", "Purple", "Starlight"],
  }),

  M("galaxy-s26-ultra", "samsung", "Galaxy S26 Ultra", "phone", "samsung/samsung-galaxy-s26-ultra", {
    tag: "Flagship", tone: "dark", pos: "74% 50%",
    line: "200MP camera and the world's first built-in Privacy Display (Samsung).",
    specs: { Chip: "Snapdragon 8 Elite Gen 5 for Galaxy", Display: "6.9-inch QHD+", Camera: "200MP main", Battery: "5,000 mAh", Storage: "256GB to 1TB", Announced: "25 Feb 2026" },
    colors: ["Cobalt Violet", "White", "Black", "Sky Blue"],
  }),
  M("galaxy-s26", "samsung", "Galaxy S26", "phone", "samsung/samsung-galaxy-s26", {
    tone: "dark",
    line: "The compact Galaxy flagship with Galaxy AI.",
    specs: { Display: "6.3-inch FHD+", Camera: "50MP main", Battery: "4,300 mAh", Storage: "256GB or 512GB", Announced: "25 Feb 2026" },
    colors: ["Cobalt Violet", "White", "Black", "Sky Blue"],
  }),
  M("galaxy-z-fold8-ultra", "samsung", "Galaxy Z Fold8 Ultra", "phone", "samsung/samsung-fold8-ultra-share", {
    tag: "New", tone: "dark",
    line: "An 8-inch foldable display with a 200MP camera.",
    specs: { Chip: "Snapdragon 8 Elite Gen 5 for Galaxy", Display: "6.5-inch cover, 8-inch main", Camera: "200MP main", Battery: "5,000 mAh", Storage: "256GB to 1TB", Announced: "22 Jul 2026" },
    colors: ["Violet Shadow", "Graphite", "Cream"],
  }),
  M("galaxy-z-flip8", "samsung", "Galaxy Z Flip8", "phone", "samsung/samsung-flip8-share", {
    tag: "New", tone: "light",
    line: "Pocket-sized clamshell with a 50MP camera.",
    specs: { Chip: "Exynos 2600", Camera: "50MP main", Battery: "4,300 mAh", Storage: "256GB or 512GB", Announced: "22 Jul 2026" },
    colors: ["Pink", "Graphite", "Cream"],
  }),
  M("galaxy-book6", "samsung", "Galaxy Book6", "laptop", "samsung/samsung-galaxy-book6", {
    tag: "New", tone: "dark", fit: "contain",
    line: "Slim Galaxy Book6 family laptops that pair with your Galaxy devices.",
    specs: { Family: "Galaxy Book6 (14-inch, 16-inch, Pro, Ultra and Edge models)", Note: "Specifications vary by configuration. Ask in store for details." },
    colors: [],
  }),

  M("xiaomi-18-pro-max", "xiaomi", "Xiaomi 18 Pro Max", "phone", "xiaomi/xiaomi-18-pro-max-cutout", {
    tag: "Flagship", tone: "dark", fit: "contain",
    line: "Snapdragon 8 Elite Extreme Gen 6, dual 200MP cameras and a 7,050 mAh battery.",
    specs: { Chip: "Snapdragon 8 Elite Extreme Gen 6 (2nm)", Display: "6.9-inch Privacy Display, rear display", Camera: "200MP main and 200MP telephoto", Battery: "7,050 mAh", Memory: "12GB or 16GB RAM", Storage: "256GB to 1TB" },
    colors: ["White", "Black", "Velvet Red", "Cosmic Blue"],
  }),
  M("xiaomi-18-pro", "xiaomi", "Xiaomi 18 Pro", "phone", "xiaomi/xiaomi-18-pro-cutout", {
    tag: "New", tone: "dark", fit: "contain",
    line: "Snapdragon 8 Elite Gen 6, dual 200MP cameras and a 6,000 mAh battery in a 6.4-inch body.",
    specs: { Chip: "Snapdragon 8 Elite Gen 6 (2nm)", Display: "6.4-inch", Camera: "200MP main and 200MP telephoto", Battery: "6,000 mAh", Storage: "12GB+256GB or 12GB+512GB" },
    colors: ["White", "Black", "Velvet Red", "Cosmic Blue"],
  }),
  M("xiaomi-mix-flip", "xiaomi", "Xiaomi MIX Flip", "phone", "xiaomi/xiaomi-flip-pair", {
    tag: "Foldable", tone: "light", fit: "cover", pos: "50% 55%",
    line: "Leica flip foldable with a 4.01-inch outer display and Snapdragon 8 Gen 3.",
    specs: { Chip: "Snapdragon 8 Gen 3", Display: "6.86-inch inner, 4.01-inch outer, 120Hz", Camera: "50MP Leica main and 50MP Leica floating telephoto", Battery: "4,780 mAh, 67W HyperCharge", System: "Xiaomi HyperOS" },
    colors: [],
  }),
  M("xiaomi-17-ultra", "xiaomi", "Xiaomi 17 Ultra", "phone", "xiaomi/xiaomi-17-ultra-cutout", {
    tone: "dark", fit: "contain",
    line: "Leica-engineered 1-inch main sensor and a 200MP telephoto.",
    specs: { Chip: "Snapdragon 8 Elite Gen 5", Display: "6.9-inch", Camera: "50MP 1-inch main, 200MP telephoto", Battery: "6,000 mAh (global)", Storage: "16GB+512GB or 16GB+1TB" },
    colors: ["Black", "White", "Starlit Green"],
  }),
  M("redmi-note-15-pro-plus", "xiaomi", "Redmi Note 15 Pro+ 5G", "phone", "xiaomi/redmi-note-15-pro-plus-cutout", {
    tone: "dark", fit: "contain",
    line: "200MP camera and a 6,500 mAh battery for every day.",
    specs: { Chip: "Snapdragon 7s Gen 4", Display: "6.83-inch", Camera: "200MP main", Battery: "6,500 mAh", Memory: "8GB or 12GB RAM", Storage: "256GB or 512GB" },
    colors: ["Black", "Glacier Blue", "Mocha Brown"],
  }),
  M("xiaomi-pad-8-pro", "xiaomi", "Xiaomi Pad 8 Pro", "tablet", "xiaomi/xiaomi-pad-8-pro-cutout", {
    tone: "dark", fit: "contain",
    line: "A 3.2K 144Hz display and Snapdragon 8 Elite.",
    specs: { Chip: "Snapdragon 8 Elite", Display: "11.2-inch 3.2K 144Hz", Battery: "9,200 mAh", Memory: "8GB or 12GB RAM", Storage: "128GB to 512GB" },
    colors: ["Pine Green", "Blue", "Gray"],
  }),
  /* ---- Earbuds and watches ---- */
  M("airpods-pro-3", "apple", "AirPods Pro 3", "wearable", "apple/apple-airpods-hero", {
    tone: "dark", pos: "42% 50%",
    line: "Noise cancellation, heart-rate sensing and up to 8 hours of listening.",
    specs: { Chip: "H2", Battery: "Up to 8 hours with noise cancellation (Apple)", Feature: "Heart-rate sensing", Announced: "Sep 2025" },
    colors: ["White"],
  }),
  M("apple-watch-ultra-4", "apple", "Apple Watch Ultra 4", "wearable", "apple/apple-watch-ultra-4", {
    tag: "New", tone: "light", fit: "contain",
    line: "49mm titanium, a 3,000-nit display and up to 50 hours of battery life.",
    specs: { Chip: "S11", Case: "49mm titanium", Display: "Up to 3,000 nits", Battery: "Up to 50 hours (Apple)" },
    colors: ["Natural", "Black"],
  }),
  M("apple-watch-series-12", "apple", "Apple Watch Series 12", "wearable", "apple/apple-watch-series-12", {
    tag: "New", tone: "light", fit: "contain",
    line: "Aluminium, titanium and ceramic cases in eight finishes.",
    specs: { Cases: "Aluminium, titanium and ceramic", Finishes: "Dark Bronze, Light Gold, Black, Space Gray, Radiant Gold, Natural, Pearl White, Night Blue", Announced: "2026" },
    colors: ["Dark Bronze", "Light Gold", "Black", "Space Gray"],
  }),
  M("galaxy-buds4-pro", "samsung", "Galaxy Buds4 Pro", "wearable", "samsung/samsung-galaxy-buds4-pro", {
    tag: "New", tone: "dark", pos: "50% 30%",
    line: "Samsung's latest Pro earbuds, launched alongside the Galaxy S26 series.",
    specs: { Announced: "25 Feb 2026", Colours: "Pink Gold, White, Black" },
    colors: ["Pink Gold", "White", "Black"],
  }),
  M("galaxy-watch9", "samsung", "Galaxy Watch9", "wearable", "samsung/samsung-galaxy-watch9", {
    tag: "New", tone: "light", pos: "50% 50%",
    line: "The new Snapdragon Wear Elite platform, in 40mm and 44mm.",
    specs: { Chip: "Snapdragon Wear Elite", Battery: "390 mAh (40mm)", Announced: "22 Jul 2026" },
    colors: ["Cream", "Graphite", "Silver"],
  }),
  M("xiaomi-buds-5-pro", "xiaomi", "Xiaomi Buds 5 Pro", "wearable", "xiaomi/xiaomi-buds-5-pro", {
    tone: "dark",
    line: "Flagship Xiaomi earbuds with Bluetooth 5.4.",
    specs: { Connectivity: "Bluetooth 5.4", Colours: "Titan Gray, Ceramic White" },
    colors: ["Titan Gray", "Ceramic White"],
  }),
  M("xiaomi-watch-s5", "xiaomi", "Xiaomi Watch S5 46mm", "wearable", "xiaomi/xiaomi-watch-s5-design", {
    tone: "dark", pos: "50% 50%",
    line: "A 1.48-inch AMOLED display and an 815 mAh battery.",
    specs: { Display: "1.48-inch AMOLED", Battery: "815 mAh" },
    colors: ["Black", "Silver", "Ceramic Blue", "Jungle Green"],
  }),

  /* ---- Google ---- */
  M("pixel-11-pro", "google", "Google Pixel 11 Pro", "phone", "google/google-pixel-11-pro-canyon", {
    tag: "New", tone: "dark", fit: "cover", pos: "50% 40%",
    line: "Google Tensor G6, a 50MP main camera, a 48MP telephoto and 120x Pro Zoom.",
    specs: { Chip: "Google Tensor G6", Camera: "50MP main, 48MP telephoto, 48MP ultrawide", Front: "42MP front camera", Zoom: "Up to 120x Pro Zoom", Security: "Titan M3 security chip", Updates: "7 years of OS and security updates (Google)" },
    colors: ["Canyon", "Olive", "Fog", "Obsidian"],
  }),
  M("pixel-11", "google", "Google Pixel 11", "phone", "google/google-pixel-11", {
    tag: "New", tone: "dark", fit: "cover", pos: "50% 50%",
    line: "Google Tensor G6, a 48MP main lens and the slimmest camera bar in its class.",
    specs: { Chip: "Google Tensor G6", Camera: "48MP main lens", Security: "Titan M3 security chip", Updates: "7 years of OS and security updates (Google)" },
    colors: ["Frost", "Hibiscus", "Pistachio", "Obsidian"],
  }),
  M("pixel-11-pro-fold", "google", "Google Pixel 11 Pro Fold", "phone", "google/google-pixel-fold-obsidian", {
    tag: "Foldable", tone: "dark", fit: "cover", pos: "50% 35%",
    line: "An 8-inch Super Actua Flex display, Google Tensor G6 and 3x more durability.",
    specs: { Chip: "Google Tensor G6", Display: "8-inch Super Actua Flex", Camera: "48MP main lens", Durability: "3x more durable (Google)", Security: "Titan M3 security chip", Updates: "7 years of OS and security updates (Google)" },
    colors: ["Obsidian", "Olive"],
  }),
  M("googlebook", "google", "Googlebook", "laptop", "google/google-googlebook-desk", {
    tag: "New", tone: "dark", fit: "cover", pos: "50% 50%",
    line: "Google's new class of flagship laptops, designed for Gemini Intelligence with seamless Android phone integration.",
    specs: { System: "Merges the best of ChromeOS and Android (Google)", Intelligence: "Designed for Gemini Intelligence", Phone: "Stream apps, share files and continue tasks from your Android phone", Apps: "Chrome, Docs, Gmail, Drive, Photos and YouTube included" , Note: "Chromebooks, running ChromeOS, remain Google's everyday laptops. Ask in store for what is available." },
    colors: [],
  }),
  M("pixel-watch-5", "google", "Google Pixel Watch 5", "wearable", "google/google-pixel-watch-5", {
    tag: "New", tone: "dark", fit: "cover", pos: "50% 50%",
    line: "Up to 40 hours of battery, a 3,000-nit display and Gemini built in.",
    specs: { Battery: "Up to 40 hours (Google)", Charging: "15 hours in 15 minutes with the Quick Charge Dock", Display: "Up to 3,000 nits peak brightness", Protection: "IP68 water and dust resistant", Works: "With Android 12 or later" },
    colors: [],
  }),
  M("pixel-buds-pro-2", "google", "Google Pixel Buds Pro 2", "wearable", "google/google-pixel-buds-pro-2", {
    tone: "light", fit: "contain",
    line: "Active noise cancellation and up to 30 hours of listening with the case.",
    specs: { Battery: "Up to 30 hours of listening with the charging case (Google)", Feature: "Active Noise Cancellation and spatial audio", Charging: "Wireless charging case" },
    colors: [],
  }),
  M("pixel-buds-2a", "google", "Google Pixel Buds 2a", "wearable", "google/google-pixel-buds-2a", {
    tone: "light", fit: "contain",
    line: "Active noise cancellation and an all-day battery for less.",
    specs: { Battery: "Up to 20 hours total with ANC and the case (Google)", Protection: "IP54 sweat and water resistance", Feature: "Active Noise Cancellation, twist to adjust fit" },
    colors: [],
  }),
];

export const byId = (id) => MODELS.find((m) => m.id === id);
export const ofBrand = (b) => MODELS.filter((m) => m.brand === b);

/* ---- Responsive image markup from the generated manifest ---- */
const base = (key) => `assets/images/${key}`;
export function srcset(key) {
  return IMAGES[key].widths.map((w) => `${base(key)}-${w}.webp ${w}w`).join(", ");
}
export function imgTag(key, alt, { sizes = "100vw", cls = "", loading = "lazy", fetchpriority } = {}) {
  const i = IMAGES[key];
  const w = i.widths[Math.min(1, i.widths.length - 1)];
  return `<img class="${cls}" src="${base(key)}-${w}.webp" srcset="${srcset(key)}" sizes="${sizes}" width="${i.w}" height="${i.h}" alt="${alt}" loading="${loading}" decoding="async"${fetchpriority ? ` fetchpriority="${fetchpriority}"` : ""}>`;
}
