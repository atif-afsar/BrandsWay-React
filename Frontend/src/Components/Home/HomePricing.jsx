import React from "react";
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { PLANS, LITE_PLAN, formatINR } from "../../data/pricing";

/** Audit B5 #8: the 3 plans in short, linking to the full pricing page. */
export default function HomePricing() {
  return (
    <section className="bg-[#FDF8F8] py-20 lg:py-28" aria-labelledby="home-pricing-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C61407]">Pricing</p>
            <h2 id="home-pricing-heading" className="font-['Syne',_sans-serif] text-4xl font-bold tracking-tight text-[#0F1115] md:text-5xl">
              Clear monthly plans
            </h2>
          </div>
          <p className="max-w-md text-[#5B6270]">
            Ad spend is paid directly by you to Meta or Google. Small shop? Our {LITE_PLAN.name} plan starts at {formatINR(LITE_PLAN.price)}/month.
          </p>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {PLANS.map((p) => (
            <li
              key={p.key}
              className={`relative flex flex-col rounded-3xl p-7 ${p.popular ? "bg-[#0F1115] text-white" : "border border-[#E9E0E0] bg-white text-[#0F1115]"}`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-7 rounded-full bg-[#C61407] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">Most chosen</span>
              )}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="mt-3">
                <span className="text-3xl font-bold">{formatINR(p.price)}</span>
                <span className={p.popular ? "text-gray-400" : "text-[#5B6270]"}> /month</span>
              </p>
              <ul className="mt-5 space-y-2">
                {p.features.slice(0, 3).map((f) => (
                  <li key={f} className="flex gap-2 text-sm">
                    <Check className="h-4 w-4 shrink-0 text-[#C61407]" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link
            to="/pricing"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-[#0F1115] px-7 py-3 text-sm font-semibold text-[#0F1115] transition-colors hover:bg-[#0F1115] hover:text-white"
          >
            See full pricing <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
