/**
 * Renders branded 1200×630 images with Puppeteer (audit SEO-08):
 *   public/og/default.jpg, public/og/<page>.jpg  → Open Graph / Twitter share images
 *   public/blogs/<slug>.webp                      → covers for posts that have no image of their own
 * Run after changing titles: `npm run images`. Output is committed; the build doesn't run this.
 */
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";
import { LANDING_PAGES, LANDING_PAGE_ORDER } from "../src/data/landingPages.data.js";
import { localSeoBlogPosts } from "../src/utils/localSeoBlogPosts.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_OG = join(ROOT, "public/og");
const OUT_BLOG = join(ROOT, "public/blogs");
mkdirSync(OUT_OG, { recursive: true });

// Self-hosted fonts, inlined so rendering never waits on the network.
const font = (pkg, file) => `url(data:font/woff2;base64,${readFileSync(join(ROOT, "node_modules/@fontsource-variable", pkg, "files", file)).toString("base64")}) format("woff2")`;
const FONT_CSS = ["latin", "latin-ext"]
  .map(
    (r) => `@font-face{font-family:Syne;font-weight:400 800;src:${font("syne", `syne-${r}-wght-normal.woff2`)}}
@font-face{font-family:Geist;font-weight:100 900;src:${font("geist", `geist-${r}-wght-normal.woff2`)}}`,
  )
  .join("\n");

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const html = ({ eyebrow, title, footer, dark = true }) => `<!doctype html><html><head><meta charset="utf-8">
<style>${FONT_CSS}
  *{margin:0;box-sizing:border-box}
  body{width:1200px;height:630px;font-family:Geist,system-ui,sans-serif;background:${dark ? "#0F1115" : "#FDF8F8"};color:${dark ? "#fff" : "#0F1115"};
    display:flex;flex-direction:column;justify-content:space-between;padding:72px 80px;position:relative;overflow:hidden}
  body:after{content:"";position:absolute;right:-160px;top:-160px;width:560px;height:560px;border-radius:50%;background:radial-gradient(circle,rgba(198,20,7,.45),transparent 70%)}
  .brand{font-family:Syne,sans-serif;font-size:34px;font-weight:700;letter-spacing:-.5px}
  .brand span{color:#C61407}
  .eyebrow{font-size:22px;font-weight:600;letter-spacing:4px;text-transform:uppercase;color:#C61407;margin-bottom:22px}
  h1{font-family:Syne,sans-serif;font-size:${"TITLE_SIZE"}px;line-height:1.08;letter-spacing:-1px;max-width:1000px}
  .foot{display:flex;justify-content:space-between;font-size:24px;color:${dark ? "#9CA3AF" : "#5B6270"};position:relative;z-index:1}
</style></head><body>
  <div class="brand">The Brands<span>Way</span></div>
  <div><div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(title)}</h1></div>
  <div class="foot"><span>${esc(footer)}</span><span>thebrandsway.com</span></div>
</body></html>`;

const jobs = [
  {
    file: join(OUT_OG, "default.jpg"),
    eyebrow: "The BrandsWay · Aligarh",
    title: "Aligarh's growth marketing agency",
    footer: "Social media · SEO · Ads · Branding · Automation",
  },
  {
    file: join(OUT_OG, "pricing.jpg"),
    eyebrow: "Plans & pricing",
    title: "Clear monthly plans from ₹8,000",
    footer: "Lite · Starter · Growth · Premium",
  },
  ...LANDING_PAGE_ORDER.map((path) => ({
    file: join(OUT_OG, `${path.slice(1)}.jpg`),
    eyebrow: LANDING_PAGES[path].serviceName,
    title: `${LANDING_PAGES[path].serviceName} in Aligarh`,
    footer: LANDING_PAGES[path].pricing.from ? `Plans from ${LANDING_PAGES[path].pricing.from}/month` : "Quoted per project",
  })),
  ...localSeoBlogPosts.map((post, i) => ({
    file: join(OUT_BLOG, `${post.slug}.webp`),
    eyebrow: post.category,
    title: post.title,
    footer: "The BrandsWay blog",
    dark: i % 2 === 0,
  })),
];

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });
for (const job of jobs) {
  const size = job.title.length > 60 ? 58 : job.title.length > 36 ? 68 : 84;
  await page.setContent(html(job).replace("TITLE_SIZE", size), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const webp = job.file.endsWith(".webp");
  await page.screenshot({ path: job.file, type: webp ? "webp" : "jpeg", quality: webp ? 80 : 86 });
  console.log("[images]", job.file.slice(ROOT.length + 1));
}
await browser.close();
