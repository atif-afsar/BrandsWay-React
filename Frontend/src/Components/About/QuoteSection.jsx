import React from "react";
import { Glow } from "../../ui/kit";

/** Founder's note in the first person (TRUST-08). DRAFT wording: owner to approve. */
export default function QuoteSection() {
  return (
    <section className="bg-white px-3 pb-24 sm:px-5 lg:pb-32" aria-labelledby="founder-note-heading">
      <figure className="relative isolate mx-auto max-w-[1360px] overflow-hidden rounded-[28px] bg-ink px-6 py-16 text-white sm:px-12 lg:px-20 lg:py-24">
        <Glow className="-right-40 -top-40 h-[480px] w-[480px] opacity-60" />
        <h2 id="founder-note-heading" className="relative text-[11px] font-medium uppercase tracking-[0.28em] text-white/55">
          A note from our founder
        </h2>
        <blockquote className="relative mt-8 max-w-4xl text-[26px] font-light leading-[1.3] tracking-[-0.02em] sm:text-[36px]">
          “I started The BrandsWay so businesses could get honest marketing that brings real enquiries, not just likes. If something isn’t working,
          we’ll tell you and fix it.”
        </blockquote>
        <figcaption className="relative mt-10 flex items-center gap-4">
          <img src="/about/yasir.webp" alt="Yasir Ali, founder of The BrandsWay" width="56" height="56" loading="lazy" className="h-14 w-14 rounded-full bg-white/10 object-cover object-top" />
          <span>
            <span className="block font-medium">Yasir Ali</span>
            <span className="block text-sm text-white/55">Founder, The BrandsWay</span>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
