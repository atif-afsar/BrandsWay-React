import React, { useMemo } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { MapPin } from "lucide-react";
import { SEOHead } from "../seo/SEOHead";
import { SITE_ORIGIN, GLOBAL_AREA, waHref } from "../seo/business.js";
import { organizationSchema, websiteSchema, breadcrumbSchema, serviceSchemaForPage, faqPageSchema } from "../seo/schemaBuilders.js";
import { getGlobalService, SHARED_PROCESS } from "../data/globalServices";
import { CORE_SERVICES, EXTRA_SERVICES } from "../data/services";
import { LANDING_PAGES } from "../data/landingPages.data";
import { Glow, HorizonArc, TagPill, Eyebrow, Heading, PillButton, Container } from "../ui/kit";
import LogoWall from "../ui/LogoWall";
import FaqList from "../Components/common/FaqList";
import HomeCta from "../Components/Home/HomeCta";

/** Global service page (/services/<name>), REDESIGN_PLAN §2. Links to the matching Aligarh page for local search. */
export default function ServicePage() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "");
  const svc = getGlobalService(path);
  const meta = [...CORE_SERVICES, ...EXTRA_SERVICES].find((s) => s.globalPath === path);
  const cityPath = meta?.path;
  const from = cityPath ? LANDING_PAGES[cityPath]?.pricing?.from : null;
  const url = SITE_ORIGIN + path;

  const jsonLd = useMemo(() => {
    if (!svc) return [];
    return [
      {
        "@context": "https://schema.org",
        "@graph": [
          organizationSchema(),
          websiteSchema(),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: svc.name, url: path },
          ]),
          serviceSchemaForPage({
            name: svc.name,
            serviceType: svc.name,
            description: svc.metaDescription,
            url,
            lowPrice: from ? Number(from.replace(/\D/g, "")) : null,
            areaServed: GLOBAL_AREA,
          }),
          faqPageSchema(svc.faqs),
        ],
      },
    ];
  }, [svc, path, url, from]);

  if (!svc) return <Navigate to="/services" replace />;

  return (
    <main className="bg-paper">
      <SEOHead title={svc.metaTitle} description={svc.metaDescription} canonicalPath={path} ogType="website" ogImage={`/og${path}.jpg`} jsonLd={jsonLd} />

      <section className="relative isolate overflow-hidden bg-ink pb-40 pt-36 text-white lg:pt-44">
        <Glow strong className="-left-48 -top-64 h-[720px] w-[720px]" />
        <HorizonArc className="bottom-0 left-0 h-1/2 w-full" />
        <Container className="relative">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/50">
              <li><Link to="/" className="inline-block py-2 hover:text-white">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link to="/services" className="inline-block py-2 hover:text-white">Services</Link></li>
              <li aria-hidden>/</li>
              <li className="text-white/80">{svc.name}</li>
            </ol>
          </nav>
          <TagPill dark className="mt-8">{svc.name}</TagPill>
          <h1 className="display mt-8 max-w-5xl text-[46px] sm:text-[72px] lg:text-[92px]">{svc.h1}</h1>
          <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-white/60">{svc.intro}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <PillButton href={waHref(`Hi BrandsWay, I'd like a free audit for ${svc.name}`)} variant="red">
              Get a free audit
            </PillButton>
            <PillButton to="/pricing" variant="ghost">
              {from ? `Plans from ${from}/mo` : "See pricing"}
            </PillButton>
          </div>
        </Container>
      </section>

      <section className="relative z-10 -mt-24 px-3 sm:px-5" aria-labelledby="svc-outcomes">
        <div className="mx-auto max-w-[1360px] rounded-[28px] bg-white px-6 py-16 sm:px-12 lg:px-16 lg:py-20">
          <Eyebrow>What changes</Eyebrow>
          <h2 id="svc-outcomes" className="sr-only">What changes for your business</h2>
          <ul className="mt-10 grid border-t border-line md:grid-cols-3">
            {svc.outcomes.map((o, i) => (
              <li key={o.title} className="border-b border-line py-8 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0">
                <span className="text-sm text-muted">0{i + 1}</span>
                <h3 className="mt-6 text-[28px] font-light leading-tight tracking-[-0.03em] text-ink">{o.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{o.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 lg:py-32" aria-labelledby="svc-included">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <Eyebrow>Included</Eyebrow>
            <Heading id="svc-included" className="mt-5 text-ink">
              What you <span className="text-ink/35">get.</span>
            </Heading>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {svc.included.map((item, i) => (
              <li key={item} className="flex items-baseline gap-5 border-b border-line py-5 text-[18px] text-ink">
                <span className="text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="dot-grid bg-white py-24 lg:py-32" aria-labelledby="svc-process">
        <Container>
          <Eyebrow>Process</Eyebrow>
          <Heading id="svc-process" className="mt-5 text-ink">
            How we <span className="text-ink/35">work.</span>
          </Heading>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SHARED_PROCESS.map((s, i) => (
              <li key={s.title} className="rounded-[24px] border border-line bg-white p-8">
                <span className="text-sm text-muted">0{i + 1}</span>
                <h3 className="mt-8 text-[26px] font-light tracking-[-0.03em] text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <LogoWall className="bg-paper" />

      <section className="bg-paper py-24 lg:py-32" aria-labelledby="svc-faq">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <Heading id="svc-faq" className="mt-5 text-ink">
              Good <span className="text-ink/35">questions.</span>
            </Heading>
            {cityPath && (
              <Link to={cityPath} className="mt-10 inline-flex min-h-[44px] items-center gap-2 text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
                <MapPin className="h-4 w-4" aria-hidden />
                Based in Aligarh? See {svc.name.toLowerCase()} in Aligarh
              </Link>
            )}
          </div>
          <FaqList faqs={svc.faqs} />
        </Container>
      </section>

      <HomeCta title={`Let's talk ${svc.name.toLowerCase()}.`} />
    </main>
  );
}
