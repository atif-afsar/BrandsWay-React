import React from "react";
import { Check } from "lucide-react";
import { Glow, Eyebrow, Heading, PillButton, Container } from "../../ui/kit";
import { PLANS, LITE_PLAN, formatINR } from "../../data/pricing";
import { reveal } from "../../ui/motionUtils";

/** Pricing teaser (REDESIGN_PLAN §3 #9): the 3 monthly plans, linking to /pricing. */
export default function HomePricing() {
  return (
    <section className="overflow-hidden bg-paper py-24 lg:py-36" aria-labelledby="home-pricing-heading">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Pricing</Eyebrow>
            <Heading id="home-pricing-heading" className="mt-5 text-ink">
              Clear plans. <span className="text-ink/35">No surprises.</span>
            </Heading>
          </div>
          <p {...reveal(2)} className="max-w-xs text-sm leading-relaxed text-muted">
            Ad spend is paid by you, directly to Meta or Google. Smaller brands can start with {LITE_PLAN.name} at {formatINR(LITE_PLAN.price)}/month.
          </p>
        </div>
        <ul className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0">
          {PLANS.map((p) => (
            <li
              key={p.key}
              {...reveal(PLANS.indexOf(p), "", 110)}
              className={`relative isolate flex w-[82vw] shrink-0 snap-center flex-col overflow-hidden rounded-[24px] p-8 transition-transform duration-500 hover:-translate-y-1 sm:w-[60vw] md:w-auto lg:p-10 ${p.popular ? "bg-ink text-white" : "border border-line bg-white text-ink"}`}
            >
              {p.popular && <Glow className="-right-24 -top-24 h-72 w-72 opacity-80" />}
              <div className="relative flex items-center justify-between">
                <h3 className="text-lg font-medium">{p.name}</h3>
                {p.popular && <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider">Most chosen</span>}
              </div>
              <p className="relative mt-10">
                <span className="display text-[52px]">{formatINR(p.price)}</span>
                <span className={p.popular ? "text-white/50" : "text-muted"}> /month</span>
              </p>
              <ul className="relative mt-8 space-y-3 border-t border-current/10 pt-8">
                {p.features.slice(0, 3).map((f) => (
                  <li key={f} className={`flex gap-3 text-sm ${p.popular ? "text-white/75" : "text-muted"}`}>
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.popular ? "text-brand-on-dark" : "text-brand"}`} aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <PillButton to="/pricing" variant="outline">
            Compare all plans
          </PillButton>
        </div>
      </Container>
    </section>
  );
}
