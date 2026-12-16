/**
 * Blog extras (audit B5 Blog): author box, updated date, a short title tag (≤ 60 chars),
 * 2 related service pages and the CTA line, per post.
 *
 * DRAFT: the owner confirms who the author is. Change BLOG_AUTHOR to whoever writes the posts.
 */
export const BLOG_AUTHOR = {
  name: "Yasir Ali",
  role: "Founder, The BrandsWay",
  photo: "/about/yasir.webp",
  bio: "Yasir runs The BrandsWay in Aligarh, helping schools, coaching institutes and local brands get more enquiries from social media, Google and ads.",
};

/** Date the posts were last reviewed and corrected (Dec 2026 audit). */
export const BLOG_UPDATED = "Dec 13, 2026";

const S = "/social-media-marketing-aligarh";
const SEO = "/seo-company-aligarh";
const PERF = "/performance-marketing-agency-aligarh";
const BRAND = "/branding-agency-aligarh";
const AUTO = "/ai-automation-agency-aligarh";
const DM = "/digital-marketing-agency-aligarh";
const INDIA = "/digital-marketing-agency-india";

export const BLOG_EXTRAS = {
  "why-digital-marketing-essential-business-growth-2026": {
    metaTitle: "Why Digital Marketing Matters for Growth | BrandsWay",
    services: [DM, SEO],
  },
  "pr-vs-advertising-brand-authority": {
    metaTitle: "PR vs Advertising: Which Builds Trust Faster?",
    services: [BRAND, PERF],
  },
  "10-proven-lead-generation-strategies": {
    metaTitle: "10 Lead Generation Strategies That Work | BrandsWay",
    services: [PERF, AUTO],
  },
  "how-branding-impacts-customer-trust-conversions": {
    metaTitle: "How Branding Builds Trust and Sales | The BrandsWay",
    services: [BRAND, S],
  },
  "social-media-marketing-trends-2026": {
    metaTitle: "Social Media Marketing Trends for 2026 | BrandsWay",
    services: [S, PERF],
  },
  "guide-hiring-digital-marketing-agency": {
    metaTitle: "How to Hire a Digital Marketing Agency | BrandsWay",
    services: [DM, INDIA],
  },
  "seo-tips-local-businesses-aligarh": { services: [SEO, S] },
  "how-grow-business-aligarh-marketing": { services: [DM, S] },
  "local-marketing-strategies-aligarh-retail": { services: [S, SEO] },
  "why-seo-matters-aligarh-businesses": { services: [SEO, DM] },
  "google-ads-small-business-aligarh": { services: [PERF, SEO] },
  "social-media-growth-local-brands-aligarh": { services: [S, BRAND] },
};

export const BLOG_CTA = "Want this done for your business? Send us your Instagram or Google profile on WhatsApp and we'll do a free check-up.";
