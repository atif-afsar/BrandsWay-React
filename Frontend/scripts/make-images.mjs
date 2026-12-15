/**
 * Renders branded 1200×630 images with Puppeteer (audit SEO-08):
 *   public/og/default.jpg, public/og/<page>.jpg  → Open Graph / Twitter share images
 *   public/blogs/<slug>.webp                      → covers for posts that have no image of their own
 * Run after changing titles: `npm run images`. Output is committed; the build doesn't run this.
 */
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";
import { LANDING_PAGES, LANDING_PAGE_ORDER } from "../src/data/landingPages.data.js";
import { localSeoBlogPosts } from "../src/utils/localSeoBlogPosts.js";
import { GLOBAL_SERVICES } from "../src/data/globalServices.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_OG = join(ROOT, "public/og");
const OUT_BLOG = join(ROOT, "public/blogs");
mkdirSync(OUT_OG, { recursive: true });

// Self-hosted fonts, inlined so rendering never waits on the network.
const font = (pkg, file) => `url(data:font/woff2;base64,${readFileSync(join(ROOT, "node_modules/@fontsource-variable", pkg, "files", file)).toString("base64")}) format("woff2")`;
const FONT_CSS = ["latin", "latin-ext"]
  .map((r) => `@font-face{font-family:Geist;font-weight:100 900;src:${font("geist", `geist-${r}-wght-normal.woff2`)}}`)
  .join("\n");

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Redesign look: ink background, crimson glow top-left, thin horizon arc, large light Geist headline.
const html = ({ eyebrow, title, footer, dark = true }) => `<!doctype html><html><head><meta charset="utf-8">
<style>${FONT_CSS}
  *{margin:0;box-sizing:border-box}
  body{width:1200px;height:630px;font-family:Geist,system-ui,sans-serif;background:${dark ? "#08090B" : "#F7F6F4"};color:${dark ? "#fff" : "#08090B"};
    display:flex;flex-direction:column;justify-content:space-between;padding:68px 80px;position:relative;overflow:hidden}
  .glow{position:absolute;left:-260px;top:-320px;width:900px;height:900px;border-radius:50%;filter:blur(40px);
    background:radial-gradient(closest-side,rgba(198,20,7,${dark ? ".95" : ".55"}),rgba(122,10,3,${dark ? ".5" : ".2"}) 45%,transparent 100%)}
  svg.arc{position:absolute;left:0;bottom:0;width:1200px;height:330px}
  .brand,.mid,.foot{position:relative;z-index:1}
  .brand{display:flex;align-items:center;gap:12px;font-size:30px;font-weight:500;letter-spacing:-.5px}
  .brand svg{width:26px;height:26px}
  .tag{display:inline-block;border:1px solid ${dark ? "rgba(255,255,255,.25)" : "rgba(8,9,11,.2)"};border-radius:999px;padding:8px 20px;font-size:20px;margin-bottom:26px;color:${dark ? "rgba(255,255,255,.8)" : "rgba(8,9,11,.7)"}}
  h1{font-weight:300;font-size:${"TITLE_SIZE"}px;line-height:1.02;letter-spacing:-.045em;max-width:1040px}
  .foot{display:flex;justify-content:space-between;font-size:22px;color:${dark ? "rgba(255,255,255,.55)" : "#5B6270"}}
</style></head><body>
  <div class="glow"></div>
  <svg class="arc" viewBox="0 0 1200 330" fill="none"><defs><linearGradient id="a" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#ffb3ad" stop-opacity=".5"/><stop offset=".8" stop-color="${dark ? "#fff" : "#C61407"}" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="M0 330 C 320 120, 820 40, 1200 70" stroke="url(#a)" stroke-width="1.6"/></svg>
  <div class="brand"><svg viewBox="0 0 40 40"><path d="M20 0 C21.5 13 27 18.5 40 20 C27 21.5 21.5 27 20 40 C18.5 27 13 21.5 0 20 C13 18.5 18.5 13 20 0Z" fill="#FF5A4D"/></svg>The BrandsWay</div>
  <div class="mid"><div class="tag">+ ${esc(eyebrow)}</div><h1>${esc(title)}</h1></div>
  <div class="foot"><span>${esc(footer)}</span><span>thebrandsway.com</span></div>
</body></html>`;

const jobs = [
  {
    file: join(OUT_OG, "default.jpg"),
    eyebrow: "Growth marketing agency",
    title: "Your Digital Growth Partner",
    footer: "Trusted by 120+ brands",
  },
  {
    file: join(OUT_OG, "pricing.jpg"),
    eyebrow: "Plans & pricing",
    title: "Clear monthly plans from ₹8,000",
    footer: "Lite · Starter · Growth · Premium",
  },
  {
    file: join(OUT_OG, "services.jpg"),
    eyebrow: "Services",
    title: "Everything you need to grow",
    footer: "Social · SEO · Ads · Branding · Automation · Websites",
  },
  ...GLOBAL_SERVICES.map((svc) => ({
    file: join(OUT_OG, `${svc.path.slice(1)}.jpg`),
    eyebrow: svc.name,
    title: svc.h1,
    footer: "Trusted by 120+ brands",
  })),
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

// Puppeteer's bundled Chrome first, then a locally installed Chrome or Edge (same order as prerender.mjs).
async function launchBrowser() {
  const candidates = [process.env.PRERENDER_BROWSER, undefined, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"];
  let lastErr;
  for (const executablePath of candidates) {
    if (executablePath && !existsSync(executablePath)) continue;
    try {
      return await puppeteer.launch({ headless: true, executablePath });
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}
const browser = await launchBrowser();
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });
for (const job of jobs) {
  const size = job.title.length > 60 ? 62 : job.title.length > 36 ? 76 : 96;
  await page.setContent(html(job).replace("TITLE_SIZE", size), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  mkdirSync(dirname(job.file), { recursive: true });
  const webp = job.file.endsWith(".webp");
  await page.screenshot({ path: job.file, type: webp ? "webp" : "jpeg", quality: webp ? 80 : 86 });
  console.log("[images]", job.file.slice(ROOT.length + 1));
}
await browser.close();
