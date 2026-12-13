/**
 * Prerender helpers.
 *
 * At build time, scripts/prerender.mjs opens every route in headless Chrome with a
 * user agent containing "BrandsWayPrerender" and saves the rendered HTML.
 * In the browser, the root already holds that HTML, so we hydrate it instead of
 * rendering from scratch.
 */
export const IS_PRERENDER =
  typeof navigator !== "undefined" && /BrandsWayPrerender/.test(navigator.userAgent);

/** Read once at boot, before React touches the DOM. */
export const BOOTED_FROM_PRERENDER =
  typeof document !== "undefined" &&
  !IS_PRERENDER &&
  !!document.getElementById("root")?.firstElementChild;
