import React, { useMemo } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { ArrowRight, Check, Phone, MapPin, Globe } from "lucide-react";
import { SEOHead } from "../seo/SEOHead";
import { LANDING_PAGES, landingLabel } from "../data/landingPages.data";
import { getClient } from "../data/clientsData";
import { BUSINESS, SITE_ORIGIN, telHref, waHref, addressLine } from "../seo/business.js";
import {
  organizationSchema,
  websiteSchema,
  localBusinessSchema,
  breadcrumbSchema,
  faqPageSchema,
  serviceSchemaForPage,
} from "../seo/schemaBuilders.js";
import FaqList from "../Components/common/FaqList";
import ClientWork from "../Components/clients/ClientWork";
import { PageHero, PillButton, Glow } from "../ui/kit";

const RELATED_LABELS = { "/pricing": "Plans & pricing", "/contact-us": "Contact us", "/services": "All services", "/portfolio": "Our work" };
const relatedLabel = (p) => RELATED_LABELS[p] || (LANDING_PAGES[p] ? landingLabel(LANDING_PAGES[p]) : p);

const Section = ({ id, title, children, className = "" }) => (
  <section className={`max-w-5xl mx-auto px-6 mb-20 ${className}`} aria-labelledby={id}>
    <h2 id={id} className="mb-8 text-[30px] font-light leading-tight tracking-[-0.03em] text-ink sm:text-[40px]">
      {title}
    </h2>
    {children}
  </section>
);

/**
 * Service page template (audit SEO-10). One layout for every service; the copy lives in
 * landingPages.data.js and the client work in clients.json.
 */
const SeoServiceLanding = () => {
  const { pathname } = useLocation();
  const page = LANDING_PAGES[pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname];
  const canonical = page ? `${SITE_ORIGIN}${page.path}` : "";
  const waText = page ? `Hi BrandsWay, I'd like a free check-up for ${page.serviceName}` : undefined;

  const graphLd = useMemo(() => {
    if (!page) return null;
    const lowPrice = page.pricing.from ? Number(page.pricing.from.replace(/\D/g, "")) : null;
    return {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema(),
        websiteSchema(),
        localBusinessSchema(),
        {
          "@type": "WebPage",
          "@id": `${canonical}#webpage`,
          url: canonical,
          name: page.metaTitle,
          description: page.metaDescription,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
          about: { "@id": `${canonical}#service` },
        },
        breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: landingLabel(page), url: page.path },
        ]),
        serviceSchemaForPage({
          name: landingLabel(page),
          serviceType: page.serviceName,
          description: page.metaDescription,
          url: canonical,
          lowPrice,
          ...(page.place === "India" ? { areaServed: [{ "@type": "Country", name: "India" }] } : {}),
        }),
        faqPageSchema(page.faqs),
      ],
    };
  }, [page, canonical]);

  if (!page) return <Navigate to="/" replace />;

  const caseClient = getClient(page.caseStudyClient);
  const showcase = (page.showcaseClients || []).map(getClient).filter((c) => c?.website);

  return (
    <div className="bg-paper min-h-screen">
      <SEOHead title={page.metaTitle} description={page.metaDescription} canonicalPath={page.path} ogType="website" ogImage={`/og${page.path}.jpg`} jsonLd={graphLd ? [graphLd] : []} />

      <main className="pb-24">
        <PageHero
          breadcrumb={
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-white/50">
                <li><Link to="/" className="inline-block py-2 hover:text-white">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-white/80">{landingLabel(page)}</li>
              </ol>
            </nav>
          }
          tag={page.eyebrow}
          title={page.h1}
          intro={page.subheading}
          compact
        >
          <div className="mt-10 flex flex-wrap gap-3">
            <PillButton href={waHref(waText)} variant="red">Get a free audit</PillButton>
            <PillButton to="/pricing" variant="ghost">See plans &amp; pricing</PillButton>
          </div>
        </PageHero>
        <div className="h-16 lg:h-24" aria-hidden />

        {/* Problem */}
        <Section id="problem-heading" title={page.problem.title}>
          <div className="max-w-3xl space-y-4">
            {page.problem.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="text-muted leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </Section>

        {/* What we do */}
        <Section id="what-heading" title={page.whatWeDo.title}>
          {page.whatWeDo.intro && <p className="text-muted max-w-3xl mb-8 -mt-2">{page.whatWeDo.intro}</p>}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {page.whatWeDo.items.map((item) => (
              <article key={item.title} className="rounded-[22px] border border-line bg-white p-7 flex flex-col">
                <h3 className="mb-2 text-[20px] font-normal tracking-[-0.01em] text-ink">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed flex-1">{item.body}</p>
                {item.to && (
                  <Link to={item.to} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                    See {item.title} <ArrowRight className="w-4 h-4" aria-hidden />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </Section>

        {(page.extraSections || []).map((s, i) => (
          <Section key={s.title} id={`extra-heading-${i}`} title={s.title}>
            <div className="max-w-3xl space-y-4">
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="text-muted leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            {s.points && (
              <ol className="mt-8 border-t border-line">
                {s.points.map((pt, n) => (
                  <li key={pt.title} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[48px_1fr_1.4fr] sm:gap-6">
                    <span className="text-sm text-muted" aria-hidden>{String(n + 1).padStart(2, "0")}</span>
                    <h3 className="text-[20px] font-normal tracking-[-0.01em] text-ink">{pt.title}</h3>
                    <div className="text-sm leading-relaxed text-muted">
                      <p>{pt.body}</p>
                      {pt.to && (
                        <Link to={pt.to} className="mt-2 inline-flex items-center gap-1 py-1 font-semibold text-brand hover:underline">
                          {pt.linkText} <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </Section>
        ))}

        {/* Deliverables + process */}
        <section className="max-w-5xl mx-auto px-6 mb-16 grid lg:grid-cols-2 gap-8" aria-label="Deliverables and process">
          <div className="rounded-[24px] bg-white border border-line p-8">
            <h2 className="mb-6 text-[26px] font-light tracking-[-0.02em] text-ink">{page.deliverables.title}</h2>
            <ul className="space-y-3">
              {page.deliverables.items.map((d) => (
                <li key={d} className="flex gap-3 text-gray-700 text-sm leading-relaxed">
                  <Check className="w-5 h-5 shrink-0 text-brand" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[24px] bg-ink text-white p-8">
            <h2 className="mb-6 text-[26px] font-light tracking-[-0.02em]">{page.process.title}</h2>
            <ol className="space-y-5">
              {page.process.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-medium">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {caseClient && <ClientWork client={caseClient} />}

        {showcase.length > 0 && (
          <Section id="showcase-heading" title="Websites we've built">
            <div className="grid sm:grid-cols-2 gap-6">
              {showcase.map((c) => (
                <a
                  key={c.slug}
                  href={c.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl overflow-hidden border border-line bg-white hover:border-ink/40 transition-colors"
                >
                  {c.websiteImage && (
                    <img src={c.websiteImage} alt={`Website we built for a ${c.industry.toLowerCase()} brand`} loading="lazy" decoding="async" className="w-full aspect-[16/10] object-cover object-top" />
                  )}
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-normal text-ink">{c.industry}</h3>
                      <p className="text-xs text-gray-500">Website</p>
                    </div>
                    <Globe className="w-5 h-5 text-gray-400 group-hover:text-brand" aria-hidden />
                  </div>
                </a>
              ))}
            </div>
          </Section>
        )}

        {/* Pricing */}
        <section className="max-w-5xl mx-auto px-6 mb-16" aria-labelledby="price-heading">
          <div className="rounded-[24px] border border-line bg-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 id="price-heading" className="mb-2 text-[30px] font-light tracking-[-0.03em] text-ink sm:text-[40px]">
                {page.pricing.from ? (
                  <>
                    Plans from <span className="text-brand">{page.pricing.from}</span>/month
                  </>
                ) : (
                  "Priced per project"
                )}
              </h2>
              <p className="text-muted max-w-xl">{page.pricing.note}</p>
            </div>
            <Link
              to={page.pricing.from ? "/pricing" : "/contact-us"}
              className="inline-flex shrink-0 items-center justify-center gap-2 bg-ink text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-black transition-colors"
            >
              {page.pricing.from ? "Compare all plans" : "Ask for a quote"}
              <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
          </div>
        </section>

        <Section id="faq-heading" title="Frequently asked questions">
          <FaqList faqs={page.faqs} />
        </Section>

        <section className="max-w-5xl mx-auto px-6 mb-12" aria-labelledby="related-heading">
          <h2 id="related-heading" className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-muted">
            Related
          </h2>
          <ul className="flex flex-wrap gap-3">
            {page.relatedPaths.map((p) => (
              <li key={p}>
                <Link
                  to={p}
                  className="inline-block px-4 py-2 rounded-full bg-white border border-line text-sm text-gray-800 hover:border-ink/40 hover:text-brand transition-colors"
                >
                  {relatedLabel(p)}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/insights" className="inline-block px-4 py-2 rounded-full bg-ink text-white text-sm hover:bg-black transition-colors">
                Read our blog
              </Link>
            </li>
          </ul>
        </section>

        <section className="max-w-5xl mx-auto px-6">
          <div className="relative isolate overflow-hidden rounded-[28px] bg-ink p-8 text-white sm:p-12">
            <Glow className="-right-32 -top-32 h-96 w-96 opacity-70" />
            <h2 className="display relative text-[36px] sm:text-[52px]">Get a free audit for your business</h2>
            <p className="relative mt-4 max-w-xl text-white/60">
              Send us your Instagram or Google profile on WhatsApp. We'll tell you honestly what's working, what isn't, and what we'd do first.
            </p>
            <div className="relative mt-8 flex flex-wrap items-center gap-3">
              <PillButton href={waHref(waText)} variant="red">WhatsApp us</PillButton>
              <a href={telHref()} className="inline-flex min-h-[48px] items-center gap-2 px-4 text-sm text-white/75 hover:text-white">
                <Phone className="h-4 w-4" aria-hidden /> {BUSINESS.telephoneDisplay}
              </a>
            </div>
            <p className="relative mt-6 inline-flex items-center gap-2 text-sm text-white/50">
              <MapPin className="h-4 w-4" aria-hidden /> {addressLine()}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SeoServiceLanding;
