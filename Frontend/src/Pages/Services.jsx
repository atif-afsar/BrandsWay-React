import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SEOHead } from "../seo/SEOHead";
import { PAGE_META } from "../seo/routesMeta.js";
import { organizationSchema, websiteSchema, breadcrumbSchema } from "../seo/schemaBuilders.js";
import { SITE_ORIGIN } from "../seo/business.js";
import { CORE_SERVICES, EXTRA_SERVICES } from "../data/services";
import { getGlobalService } from "../data/globalServices";
import { LANDING_PAGES, LANDING_PAGE_ORDER, INDIA_PAGE_PATH, landingLabel } from "../data/landingPages.data";
import { Glow, HorizonArc, TagPill, Eyebrow, Container } from "../ui/kit";
import HomeCta from "../Components/Home/HomeCta";

const ALL = [...CORE_SERVICES, ...EXTRA_SERVICES];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      websiteSchema(),
      breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Services", url: "/services" },
      ]),
      {
        "@type": "ItemList",
        name: "The BrandsWay services",
        itemListElement: ALL.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: SITE_ORIGIN + s.globalPath })),
      },
    ],
  },
];

/** Services index (/services). */
export default function Services() {
  return (
    <main className="bg-paper">
      <SEOHead {...PAGE_META.services} ogImage="/og/services.jpg" jsonLd={jsonLd} />
      <section className="relative isolate overflow-hidden bg-ink pb-28 pt-36 text-white lg:pt-44">
        <Glow strong className="-left-48 -top-64 h-[720px] w-[720px]" />
        <HorizonArc className="bottom-0 left-0 h-1/2 w-full" />
        <Container className="relative">
          <TagPill dark>Services</TagPill>
          <h1 className="display mt-8 text-[56px] sm:text-[88px] lg:text-[112px]">
            Everything you need <span className="text-fade">to grow.</span>
          </h1>
          <p className="mt-8 max-w-lg text-[17px] leading-relaxed text-white/60">Six services, one team, one monthly report.</p>
        </Container>
      </section>

      <section className="bg-ink pb-24 text-white lg:pb-32" aria-label="All services">
        <Container>
          <ol className="border-t border-white/10">
            {ALL.map((s, i) => {
              const g = getGlobalService(s.globalPath);
              const from = LANDING_PAGES[s.path]?.pricing?.from;
              return (
                <li key={s.key} className="border-b border-white/10">
                  <Link to={s.globalPath} className="group grid items-center gap-3 rounded-2xl px-2 py-8 transition-colors hover:bg-white/[0.04] sm:grid-cols-[80px_1.2fr_1fr_auto] sm:gap-8 sm:px-5 sm:py-10">
                    <span className="text-sm text-white/40 group-hover:text-brand-on-dark">({String(i + 1).padStart(2, "0")})</span>
                    <span className="text-[28px] font-light tracking-[-0.02em] sm:text-[38px]">{s.name}</span>
                    <span className="text-sm text-white/50">
                      {g?.intro}
                      <span className="mt-2 block text-white/75">{from ? `From ${from}/month` : "Quoted per project"}</span>
                    </span>
                    <span className="hidden h-12 w-12 items-center justify-center rounded-full border border-white/15 transition-all group-hover:rotate-45 group-hover:border-brand group-hover:bg-brand sm:flex">
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <section className="py-20" aria-labelledby="local-pages">
        <Container>
          <Eyebrow>Local</Eyebrow>
          <h2 id="local-pages" className="mt-4 flex items-center gap-2 text-[22px] font-light text-ink">
            <MapPin className="h-5 w-5 text-brand" aria-hidden /> Aligarh and across India
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {[...LANDING_PAGE_ORDER, INDIA_PAGE_PATH].map((p) => (
              <li key={p}>
                <Link to={p} className="inline-flex min-h-[44px] items-center rounded-full border border-ink/15 px-4 text-sm text-ink hover:border-ink/50">
                  {landingLabel(LANDING_PAGES[p])}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <HomeCta />
    </main>
  );
}
