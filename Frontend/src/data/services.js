/**
 * The 5 core services (audit B3). The single list behind the navbar dropdown, the footer and the
 * contact form. `path: null` means the page doesn't exist yet; the service shows as an
 * option but isn't linked.
 */
export const CORE_SERVICES = [
  {
    key: "social",
    name: "Social Media Marketing",
    short: "Reels, posts & page management",
    path: "/social-media-marketing-aligarh",
  },
  {
    key: "seo",
    name: "SEO & Local SEO",
    short: "Google search, Maps & Business Profile",
    path: "/seo-company-aligarh",
  },
  {
    key: "performance",
    name: "Performance Marketing",
    short: "Meta & Google ads for leads",
    // Phase 4 moves this to /performance-marketing-agency-aligarh (with a 301 from this URL).
    path: "/google-ads-agency-aligarh",
  },
  {
    key: "branding",
    name: "Branding & Design",
    short: "Logo, identity & creatives",
    path: "/branding-agency-aligarh",
  },
  {
    key: "automation",
    name: "AI & WhatsApp Automation",
    short: "Instant replies & lead capture",
    path: null, // Phase 4: /ai-automation-agency-aligarh
  },
];

/** Not in the main 5, but still offered. */
export const EXTRA_SERVICES = [
  { key: "website", name: "Website Development", path: "/website-development-company-aligarh" },
];

export const BUDGET_OPTIONS = ["Under ₹10K / month", "₹10K – 20K / month", "₹20K – 35K / month", "₹35K+ / month", "Not sure yet"];
