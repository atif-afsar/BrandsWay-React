/**
 * `globalPath` = location-neutral page (main nav, homepage). `path` = Aligarh SEO page (footer, local links).
 * The 5 core services (audit B3). The single list behind the navbar dropdown, the footer and the
 * contact form, the homepage services grid and the schema offer catalog.
 */
export const CORE_SERVICES = [
  {
    key: "social",
    globalPath: "/services/social-media-marketing",
    name: "Social Media Marketing",
    short: "Reels, posts & page management",
    path: "/social-media-marketing-aligarh",
  },
  {
    key: "seo",
    globalPath: "/services/seo",
    name: "SEO & Local SEO",
    short: "Google search, Maps & Business Profile",
    path: "/seo-company-aligarh",
  },
  {
    key: "performance",
    globalPath: "/services/performance-marketing",
    name: "Performance Marketing",
    short: "Meta & Google ads for leads",
    path: "/performance-marketing-agency-aligarh",
  },
  {
    key: "branding",
    globalPath: "/services/branding",
    name: "Branding & Design",
    short: "Logo, identity & creatives",
    path: "/branding-agency-aligarh",
  },
  {
    key: "automation",
    globalPath: "/services/ai-automation",
    name: "AI & WhatsApp Automation",
    short: "Instant replies & lead capture",
    path: "/ai-automation-agency-aligarh",
  },
];

/** Not in the main 5, but still offered. */
export const EXTRA_SERVICES = [
  { key: "website", globalPath: "/services/website-development", name: "Website Development", path: "/website-development-company-aligarh" },
];

export const BUDGET_OPTIONS = ["Under ₹10K / month", "₹10K – 20K / month", "₹20K – 35K / month", "₹35K+ / month", "Not sure yet"];
