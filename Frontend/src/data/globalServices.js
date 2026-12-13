/**
 * Global service pages (/services/...), REDESIGN_PLAN.md §2.
 * Short and location-neutral, for clients anywhere.
 * The longer Aligarh pages (landingPages.data.js) stay for local search; each global page links to its city page.
 *
 * DRAFT COPY: the owner reviews the wording.
 */

export const SERVICES_INDEX_PATH = "/services";

export const SHARED_PROCESS = [
  { title: "Audit", body: "A free look at your pages, search presence and competitors." },
  { title: "Plan", body: "Clear goals for the first 90 days and a monthly calendar." },
  { title: "Launch", body: "Content, campaigns and fixes go live, with your approval." },
  { title: "Report", body: "One simple monthly report. More of what works, less of what doesn't." },
];

export const GLOBAL_SERVICES = [
  {
    key: "social",
    path: "/services/social-media-marketing",
    name: "Social Media Marketing",
    metaTitle: "Social Media Marketing Services | The BrandsWay",
    metaDescription:
      "Reels, creatives and page management that bring real enquiries. Planned, shot, edited and reported every month by one team.",
    h1: "Social media that brings customers, not just likes.",
    intro: "We plan, shoot, edit and post your content every month, and show you what turned into enquiries.",
    outcomes: [
      { title: "A page people trust", body: "Clear profile, consistent look, content that answers what buyers ask." },
      { title: "Reels that travel", body: "Professionally shot and edited for how people actually watch." },
      { title: "Enquiries you can count", body: "DMs and calls tracked, so you see what each month delivered." },
    ],
    included: ["Monthly content calendar", "Shoots and edited reels", "Designed posts and stories", "Profile and highlights set-up", "Reply templates for DMs", "Monthly performance report"],
    faqs: [
      { question: "Which platforms do you manage?", answer: "Mostly Instagram and Facebook. We also post to YouTube Shorts and LinkedIn when they suit your audience." },
      { question: "Do you work with brands outside India?", answer: "Yes. We partner with brands wherever they are. Strategy, approvals and reporting run smoothly over WhatsApp and video calls, and shoots are planned around you." },
      { question: "Do I approve posts before they go live?", answer: "Always. You see the full calendar before the month starts, and nothing is published without your OK." },
    ],
  },
  {
    key: "seo",
    path: "/services/seo",
    name: "SEO & Local SEO",
    metaTitle: "SEO & Local SEO Services | The BrandsWay",
    metaDescription:
      "Get found on Google search and Maps. Google Business Profile, reviews, on-page and technical SEO, reported monthly in plain language.",
    h1: "Be the first name people find on Google.",
    intro: "Search, Maps and your Business Profile, set up properly and improved every month.",
    outcomes: [
      { title: "Show up on Maps", body: "A complete, active Google Business Profile that wins the local pack." },
      { title: "Rank for what buyers search", body: "Pages built around the questions your customers type." },
      { title: "A faster, cleaner site", body: "Technical fixes that help both Google and your visitors." },
    ],
    included: ["Keyword and competitor research", "Google Business Profile optimisation", "Review strategy", "On-page and technical fixes", "Content plan for service pages", "Monthly ranking report"],
    faqs: [
      { question: "How long does SEO take?", answer: "Business Profile changes often show within weeks. Website rankings usually take 3–6 months to build properly." },
      { question: "Can you do SEO for more than one city?", answer: "Yes. We build separate, genuinely useful pages for each area you serve, never copy-paste pages." },
      { question: "Do you guarantee the #1 position?", answer: "No honest agency can. We commit to the work, show you the progress, and explain every change." },
    ],
  },
  {
    key: "performance",
    path: "/services/performance-marketing",
    name: "Performance Marketing",
    metaTitle: "Meta & Google Ads Management | The BrandsWay",
    metaDescription:
      "Meta and Google ads built for leads, with clear tracking and a cost per lead you can see every month. Ad spend stays in your account.",
    h1: "Ads that are measured by leads, not clicks.",
    intro: "Meta and Google campaigns with proper tracking, tested creatives and an honest cost per lead.",
    outcomes: [
      { title: "Tracking first", body: "Pixel, conversions and lead forms set up before a rupee is spent." },
      { title: "Creatives that convert", body: "Ad visuals and copy made in-house and tested in rounds." },
      { title: "Spend you control", body: "Ads run from your account. You see every number." },
    ],
    included: ["Campaign strategy", "Pixel and conversion tracking", "Ad creatives and copy", "Audience and budget testing", "Lead form and landing page advice", "Weekly checks, monthly report"],
    faqs: [
      { question: "Is ad spend included in your fee?", answer: "No. Ad spend is paid directly by you to Meta or Google, so you always own the account and the data." },
      { question: "What budget do I need to start?", answer: "We'll suggest a test budget based on your goals in the free audit. Small tests come first, then we scale what works." },
      { question: "Can you run ads in other cities and countries?", answer: "Yes. Campaigns can target any city or country, with creatives you approve before they run." },
    ],
  },
  {
    key: "branding",
    path: "/services/branding",
    name: "Branding & Design",
    metaTitle: "Branding & Design Services | The BrandsWay",
    metaDescription:
      "Logo, identity, packaging, print and social templates that make your brand look as good as it is. Designed and delivered by one team.",
    h1: "A brand that looks as good as your work.",
    intro: "Identity, print and digital design that make you look premium everywhere customers meet you.",
    outcomes: [
      { title: "One clear identity", body: "Logo, colours and type that work on a sign and on a phone." },
      { title: "Consistent everywhere", body: "Templates so every post, flyer and menu looks on-brand." },
      { title: "Files you own", body: "All source files and a simple brand guide, handed over." },
    ],
    included: ["Brand discovery session", "Logo and identity system", "Colour and type guide", "Social media templates", "Print: menus, flyers, signage", "Source files handover"],
    faqs: [
      { question: "Can you refresh our existing logo?", answer: "Yes. Often a refresh keeps the recognition you've built while fixing what doesn't work." },
      { question: "How many revisions are included?", answer: "Your proposal lists the rounds. Most identity projects include three rounds of changes." },
      { question: "Do I get the source files?", answer: "Yes, every source file is yours once the project is paid." },
    ],
  },
  {
    key: "automation",
    path: "/services/ai-automation",
    name: "AI & WhatsApp Automation",
    metaTitle: "AI & WhatsApp Automation for Business | The BrandsWay",
    metaDescription:
      "Instant replies on WhatsApp and Instagram, lead capture and follow-ups that run 24/7, so no enquiry waits until morning.",
    h1: "Every enquiry answered, even at 2 a.m.",
    intro: "Automated replies, lead capture and follow-ups on WhatsApp and Instagram, set up and looked after by us.",
    outcomes: [
      { title: "Instant first reply", body: "Prices, timings and FAQs answered in seconds." },
      { title: "No lost leads", body: "Every enquiry saved to a sheet or CRM automatically." },
      { title: "Follow-ups that happen", body: "Reminders and messages that go out on time, every time." },
    ],
    included: ["WhatsApp Business set-up", "Instagram DM auto-replies", "Lead capture to sheet or CRM", "Follow-up sequences", "Human hand-off rules", "Monthly tune-up"],
    faqs: [
      { question: "Will customers know it's automated?", answer: "Replies are written in your tone and always offer a quick hand-off to a real person." },
      { question: "Do I need the official WhatsApp API?", answer: "Not always. We recommend the simplest set-up that does the job, and explain any costs up front." },
      { question: "Which languages can it reply in?", answer: "English, Hindi or Hinglish, written and checked by us. Other languages on request." },
    ],
  },
  {
    key: "website",
    path: "/services/website-development",
    name: "Website Development",
    metaTitle: "Website Design & Development | The BrandsWay",
    metaDescription:
      "Fast, mobile-first websites built to turn visitors into enquiries. Designed, written, built and set up for Google by one team.",
    h1: "A website that turns visitors into enquiries.",
    intro: "Fast, mobile-first sites with clear pages, real proof and an easy way to contact you.",
    outcomes: [
      { title: "Fast on every phone", body: "Built light, so pages open quickly even on slow networks." },
      { title: "Clear path to contact", body: "WhatsApp, call and forms where people expect them." },
      { title: "Ready for Google", body: "Clean structure, page titles and schema from day one." },
    ],
    included: ["Sitemap and page plan", "Design in your brand style", "Copywriting support", "Mobile-first build", "SEO set-up and analytics", "Training and handover"],
    faqs: [
      { question: "How long does a website take?", answer: "Most business sites take 2–4 weeks, depending on pages and how quickly content is ready." },
      { question: "Is this a monthly plan?", answer: "No. Websites are a one-time project, quoted after we understand what you need." },
      { question: "Can I edit it myself?", answer: "Yes, if you want to. We'll set it up the way that suits your team." },
    ],
  },
];

export const getGlobalService = (path) => GLOBAL_SERVICES.find((s) => s.path === path) || null;
export const GLOBAL_SERVICE_PATHS = GLOBAL_SERVICES.map((s) => s.path);
