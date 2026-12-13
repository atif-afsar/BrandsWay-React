import React, { useMemo } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { ArrowRight, Check, MessageCircle, Phone, MapPin, Globe } from "lucide-react";
import { SEOHead } from "../seo/SEOHead";
import { LANDING_PAGES } from "../data/landingPages.data";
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

const RELATED_LABELS = { "/pricing": "Plans & pricing", "/contact-us": "Contact us" };
const relatedLabel = (p) => RELATED_LABELS[p] || LANDING_PAGES[p]?.serviceName || p;

const Section = ({ id, title, children, className = "" }) => (
  <section className={`max-w-5xl mx-auto px-6 mb-16 ${className}`} aria-labelledby={id}>
    <h2 id={id} className="text-2xl sm:text-3xl font-bold text-[#080C12] mb-6">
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
          { name: page.serviceName, url: page.path },
        ]),
        serviceSchemaForPage({
          name: `${page.serviceName} in Aligarh`,
          serviceType: page.serviceName,
          description: page.metaDescription,
          url: canonical,
          lowPrice,
        }),
        faqPageSchema(page.faqs),
      ],
    };
  }, [page, canonical]);

  if (!page) return <Navigate to="/" replace />;

  const caseClient = getClient(page.caseStudyClient);
  const showcase = (page.showcaseClients || []).map(getClient).filter((c) => c?.website);

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      <SEOHead title={page.metaTitle} description={page.metaDescription} canonicalPath={page.path} ogType="website" ogImage={`/og${page.path}.jpg`} jsonLd={graphLd ? [graphLd] : []} />

      <main className="pt-28 pb-20">
        <nav className="max-w-5xl mx-auto px-6 mb-10" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
            <li>
              <Link to="/" className="hover:text-[#C61407] transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-800 font-medium">{page.serviceName}</li>
          </ol>
        </nav>

        {/* Hero */}
        <header className="max-w-5xl mx-auto px-6 mb-16">
          <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#C61407] mb-4">{page.eyebrow}</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#080C12] tracking-tight leading-[1.08] mb-6">{page.h1}</h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl leading-relaxed">{page.subheading}</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href={waHref(waText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C61407] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-red-800 transition-colors shadow-lg shadow-red-200/50"
            >
              <MessageCircle className="w-4 h-4" aria-hidden />
              Get free audit on WhatsApp
            </a>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 border-2 border-[#080C12] text-[#080C12] px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#080C12] hover:text-white transition-colors"
            >
              See plans & pricing
              <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
          </div>
        </header>

        {/* Problem */}
        <Section id="problem-heading" title={page.problem.title}>
          <div className="max-w-3xl space-y-4">
            {page.problem.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="text-gray-600 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </Section>

        {/* What we do */}
        <Section id="what-heading" title={page.whatWeDo.title}>
          {page.whatWeDo.intro && <p className="text-gray-600 max-w-3xl mb-8 -mt-2">{page.whatWeDo.intro}</p>}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {page.whatWeDo.items.map((item) => (
              <article key={item.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm flex flex-col">
                <h3 className="text-lg font-bold text-[#080C12] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed flex-1">{item.body}</p>
                {item.to && (
                  <Link to={item.to} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#C61407] hover:underline">
                    Learn more <ArrowRight className="w-4 h-4" aria-hidden />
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
                <p key={p.slice(0, 40)} className="text-gray-600 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </Section>
        ))}

        {/* Deliverables + process */}
        <section className="max-w-5xl mx-auto px-6 mb-16 grid lg:grid-cols-2 gap-8" aria-label="Deliverables and process">
          <div className="rounded-[2rem] bg-white border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-[#080C12] mb-6">{page.deliverables.title}</h2>
            <ul className="space-y-3">
              {page.deliverables.items.map((d) => (
                <li key={d} className="flex gap-3 text-gray-700 text-sm leading-relaxed">
                  <Check className="w-5 h-5 shrink-0 text-[#C61407]" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-[#080C12] text-white p-8">
            <h2 className="text-2xl font-bold mb-6">{page.process.title}</h2>
            <ol className="space-y-5">
              {page.process.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C61407] text-sm font-bold">{i + 1}</span>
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
                  className="group rounded-2xl overflow-hidden border border-gray-200 bg-white hover:border-[#C61407] transition-colors"
                >
                  {c.websiteImage && (
                    <img src={c.websiteImage} alt={`${c.name} website`} loading="lazy" decoding="async" className="w-full aspect-[16/10] object-cover object-top" />
                  )}
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-[#080C12]">{c.name}</h3>
                      <p className="text-xs text-gray-500">{c.industry}</p>
                    </div>
                    <Globe className="w-5 h-5 text-gray-400 group-hover:text-[#C61407]" aria-hidden />
                  </div>
                </a>
              ))}
            </div>
          </Section>
        )}

        {/* Pricing */}
        <section className="max-w-5xl mx-auto px-6 mb-16" aria-labelledby="price-heading">
          <div className="rounded-[2rem] border-2 border-[#C61407]/20 bg-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 id="price-heading" className="text-2xl sm:text-3xl font-bold text-[#080C12] mb-2">
                {page.pricing.from ? (
                  <>
                    Plans from <span className="text-[#C61407]">{page.pricing.from}</span>/month
                  </>
                ) : (
                  "Priced per project"
                )}
              </h2>
              <p className="text-gray-600 max-w-xl">{page.pricing.note}</p>
            </div>
            <Link
              to={page.pricing.from ? "/pricing" : "/contact-us"}
              className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#080C12] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-black transition-colors"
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
          <h2 id="related-heading" className="text-xl font-bold text-[#080C12] mb-4">
            Related
          </h2>
          <ul className="flex flex-wrap gap-3">
            {page.relatedPaths.map((p) => (
              <li key={p}>
                <Link
                  to={p}
                  className="inline-block px-4 py-2 rounded-full bg-white border border-gray-200 text-sm text-gray-800 hover:border-[#C61407] hover:text-[#C61407] transition-colors"
                >
                  {relatedLabel(p)}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/insights" className="inline-block px-4 py-2 rounded-full bg-[#080C12] text-white text-sm hover:bg-black transition-colors">
                Read our blog
              </Link>
            </li>
          </ul>
        </section>

        <section className="max-w-5xl mx-auto px-6">
          <div className="rounded-[2rem] bg-[#080C12] text-white p-8 sm:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">Get a free check-up for your business</h2>
              <p className="text-gray-400 max-w-xl">
                Send us your Instagram or Google profile on WhatsApp. We'll tell you honestly what's working, what isn't, and what we'd do first.
              </p>
              <div className="flex flex-wrap gap-4 mt-6 text-sm text-gray-300">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C61407]" aria-hidden />
                  {addressLine()}
                </span>
                <a href={telHref()} className="inline-flex min-h-[44px] items-center gap-2 hover:text-white">
                  <Phone className="w-4 h-4 text-[#C61407]" aria-hidden />
                  {BUSINESS.telephoneDisplay}
                </a>
              </div>
            </div>
            <a
              href={waHref(waText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 justify-center items-center gap-2 px-8 py-4 bg-[#25D366] text-[#0b3d1f] rounded-full font-bold text-sm hover:brightness-95 transition"
            >
              <MessageCircle className="w-4 h-4" aria-hidden />
              WhatsApp us
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SeoServiceLanding;
