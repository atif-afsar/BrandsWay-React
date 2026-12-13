# BrandsWay Audit: Execution Plan

Source: `BrandsWay_Website_Audit_Dec2026.md` / `.pdf` (same content). Fix IDs below match the audit.

**Status (13 Dec 2026):** Phases 0–8 are done on branch `audit-fixes`. What's left is the owner's review, the upload and Search Console. See `LAUNCH_CHECKLIST.md`.

## Decisions (confirmed by owner, 13 Dec 2026)

| Question | Decision |
|---|---|
| PR in the brand line | **Drop PR.** Tagline is "Growth Marketing Agency". `/pr-agency-aligarh` 301 redirects to `/branding-agency-aligarh` |
| Hosting | **GoDaddy (Apache).** Redirects and 404 handling go in `.htaccess` |
| AI Assistant bubble | **Remove.** Only a floating WhatsApp button |
| Pricing | **Use the audit prices:** Lite ₹8K · Starter ₹12K · Growth ₹20K ("Most chosen") · Premium ₹35K per month. Claude drafts what each plan includes; the owner checks it before launch |
| Real content not yet supplied (logos, testimonials, case studies, numbers, team) | Build these sections data-driven and **hidden until real, approved data exists** (`approvedByClient`). Never show placeholder or 0 values |

## Problems found in the code beyond the audit

1. **There are two canonicals.** `react-helmet-async` / `SEOHead` already sets per-page canonicals. `index.html` also hard-codes canonical, OG, keywords and JSON-LD for the homepage, and that copy wins in the raw HTML.
2. **The review schema looks made up.** `seo/business.js` declares `aggregateRating` 5★ / 11 reviews, and `GBP_ALIGNED_REVIEWS` contains made-up reviews by anonymous authors that are published as Review JSON-LD. This breaks Google's structured-data policy. Remove it until the real Google Business Profile (GBP) data is confirmed.
3. `BlogDetail.jsx` uses cartoon author avatars from dicebear.
4. `Hero.jsx`, `TermsAndConditions.jsx` and `PrivacyPolicy.jsx` each `@import` Poppins again inside the component.
5. `BrandsWayLoader` is also the `Suspense` fallback, so the full loader appears on every route change.
6. `Frontend/dist.zip` is staged in git, and `public/hero/Untitled.pdf` (4.6 MB) is deployed with the site.
7. Backend `/contact` puts raw user input into the email HTML without escaping, and sends with `from: email`. Fix both when adding the new form fields.
8. Six blog posts use `/hero/bg2.jpg` (923 KB) as their image.

---

## Phase 0: Housekeeping

- Create branch `audit-fixes`. Unstage `Frontend/dist.zip` and add `dist.zip` to `.gitignore`.
- Delete `public/hero/Untitled.pdf`.
- Run a baseline `npm run build` and a Lighthouse score, to compare against at the end.

## Phase 1: SEO foundation (P0): SEO-01, 02, 03, 04, 05, 06, 07, 09

1. **Clean `index.html`:** remove the canonical, OG/Twitter tags, keywords, the hard-coded JSON-LD and the old title. Keep the charset, viewport, the Google verification tag and the font preload.
2. **One meta source:** create `src/seo/routesMeta.js` with the B4 titles and descriptions for every route, including Terms, Privacy, 404 and every blog post. Remove `keywords` from `SEOHead`.
3. **Prerender (SEO-02, option A):** add a post-build script `scripts/prerender.mjs` that uses Puppeteer:
   - serve `dist/`, visit every route in the sitemap and write the HTML to `dist/<route>/index.html`
   - skip the intro loader and the WhatsApp/popup UI during prerender (`navigator.webdriver` / a `?prerender` flag)
   - `main.jsx`: use `hydrateRoot` when `#root` already has children, otherwise `createRoot`
4. **Real 404 (SEO-04):** add a `NotFound` page plus a `*` route (`noindex`), prerendered to `dist/404.html`.
5. **`.htaccess` for GoDaddy:**
   - `DirectorySlash Off`, then rewrite `/about-us` → `/about-us/index.html`, so URLs keep no trailing slash and the canonicals match
   - `ErrorDocument 404 /404.html`, with no SPA catch-all to `index.html` any more
   - 301 redirects: `/google-ads-agency-aligarh` → `/performance-marketing-agency-aligarh`, `/pr-agency-aligarh` → `/branding-agency-aligarh`, `/home` → `/`, `/our-work` → `/portfolio`
   - keep the existing caching and gzip rules; update `web.config` to match, as a fallback
6. **Headings (SEO-05):** one H1 per page. Shorten the homepage H1. Add an H1 to `/insights`. Render mobile and desktop variants with CSS instead of duplicate H2s.
7. **Schema (SEO-07):** expand `localBusinessSchema` (geo, openingHours, telephone, `priceRange: "₹₹"`, `sameAs` + GBP). Add `Service` on service pages, `FAQPage` where FAQs are visible, and `BlogPosting` on posts. **Remove** `aggregateRating` and `GBP_ALIGNED_REVIEWS` until real numbers arrive.
8. **Sitemap (SEO-09):** build it from `routesMeta` plus blog data, using a real `lastmod` per page. Add the new pages and drop the URLs that now redirect.

**Done when:** after the build, `dist/seo-company-aligarh/index.html` contains its own `<title>` and canonical plus the body text, checked on 5 URLs. `/random-xyz` returns 404 on the local Apache test or on the live site.

## Phase 2: Trust & honesty (P0): TRUST-01 to 10

| ID | Change |
|---|---|
| 01 | Remove the Unsplash face stack from `Hero.jsx` |
| 02 | Remove the dicebear avatars (Navbar, Hero, BlogDetail). Use a real team-lead photo when one is supplied, otherwise no avatar |
| 03/04 | Delete the `WhyChooseUs` "Agency Advantage" block (Forbes, crisis management, keynotes, growth scaling) |
| 05 | Remove the `Results` "Real Numbers" counters until real data exists. Later, render the final value in the HTML |
| 06 | Hero: drop "50+ / 98% / 5★" unless the owner confirms them. Link the rating to GBP |
| 07 | About: replace "global powerhouse / 12+ years". Claude drafts a plain-language story with `[FOUNDING YEAR]` gaps for the owner to fill |
| 08 | Rewrite the About quote section as a first-person founder's note. Client praise moves to Testimonials |
| 09 | Insights: rename "Featured case study" to "Featured article" |
| 10 | Terms and Privacy: plain, local wording. Remove "global partners" and "visionary founders" |

Also remove "PR" from the navbar sub-label, the footer, schema descriptions and meta.

## Phase 3: Navigation & conversion (P0): NAV-01 to 05 + Contact

- **Menu:** Home · Services ▾ (5) · Work · Pricing · About · Blog · Contact. The CTA **"Get Free Audit"** opens WhatsApp with the pre-filled message. Fix the tablet wrap at about 800 px (NAV-04).
- **Remove** `CoursesLaunchPopup` and the "Courses" menu item. "BrandsWay Skills" becomes a footer link.
- **Remove** the AI `Assistant` from `App.jsx`. The Backend `/chat` endpoint stays but goes unused.
- **New `WhatsAppFloat`** component on every page: 56 px tap target, sticky on mobile.
- **Footer (NAV-05):** the 5 services, address, hours, Maps link, socials and the Skills link.
- **Contact form:** Name, Phone/WhatsApp (required), Business, Service (5), Budget (4 ranges), Message, Email (optional). Show a success message, with a "Continue on WhatsApp" link that carries a pre-filled summary. "Schedule Call" opens WhatsApp. Show hours and the GBP link.
- **Backend** `api/contact.js` + `server.js`: accept the new fields, escape the HTML, use a fixed `from` with `replyTo` set to the lead. *(Google Sheets logging: a later option that needs an Apps Script URL from the owner.)*

## Phase 4: Services, Pricing, clients data (B3, SEO-10, B8)

- `landingPages.data.js` holds 5 core services plus 2 hubs:
  - **Social Media Marketing** (rewrite)
  - **SEO & Local SEO** (adds a GBP section)
  - **Performance Marketing** (new page that absorbs the Google Ads content)
  - **Branding & Design** (absorbs the PR content)
  - **AI Automation** (new)
  - Hubs: Website Development as an add-on page, and Digital Marketing linking to all 5
- Template for each service page: problem → what we do → deliverables → process → case study (hidden if none is approved) → "Plans from ₹X" → 5–8 visible FAQs → CTA. **Claude drafts 900–1,400 words per page; the owner reviews them.**
- **Pricing page** `/pricing`: 4 plans, an "Every plan includes" strip, add-ons, "How we work together" and an FAQ.
- **`src/data/clients.json`:** add all 10 clients from B8, each with `approvedByClient: false`. Build these components:
  - `ClientLogoStrip`
  - `CaseStudyCards`
  - `Testimonials`
  - `/work/:slug` case-study page

  Each one renders only approved clients and hides empty results.
- Remove Mobile App, Cloud, Email Marketing and Payment Solutions everywhere.

## Phase 5: Homepage rebuild (B5)

New order: Hero → Logo strip* → 5 Services → Case studies* → Reels (posters, `preload="none"`, max 4) → 90-day journey → Testimonials* → Pricing teaser → FAQ (answers visible) → Final CTA.
(*hidden until approved data exists)

Remove: the services marquee, the 8-service grid, Agency Advantage, the `ScrollFillSection` word-by-word ethos paragraph and the face stack.
Hero: the new H1 and sub-line from the audit on a clean off-white or black background (UI-04), with "Get Free Audit" and "See Our Work".

## Phase 6: About, Work, Blog

- **About:** a story with the owner's facts, a team grid (shown once photos are supplied), values in plain words, industries served.
- **Work:** a one-line result per item (only where approved), industry filters (Education / Food / Fashion / Real estate) and reel posters.
- **Blog:** rename it in the menu and keep the `/insights` URL. Add the H1, a grid of all 12 posts with images and dates, an author box (real name), an "updated" date, 2 internal service links per post and a CTA box.

## Phase 7: Design & speed (B6, B7)

- **Tokens (UI-01)** as CSS variables plus a Tailwind theme.
- **Fonts (UI-02/PERF-05):** Syne + Geist, self-hosted with `@fontsource`, with the heading font preloaded. Remove Poppins, Playfair and Material Symbols, and swap every `material-symbols-outlined` icon (about 20 uses) for `lucide-react`, which is already installed.
- **Loader (UI-03):** show it only on the first visit, max 0.6 s. Use a light skeleton as the route `Suspense` fallback.
- **Images (PERF-01/02/03/06):**
  - a `sharp` script that outputs WebP/AVIF versions, keeping `bg2` ≤ 150 KB with `fetchpriority="high"`
  - lazy-load images below the fold
  - per-page images load only on their own page
  - SVG logo plus 32 px and 180 px favicons
  - a 1200×630 OG image, plus one per service
- **Motion (UI-05):** respect `prefers-reduced-motion`. Don't hide content until the user scrolls.
- **Mobile (UI-06):** check at 360–414 px, 44 px tap targets, no horizontal scroll.
- **Copy tone (UI-07):** a pass over all text.

## Phase 8: Verify & launch

- `npm run build`, then check the prerendered HTML on 5+ URLs, the 404 and the 301s (local Apache, or the live site after upload).
- Lighthouse mobile targets: Performance ≥ 85, SEO ≥ 95, Accessibility ≥ 90. Homepage < 1.5 MB.
- Upload `dist/` to GoDaddy, **including `.htaccess`**.
- **Owner:** submit the sitemap in Google Search Console and request indexing for the home page, the 5 service pages and Pricing. Check weekly for 4 weeks (SEO-11).

---

## Owner to-do (content only the owner can provide)

- [ ] Client logos + written permission (10 clients in B8)
- [ ] 2–3 original reel MP4s per client
- [ ] 4–6 testimonials (name, business, photo, optional video)
- [ ] 3 case studies with real numbers (Gravity Classes, Islamic Mission School, Barkaas suggested)
- [ ] Team photos (5) with names and roles, plus a team-lead photo for the CTA
- [ ] Google Business Profile link, plus the real rating and review count
- [ ] Founding year and the true story; confirm or drop "50+ founders / projects"
- [ ] Review the drafted service-page copy and the pricing inclusions before launch
