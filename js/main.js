/* main.js: entry point. Builds shared chrome, then runs the page controller. */
import { initChrome } from "./components.js";
import { initPage } from "./pages.js";

initChrome();
initPage(document.body.dataset.page);

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
