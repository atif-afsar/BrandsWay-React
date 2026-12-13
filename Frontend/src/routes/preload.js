import { LANDING_PAGE_ORDER } from "../data/landingPages.data";
import { LANDING_REDIRECTS } from "../data/landingPages.data";
import { Home, About, Portfolio, Insights, BlogDetail, Contact, Pricing, SeoServiceLanding, Services, ServicePage, NotFound } from "./pages";
import { GLOBAL_SERVICE_PATHS } from "../data/globalServices";

const EAGER_PATHS = new Set(["/privacy-policy", "/terms-and-condition", "/home", "/our-work"]);

/** Loads the chunk for `pathname` (call before hydrating). Keep in sync with the <Routes> in App.jsx. */
export function preloadRoute(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  if (EAGER_PATHS.has(path) || LANDING_REDIRECTS[path]) return Promise.resolve();
  if (path === "/") return Home.preload();
  if (path === "/about-us") return About.preload();
  if (path === "/portfolio") return Portfolio.preload();
  if (path === "/insights") return Insights.preload();
  if (path === "/contact-us") return Contact.preload();
  if (path === "/pricing") return Pricing.preload();
  if (path === "/services") return Services.preload();
  if (GLOBAL_SERVICE_PATHS.includes(path)) return ServicePage.preload();
  if (/^\/blog\/[^/]+$/.test(path)) return BlogDetail.preload();
  if (LANDING_PAGE_ORDER.includes(path)) return SeoServiceLanding.preload();
  return NotFound.preload();
}
