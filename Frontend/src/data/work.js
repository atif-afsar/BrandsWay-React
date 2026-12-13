import { webProjects } from "./webProjects";
import { graphics } from "./graphics";
import { reels } from "./reels";

/**
 * One list of everything on /portfolio, with an industry for the filters (audit B5 Work).
 * `result`: a one-line outcome, e.g. "Admissions campaign · 2× enquiries vs last year".
 * Fill it only with numbers the client has approved; empty means nothing is shown.
 */
export const INDUSTRIES = ["Education", "Food", "Fashion", "Real estate", "Other"];
export const WORK_TYPES = [
  { key: "all", label: "All" },
  { key: "website", label: "Websites" },
  { key: "graphic", label: "Graphics" },
  { key: "reel", label: "Reels" },
];

const INDUSTRY = {
  velisqa: "Fashion",
  "yasir-ali-classes": "Education",
  "islamic-mission-school": "Education",
  "mehdi-hasan-tailors": "Fashion",
  "experts-tax-consultants": "Other",
  "nextgen-academy": "Education",
  "gravity-neet": "Education",
  "play-place": "Education",
  "ims-big-dreams": "Education",
  "ims-sharp-mind": "Education",
  "reel-01": "Real estate",
  "reel-02": "Fashion",
  "reel-03": "Education",
  "reel-04": "Other",
  "reel-05": "Food",
  "reel-06": "Fashion",
  "reel-07": "Food",
  "reel-08": "Education",
};
const industryOf = (id) => INDUSTRY[id] || (id.startsWith("barkaas") ? "Food" : "Other");

/** "LUXURY LIFESTYLE" → "Luxury lifestyle". Labels never contain client names (owner decision: logos only). */
const sentence = (t = "") => (t ? t.charAt(0) + t.slice(1).toLowerCase() : "");
const TYPE_NAME = { website: "Website", reel: "Reel", graphic: "Creative" };

/** One-line results, keyed by item id. Add only approved numbers. */
const RESULTS = {};

export const WORK = [
  ...webProjects.map((w) => ({
    id: w.id,
    type: "website",
    title: w.title,
    label: w.categoryLabel,
    description: w.description,
    image: w.visual,
    url: w.url,
  })),
  ...reels.map((r) => ({
    id: r.id.replace(/[[\]#]/g, ""),
    type: "reel",
    title: r.title,
    label: r.categoryLabel,
    image: r.poster,
    video: r.videoUrl,
    // Links that only point to our own profile aren't the reel itself.
    instagramUrl: /instagram\.com\/reel\//.test(r.instagramUrl) ? r.instagramUrl : "",
  })),
  ...graphics.map((g) => ({
    id: g.id,
    type: "graphic",
    title: g.title,
    label: g.categoryLabel,
    description: g.description,
    image: g.image,
  })),
].map((item) => ({
  ...item,
  // On-screen title: the work type and category only, no client name.
  title: sentence(item.label) || TYPE_NAME[item.type],
  description: "",
  industry: industryOf(item.id),
  result: RESULTS[item.id] || "",
}));
