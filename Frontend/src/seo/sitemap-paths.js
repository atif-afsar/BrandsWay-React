import { LANDING_PAGE_ORDER } from "../data/landingPages.data.js";
import { GLOBAL_SERVICE_PATHS } from "../data/globalServices.js";

/**
 * Every indexable route. scripts/prerender.mjs renders each one to static HTML and lists it in sitemap.xml.
 * When adding a page or blog post, add it here too (blog slugs mirror src/utils/blogData.jsx).
 */
export const STATIC_SITEMAP_PATHS = [
  "/",
  "/about-us",
  "/portfolio",
  "/insights",
  "/contact-us",
  "/pricing",
  "/services",
  ...GLOBAL_SERVICE_PATHS,
  "/privacy-policy",
  "/terms-and-condition",
  ...LANDING_PAGE_ORDER,
];

/** Blog post slugs — mirror `slug` field on each entry in blogData.jsx */
export const BLOG_SLUGS = [
  "why-digital-marketing-essential-business-growth-2026",
  "pr-vs-advertising-brand-authority",
  "10-proven-lead-generation-strategies",
  "how-branding-impacts-customer-trust-conversions",
  "social-media-marketing-trends-2026",
  "guide-hiring-digital-marketing-agency",
  "seo-tips-local-businesses-aligarh",
  "how-grow-business-aligarh-marketing",
  "local-marketing-strategies-aligarh-retail",
  "why-seo-matters-aligarh-businesses",
  "google-ads-small-business-aligarh",
  "social-media-growth-local-brands-aligarh",
];

/**
 * Source files per page, used for a real <lastmod> (latest git change to these paths).
 * Paths are relative to Frontend/. Service landing pages share "landing".
 */
export const SITEMAP_SOURCES = {
  "/": ["src/Pages/Home.jsx", "src/Components/Home", "src/data/clients.json", "src/data/pricing.js", "src/data/homeFaq.js"],
  "/about-us": ["src/Pages/About.jsx", "src/Components/About"],
  "/portfolio": ["src/Pages/Portfolio.jsx", "src/Components/portfolio", "src/data/webProjects.js", "src/data/graphics.js", "src/data/reels.js"],
  "/insights": ["src/Pages/Insights.jsx", "src/Components/Insights", "src/utils/blogData.jsx", "src/utils/localSeoBlogPosts.js"],
  "/contact-us": ["src/Pages/Contact.jsx", "src/Components/contact"],
  "/pricing": ["src/Pages/Pricing.jsx", "src/data/pricing.js"],
  "/privacy-policy": ["src/Components/common/PrivacyPolicy.jsx"],
  "/terms-and-condition": ["src/Components/common/TermsAndConditions.jsx"],
  services: ["src/Pages/Services.jsx", "src/Pages/ServicePage.jsx", "src/data/globalServices.js"],
  landing: ["src/data/landingPages.data.js", "src/Pages/SeoServiceLanding.jsx", "src/data/clients.json"],
};
