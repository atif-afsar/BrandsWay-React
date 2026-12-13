# BrandsWay website: launch checklist

Branch `audit-fixes` covers audit Phases 0–8. This page lists what is left: the owner's content review, the upload, and Google Search Console.

## 1. Owner review before launch

Each item is draft copy or a claim that only the owner can confirm. Edit the file named, then rebuild (step 2).

| What | File |
|---|---|
| What each plan includes, and the pricing FAQs (minimum term, GST) | `Frontend/src/data/pricing.js` |
| Service page copy and "Plans from ₹X" on each page | `Frontend/src/data/landingPages.data.js` |
| Founder's note wording (About page) | `Frontend/src/Components/About/QuoteSection.jsx` |
| Blog author: currently **Yasir Ali, Founder**. Change it if someone else writes the posts | `Frontend/src/data/blogMeta.js` |
| "Your first 90 days" steps on the homepage | `Frontend/src/Components/Home/HomeJourney.jsx` |
| Homepage FAQ answers | `Frontend/src/data/homeFaq.js` |
| Client summaries, and the industry tag on each portfolio item | `Frontend/src/data/clients.json`, `Frontend/src/data/work.js` |
| Plain-language Terms (including the ad-spend clause) and Privacy | `Frontend/src/Components/common/TermsAndConditions.jsx`, `PrivacyPolicy.jsx` |

### Content that appears automatically once you add it

Until you add these, the matching sections stay hidden. Nothing shows a placeholder or a zero.

- **Case-study numbers:** in `clients.json`, fill `results` with `{ "label": "Admission enquiries", "value": "2×", "period": "Mar–May 2026" }`. The homepage switches from "Recent work" to "Case studies".
- **Testimonials:** fill `testimonial` in `clients.json` (quote, person, role, photo).
- **Client logos:** put them at `Frontend/public/clients/<slug>/logo.svg` and set `"logo"` in `clients.json`.
- **One-line results on portfolio items:** fill `RESULTS` in `Frontend/src/data/work.js`.
- **Team grid:** add people to `TEAM` in `Frontend/src/data/team.js`, with photos in `public/team/`.
- **Founding year:** set `FOUNDED_YEAR` in `team.js`.
- **Google Business Profile:** set `gbpUrl` in `Frontend/src/seo/business.js`. This adds the profile to the structured data and shows the "Read our reviews on Google" link. Add `aggregateRating` only with the real rating and review count from Google.

## 2. Build

```bash
cd Frontend
npm install
npm run build          # vite build + prerender every page + sitemap
```

The build fails if any page has a wrong canonical or doesn't have exactly one H1. The output in `Frontend/dist/` contains 28 HTML pages, `sitemap.xml`, `robots.txt` and `.htaccess`.

If you change a service name, price or local blog post title, run `npm run images` first. This regenerates the share images in `public/og/` and the blog covers.

## 3. Deploy

1. **Backend first (Vercel).** Deploy `Backend/`. In Vercel, check that `EMAIL_USER` and `EMAIL_PASS` are set. The new contact form sends phone, business, service and budget, and the backend now requires a phone number or an email.
2. **Frontend (GoDaddy):** upload the **contents** of `Frontend/dist/` to `public_html/`.
   - `.htaccess` is a hidden file. Make sure it is uploaded; without it, clean URLs, 301s and the 404 page won't work.
   - Remove old files from earlier deploys. In particular, an old `index.html.gz` or `.br` file must not remain.
3. **Smoke test on the live site:**
   - `https://thebrandsway.com/seo-company-aligarh`: View Source shows its own `<title>` and canonical.
   - `https://thebrandsway.com/pr-agency-aligarh` 301-redirects to `/branding-agency-aligarh`, and `/google-ads-agency-aligarh` to `/performance-marketing-agency-aligarh`.
   - `https://thebrandsway.com/courses` shows the 404 page with HTTP status 404.
   - Send a real test enquiry through `/contact-us` and check that the email arrives.
   - Tap the WhatsApp button on a phone.

## 4. Google Search Console (owner, after launch: audit SEO-11)

1. Sitemaps → submit `https://thebrandsway.com/sitemap.xml`.
2. URL Inspection → Request indexing for:
   - `/`
   - `/social-media-marketing-aligarh`
   - `/seo-company-aligarh`
   - `/performance-marketing-agency-aligarh`
   - `/branding-agency-aligarh`
   - `/ai-automation-agency-aligarh`
   - `/pricing`
3. Check **Pages → Page indexing** once a week for 4 weeks.

## Results measured before launch (local, Lighthouse 12, mobile)

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home | 90 | 100 | 100 | 100 |
| About | 93 | 100 | 100 | 100 |
| Portfolio | 92 | 100 | 100 | 100 |
| Pricing | 93 | 100 | 100 | 100 |
| Blog index | 92 | 100 | 100 | 100 |
| SEO service page | 94 | 100 | 100 | 100 |
| Blog post | 92 | 100 | 100 | 100 |
| Contact | 95 | 100 | 100 | 100 |

The homepage transfers about 330 KB on first load (target under 1.5 MB). Expect live scores to differ somewhat because of GoDaddy's server speed.
