/**
 * Monthly plans (owner-confirmed prices, 13 Dec 2026).
 * DRAFT: what each plan includes was written for the owner to review before launch.
 * Ad spend is always separate and paid directly to Meta/Google.
 */
export const PLANS = [
  {
    key: "starter",
    name: "Starter",
    price: 12000,
    tagline: "For businesses getting serious about Instagram and Google.",
    features: [
      "12 designed posts + 4 reels a month",
      "1 shoot session a month at your location",
      "Instagram & Facebook page management",
      "Google Business Profile optimisation + 4 posts",
      "Ad campaign set-up & management (one platform)",
      "Monthly report + review call",
    ],
  },
  {
    key: "growth",
    name: "Growth",
    price: 20000,
    popular: true,
    tagline: "Our most chosen plan: content, ads and local SEO working together.",
    features: [
      "15 designed posts + 8 reels a month",
      "2 shoot sessions a month",
      "Meta ads for leads, with cost-per-lead reporting",
      "Full local SEO: Google profile, reviews kit, listings",
      "WhatsApp auto-replies & lead capture",
      "Report every two weeks + monthly call",
    ],
  },
  {
    key: "premium",
    name: "Premium",
    price: 35000,
    tagline: "For brands that want to lead their category in Aligarh.",
    features: [
      "20 designed posts + 12 reels a month",
      "4 shoot sessions a month",
      "Meta + Google ads management",
      "Local SEO + website SEO with 2 articles a month",
      "AI & WhatsApp automation with follow-ups",
      "Dedicated account manager, weekly updates",
    ],
  },
];

/** The smaller line below the three main plans (audit B5 Pricing). */
export const LITE_PLAN = {
  key: "lite",
  name: "Lite",
  price: 8000,
  description: "10 designed posts a month, page management and Google Business Profile updates. No reels, shoots or ads.",
};

export const EVERY_PLAN_INCLUDES = [
  "Content calendar shared in advance",
  "Nothing goes live without your approval",
  "Plain-language monthly report",
  "WhatsApp support, Mon–Sat 10 AM – 7 PM",
  "Ad spend paid directly by you, with no hidden mark-up",
];

/** Priced per project after a short call. No fixed prices are published for these yet. */
export const ADD_ONS = [
  { name: "Website or landing page", note: "Quoted per project" },
  { name: "Logo & brand identity", note: "Quoted per project" },
  { name: "Extra reels or shoot days", note: "Quoted per request" },
  { name: "AI & WhatsApp automation set-up (one-time)", note: "Quoted per project" },
];

export const PRICING_FAQS = [
  { question: "Is the ad budget included in the plan price?", answer: "No. Ad spend is paid directly to Meta or Google from your own account. Our plan fee covers planning, creatives, management and reporting." },
  { question: "How long should I commit for?", answer: "We recommend at least three months, because the first month is mostly set-up and learning. We'll agree the term with you before we start." },
  { question: "Can I change plans later?", answer: "Yes. You can move up or down between plans from the next month." },
  { question: "Are prices plus GST?", answer: "We'll confirm GST and billing details in your proposal before you start." },
  { question: "What do you need from me to start?", answer: "A short kick-off call, access to your social pages and ad accounts, your logo and any photos you have, and someone who can approve content quickly." },
];

export const formatINR = (n) => `₹${n.toLocaleString("en-IN")}`;
