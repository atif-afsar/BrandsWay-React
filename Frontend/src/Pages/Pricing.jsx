import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { Check, MessageCircle, ArrowRight } from "lucide-react";
import { SEOHead } from "../seo/SEOHead";
import { PAGE_META } from "../seo/routesMeta.js";
import { SITE_ORIGIN, waHref } from "../seo/business.js";
import { organizationSchema, websiteSchema, localBusinessSchema, breadcrumbSchema, faqPageSchema } from "../seo/schemaBuilders.js";
import { PLANS, LITE_PLAN, EVERY_PLAN_INCLUDES, ADD_ONS, PRICING_FAQS, formatINR } from "../data/pricing";
import FaqList from "../Components/common/FaqList";
import ClientStrip from "../Components/clients/ClientStrip";

const planWa = (name) => `Hi BrandsWay, I'm interested in the ${name} plan`;

const Pricing = () => {
  const graphLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema(),
        websiteSchema(),
        localBusinessSchema(),
        breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Pricing", url: "/pricing" },
        ]),
        {
          "@type": "OfferCatalog",
          "@id": `${SITE_ORIGIN}/pricing#plans`,
          name: "Monthly marketing plans",
          itemListElement: [LITE_PLAN, ...PLANS].map((p) => ({
            "@type": "Offer",
            name: `${p.name} plan`,
            price: p.price,
            priceCurrency: "INR",
            url: `${SITE_ORIGIN}/pricing`,
            seller: { "@id": `${SITE_ORIGIN}/#localbusiness` },
          })),
        },
        faqPageSchema(PRICING_FAQS),
      ],
    }),
    [],
  );

  return (
    <>
      <SEOHead {...PAGE_META.pricing} ogImage="/og/pricing.jpg" jsonLd={[graphLd]} />
      <main className="bg-[#FAF9F6] pt-28 pb-20">
        <header className="max-w-5xl mx-auto px-6 mb-14 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#C61407] mb-4">Plans & pricing</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#080C12] tracking-tight leading-[1.08] mb-5">
            Clear monthly plans. No surprises.
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Pick the plan that fits where your business is today. Ad spend is paid directly by you to Meta or Google, never hidden inside our fee.
          </p>
        </header>

        <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6 items-stretch" aria-label="Monthly plans">
          {PLANS.map((plan) => (
            <article
              key={plan.key}
              className={`relative flex flex-col rounded-[2rem] p-8 ${
                plan.popular ? "bg-[#080C12] text-white shadow-2xl md:-translate-y-3" : "bg-white border border-gray-200 text-[#080C12]"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-8 rounded-full bg-[#C61407] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  Most chosen
                </span>
              )}
              <h2 className="text-xl font-bold">{plan.name}</h2>
              <p className={`text-sm mt-1 mb-6 ${plan.popular ? "text-gray-400" : "text-gray-500"}`}>{plan.tagline}</p>
              <p className="mb-6">
                <span className="text-4xl font-bold">{formatINR(plan.price)}</span>
                <span className={plan.popular ? "text-gray-400" : "text-gray-500"}> /month</span>
              </p>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm leading-relaxed">
                    <Check className="w-5 h-5 shrink-0 text-[#C61407]" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={waHref(planWa(plan.name))}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
                  plan.popular ? "bg-[#C61407] text-white hover:bg-red-700" : "bg-[#080C12] text-white hover:bg-black"
                }`}
              >
                <MessageCircle className="w-4 h-4" aria-hidden />
                Start with {plan.name}
              </a>
            </article>
          ))}
        </section>

        <section className="max-w-6xl mx-auto px-6 mt-8" aria-labelledby="lite-heading">
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 id="lite-heading" className="font-bold text-[#080C12]">
                Just starting out? {LITE_PLAN.name} plan, {formatINR(LITE_PLAN.price)}/month
              </h2>
              <p className="text-sm text-gray-600 mt-1">{LITE_PLAN.description}</p>
            </div>
            <a
              href={waHref(planWa(LITE_PLAN.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-sm font-semibold text-[#C61407] hover:underline"
            >
              Ask about {LITE_PLAN.name} <ArrowRight className="w-4 h-4" aria-hidden />
            </a>
          </div>
        </section>

        <ClientStrip title="Trusted by these Aligarh businesses" />

        <section className="max-w-6xl mx-auto px-6 mt-8 grid md:grid-cols-2 gap-8">
          <div className="rounded-[2rem] bg-white border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-[#080C12] mb-5">Every plan includes</h2>
            <ul className="space-y-3">
              {EVERY_PLAN_INCLUDES.map((f) => (
                <li key={f} className="flex gap-3 text-sm text-gray-700">
                  <Check className="w-5 h-5 shrink-0 text-[#C61407]" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-white border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-[#080C12] mb-5">One-time projects & add-ons</h2>
            <ul className="divide-y divide-gray-100">
              {ADD_ONS.map((a) => (
                <li key={a.name} className="flex items-center justify-between gap-4 py-3 text-sm">
                  <span className="text-gray-800">{a.name}</span>
                  <span className="text-gray-500 shrink-0">{a.note}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-gray-500 mt-4">
              Need a website? See our{" "}
              <Link to="/website-development-company-aligarh" className="font-semibold text-[#C61407] hover:underline">
                website development
              </Link>{" "}
              page.
            </p>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-6 mt-16" aria-labelledby="pricing-faq-heading">
          <h2 id="pricing-faq-heading" className="text-2xl sm:text-3xl font-bold text-[#080C12] mb-6">
            Pricing questions
          </h2>
          <FaqList faqs={PRICING_FAQS} />
        </section>

        <section className="max-w-4xl mx-auto px-6 mt-16 text-center">
          <h2 className="text-2xl font-bold text-[#080C12] mb-3">Not sure which plan fits?</h2>
          <p className="text-gray-600 mb-6">Send us your Instagram or Google profile and we'll suggest a plan after a free check-up.</p>
          <a
            href={waHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-sm font-bold text-[#0b3d1f] hover:brightness-95"
          >
            <MessageCircle className="w-4 h-4" aria-hidden />
            Get a free check-up on WhatsApp
          </a>
        </section>
      </main>
    </>
  );
};

export default Pricing;
