import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { SEOHead } from "../seo/SEOHead";
import { PAGE_META } from "../seo/routesMeta.js";
import { SITE_ORIGIN, waHref } from "../seo/business.js";
import { organizationSchema, websiteSchema, localBusinessSchema, breadcrumbSchema, faqPageSchema } from "../seo/schemaBuilders.js";
import { PLANS, LITE_PLAN, EVERY_PLAN_INCLUDES, ADD_ONS, PRICING_FAQS, formatINR } from "../data/pricing";
import FaqList from "../Components/common/FaqList";
import LogoWall from "../ui/LogoWall";
import HomeCta from "../Components/Home/HomeCta";
import { PageHero, Glow, PillButton, Container, Eyebrow, Heading } from "../ui/kit";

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
      <main className="bg-paper">
        <PageHero tag="Plans & pricing" title="Clear plans." fade="No surprises." intro="Pick the plan that fits where your brand is today. Ad spend is paid directly by you to Meta or Google, never hidden in our fee." overlap />

        <section className="relative z-10 -mt-24 px-3 sm:px-5" aria-label="Monthly plans">
          <div className="mx-auto grid max-w-[1360px] items-stretch gap-3 md:grid-cols-3">
            {PLANS.map((plan) => (
              <article
                key={plan.key}
                className={`relative isolate flex flex-col overflow-hidden rounded-[28px] p-8 lg:p-10 ${plan.popular ? "bg-ink-2 text-white ring-1 ring-white/10" : "bg-white text-ink"}`}
              >
                {plan.popular && <Glow className="-right-28 -top-28 h-80 w-80 opacity-80" />}
                <div className="relative flex items-center justify-between">
                  <h2 className="text-lg font-medium">{plan.name}</h2>
                  {plan.popular && <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider">Most chosen</span>}
                </div>
                <p className={`relative mt-1 text-sm ${plan.popular ? "text-white/55" : "text-muted"}`}>{plan.tagline}</p>
                <p className="relative mt-10">
                  <span className="display text-[56px]">{formatINR(plan.price)}</span>
                  <span className={plan.popular ? "text-white/50" : "text-muted"}> /month</span>
                </p>
                <ul className={`relative mt-8 flex-1 space-y-3 border-t pt-8 ${plan.popular ? "border-white/10" : "border-line"}`}>
                  {plan.features.map((f) => (
                    <li key={f} className={`flex gap-3 text-sm leading-relaxed ${plan.popular ? "text-white/75" : "text-muted"}`}>
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${plan.popular ? "text-brand-on-dark" : "text-brand"}`} aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <PillButton href={waHref(planWa(plan.name))} variant={plan.popular ? "red" : "dark"} className="relative mt-10 justify-between">
                  Start with {plan.name}
                </PillButton>
              </article>
            ))}
          </div>
        </section>

        <Container className="mt-4">
          <div className="flex flex-col gap-4 rounded-[24px] border border-dashed border-ink/20 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="lite-heading" className="font-medium text-ink">
                Just starting out? {LITE_PLAN.name}, {formatINR(LITE_PLAN.price)}/month
              </h2>
              <p className="mt-1 text-sm text-muted">{LITE_PLAN.description}</p>
            </div>
            <a href={waHref(planWa(LITE_PLAN.name))} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-sm font-medium text-ink hover:text-brand">
              Ask about {LITE_PLAN.name} <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </Container>

        <LogoWall />

        <section className="py-20 lg:py-28">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <Eyebrow>Every plan includes</Eyebrow>
              <ul className="mt-6 border-t border-line">
                {EVERY_PLAN_INCLUDES.map((f) => (
                  <li key={f} className="flex gap-3 border-b border-line py-4 text-ink">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Eyebrow>One-time projects & add-ons</Eyebrow>
              <ul className="mt-6 border-t border-line">
                {ADD_ONS.map((a) => (
                  <li key={a.name} className="flex items-center justify-between gap-4 border-b border-line py-4">
                    <span className="text-ink">{a.name}</span>
                    <span className="shrink-0 text-sm text-muted">{a.note}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-muted">
                Need a website? See{" "}
                <Link to="/services/website-development" className="text-ink underline underline-offset-4 hover:text-brand">
                  website development
                </Link>
                .
              </p>
            </div>
          </Container>
        </section>

        <section className="bg-white py-24 lg:py-32" aria-labelledby="pricing-faq-heading">
          <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div>
              <Eyebrow>FAQ</Eyebrow>
              <Heading id="pricing-faq-heading" className="mt-5 text-ink">
                Pricing <span className="text-ink/35">questions.</span>
              </Heading>
            </div>
            <FaqList faqs={PRICING_FAQS} />
          </Container>
        </section>

        <HomeCta title="Not sure which plan fits?" note="Send us your Instagram or website. We'll suggest a plan after a free audit." />
      </main>
    </>
  );
};

export default Pricing;
