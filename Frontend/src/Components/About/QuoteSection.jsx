import React from "react";

/** Founder's note in the first person (TRUST-08). DRAFT wording: owner to approve. */
export default function QuoteSection() {
  return (
    <section className="bg-[#B11206] px-5 py-16 text-white sm:px-8 md:py-20" aria-labelledby="founder-note-heading">
      <figure className="mx-auto max-w-4xl text-center">
        <h2 id="founder-note-heading" className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-white/85">
          A note from our founder
        </h2>
        <blockquote className="text-2xl font-medium italic leading-snug tracking-tight md:text-4xl">
          “I started The BrandsWay so businesses in Aligarh could get honest marketing that brings real enquiries, not just likes. If something
          isn’t working, we’ll tell you and fix it.”
        </blockquote>
        <figcaption className="mt-10 flex flex-col items-center">
          <img
            src="/about/yasir.webp"
            alt="Yasir Ali, founder of The BrandsWay"
            width="100"
            height="100"
            loading="lazy"
            className="h-24 w-24 rounded-full bg-white/10 object-cover object-top"
          />
          <span className="mt-4 text-xl font-bold tracking-wider">Yasir Ali</span>
          <span className="text-sm uppercase tracking-widest text-white/90">Founder, The BrandsWay</span>
        </figcaption>
      </figure>
    </section>
  );
}
