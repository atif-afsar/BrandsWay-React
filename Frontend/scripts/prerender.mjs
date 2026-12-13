/**
 * Post-build prerender (audit SEO-01/02/04/09).
 *
 * 1. Serves dist/ locally and opens every route in headless Chrome.
 * 2. Saves the fully rendered HTML (own <title>, meta, canonical, JSON-LD, body text):
 *      /            → dist/index.html
 *      /about-us    → dist/about-us.html
 *      /blog/<slug> → dist/blog/<slug>.html
 *      (unknown)    → dist/404.html
 *    .htaccess maps clean URLs to these files and serves 404.html with a real 404 status.
 * 3. Writes sitemap.xml with a real lastmod per URL (git date of the page's source files,
 *    or the post's dateModified for blog posts).
 *
 * Browser: Puppeteer's own Chrome, or set PRERENDER_BROWSER to a Chrome/Edge executable.
 */
import http from "node:http";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, statSync } from "node:fs";
import { dirname, join, extname, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";
import { STATIC_SITEMAP_PATHS, BLOG_SLUGS, SITEMAP_SOURCES } from "../src/seo/sitemap-paths.js";

const SITE = "https://thebrandsway.com";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = process.env.PRERENDER_DIST ? join(ROOT, process.env.PRERENDER_DIST) : join(ROOT, "dist");
const NOT_FOUND_PROBE = "/__prerender-404__";
const TODAY = new Date().toISOString().slice(0, 10);

if (!existsSync(join(DIST, "index.html"))) {
  console.error("[prerender] dist/index.html not found. Run `vite build` first.");
  process.exit(1);
}

/* ── tiny static server: real files, otherwise the untouched SPA template ── */
const TEMPLATE = readFileSync(join(DIST, "index.html"), "utf8");
if (TEMPLATE.includes("data-prerender")) {
  console.error("[prerender] dist/ is already prerendered. Run the full `npm run build` again.");
  process.exit(1);
}
const MIME = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".xml": "application/xml", ".txt": "text/plain",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".avif": "image/avif", ".gif": "image/gif", ".ico": "image/x-icon",
  ".woff": "font/woff", ".woff2": "font/woff2", ".mp4": "video/mp4", ".webm": "video/webm",
};
const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = normalize(join(DIST, urlPath));
  if (file.startsWith(DIST) && urlPath !== "/" && existsSync(file) && statSync(file).isFile()) {
    res.writeHead(200, { "Content-Type": MIME[extname(file).toLowerCase()] || "application/octet-stream" });
    res.end(readFileSync(file));
    return;
  }
  res.writeHead(200, { "Content-Type": MIME[".html"] });
  res.end(TEMPLATE);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const ORIGIN = `http://127.0.0.1:${server.address().port}`;

/* ── browser ── */
async function launchBrowser() {
  const candidates = [
    process.env.PRERENDER_BROWSER,
    undefined, // Puppeteer's bundled Chrome
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/google-chrome",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ];
  let lastErr;
  for (const executablePath of candidates) {
    if (executablePath && !existsSync(executablePath)) continue;
    try {
      return await puppeteer.launch({ headless: true, executablePath, args: ["--no-sandbox"] });
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}
const browser = await launchBrowser();
const userAgent = `${await browser.userAgent()} BrandsWayPrerender`;

async function render(route) {
  const page = await browser.newPage();
  await page.setUserAgent(userAgent);
  await page.setViewport({ width: 1366, height: 900 });
  await page.setRequestInterception(true);
  page.on("request", (req) => {
    // Media, maps and analytics don't affect the HTML; skipping them keeps the build fast.
    const type = req.resourceType();
    if (type === "media" || (!req.url().startsWith(ORIGIN) && type !== "stylesheet" && type !== "font")) req.abort();
    else req.continue();
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.goto(ORIGIN + route, { waitUntil: "networkidle0", timeout: 60000 });
  // Helmet has written this page's meta, and the route chunk has replaced the fallback.
  try {
    await page.waitForFunction(
      () => document.querySelector('meta[name="robots"]') && document.querySelector("#root main, #root section, #root h1"),
      { timeout: 30000 },
    );
  } catch (err) {
    const state = await page.evaluate(() => ({
      title: document.title,
      metaDescription: !!document.querySelector('meta[name="description"]'),
      root: document.getElementById("root")?.innerHTML.slice(0, 300),
    }));
    console.error(`[prerender] ${route} never finished rendering`, state, errors);
    throw err;
  }
  await new Promise((r) => setTimeout(r, 300));

  const result = await page.evaluate(() => {
    document.querySelectorAll("style[data-styled]").forEach((el) => el.remove());
    document.documentElement.removeAttribute("class");
    document.documentElement.removeAttribute("style");
    // Adjacent text nodes (e.g. {label}{" "}) merge into one when serialized, and React then fails
    // to hydrate. Separate them with <!-- -->, the same marker React's server renderer uses.
    const walker = document.createTreeWalker(document.getElementById("root"), NodeFilter.SHOW_TEXT);
    const adjacent = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (n.previousSibling?.nodeType === Node.TEXT_NODE) adjacent.push(n);
    }
    adjacent.forEach((n) => n.parentNode.insertBefore(document.createComment(" "), n));
    // Tags React adds per page. main.jsx removes these before hydrating, because React adds them again.
    const TEMPLATE_META = new Set(["viewport", "google-site-verification", "author", "theme-color"]);
    document.head
      .querySelectorAll('title, link[rel="canonical"], meta[property], meta[name]')
      .forEach((el) => {
        if (!TEMPLATE_META.has(el.getAttribute("name"))) el.setAttribute("data-prerender", "");
      });
    let dateModified = null;
    for (const s of document.querySelectorAll('script[type="application/ld+json"]')) {
      const m = s.textContent.match(/"dateModified":"(\d{4}-\d{2}-\d{2})/);
      if (m) dateModified = m[1];
    }
    return {
      html: "<!doctype html>\n" + document.documentElement.outerHTML,
      title: document.title,
      canonical: document.querySelector('link[rel="canonical"]')?.href || null,
      h1: document.querySelectorAll("h1").length,
      dateModified,
    };
  });
  await page.close();
  if (errors.length) console.warn(`[prerender] ${route}: page errors →`, errors.slice(0, 3));
  return result;
}

const outFile = (route) => {
  if (route === "/") return join(DIST, "index.html");
  if (route === NOT_FOUND_PROBE) return join(DIST, "404.html");
  return join(DIST, `${route.replace(/^\//, "")}.html`);
};

/* ── render everything ── */
const routes = [...STATIC_SITEMAP_PATHS, ...BLOG_SLUGS.map((s) => `/blog/${s}`), NOT_FOUND_PROBE];
const rendered = {};
const problems = [];
for (const route of routes) {
  const r = await render(route);
  rendered[route] = r;
  const expected = route === NOT_FOUND_PROBE ? null : SITE + (route === "/" ? "/" : route);
  if (r.canonical !== expected) problems.push(`${route}: canonical ${r.canonical} (expected ${expected})`);
  if (r.h1 !== 1) problems.push(`${route}: ${r.h1} <h1> elements`);
  console.log(`[prerender] ${route.padEnd(58)} ${r.title}`);
}
await browser.close();
server.close();

for (const route of routes) {
  const file = outFile(route);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, rendered[route].html, "utf8");
}
// The template's precompressed copies no longer match the prerendered homepage.
for (const ext of [".gz", ".br"]) rmSync(join(DIST, `index.html${ext}`), { force: true });

/* ── sitemap ── */
function gitDate(paths) {
  try {
    const dirty = execFileSync("git", ["status", "--porcelain", "--", ...paths], { cwd: ROOT, encoding: "utf8" }).trim();
    if (dirty) return TODAY;
    const date = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...paths], { cwd: ROOT, encoding: "utf8" }).trim();
    return date || TODAY;
  } catch {
    return TODAY;
  }
}
const entries = [
  ...STATIC_SITEMAP_PATHS.map((path) => ({
    loc: path === "/" ? `${SITE}/` : `${SITE}${path}`,
    lastmod: gitDate(SITEMAP_SOURCES[path] || (path.startsWith("/services") ? SITEMAP_SOURCES.services : SITEMAP_SOURCES.landing)),
    priority: path === "/" ? "1.0" : SITEMAP_SOURCES[path] ? "0.7" : "0.9",
  })),
  ...BLOG_SLUGS.map((slug) => ({
    loc: `${SITE}/blog/${slug}`,
    lastmod: rendered[`/blog/${slug}`].dateModified || TODAY,
    priority: "0.6",
  })),
];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`).join("\n")}
</urlset>
`;
writeFileSync(join(DIST, "sitemap.xml"), xml, "utf8");
writeFileSync(join(ROOT, "public", "sitemap.xml"), xml, "utf8");

// Apache/IIS config (dotfiles are easy to miss when uploading; make sure they're in dist/).
for (const f of [".htaccess", "web.config"]) {
  if (existsSync(join(ROOT, "public", f))) copyFileSync(join(ROOT, "public", f), join(DIST, f));
}

console.log(`[prerender] wrote ${routes.length} pages + sitemap (${entries.length} URLs)`);
if (problems.length) {
  console.error("[prerender] checks failed:\n  " + problems.join("\n  "));
  process.exitCode = 1;
}
