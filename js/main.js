import { initializeRouter } from "./router.js";

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeRouter);
} else {
  initializeRouter();
}
