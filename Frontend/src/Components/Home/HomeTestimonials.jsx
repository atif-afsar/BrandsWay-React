import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { Glow, Eyebrow, Container } from "../../ui/kit";
import { APPROVED_CLIENTS, hasTestimonial } from "../../data/clientsData";
import { BUSINESS } from "../../seo/business.js";

/**
 * Dark testimonial card with arrows (REDESIGN_PLAN §3 #8). Only real testimonials from clients.json.
 * The company shows as its logo, not its name. Hidden until at least one exists.
 */
const ITEMS = APPROVED_CLIENTS.filter(hasTestimonial);

export default function HomeTestimonials() {
  const [i, setI] = useState(0);
  if (!ITEMS.length) return null;
  const c = ITEMS[i];
  const t = c.testimonial;
  const go = (d) => setI((n) => (n + d + ITEMS.length) % ITEMS.length);
  return (
    <section className="bg-white px-3 pb-24 sm:px-5 lg:pb-36" aria-labelledby="home-testimonials-heading">
      <div className="relative isolate mx-auto max-w-[1360px] overflow-hidden rounded-[28px] bg-ink px-6 py-16 text-white sm:px-12 lg:px-20 lg:py-24">
        <Glow className="-right-40 -top-40 h-[480px] w-[480px] opacity-60" />
        <Container className="relative !px-0">
          <Eyebrow dark>In their words</Eyebrow>
          <h2 id="home-testimonials-heading" className="sr-only">What our clients say</h2>
          <figure className="mt-10" aria-live="polite">
            <Quote className="h-10 w-10 text-brand-on-dark" aria-hidden />
            <blockquote className="mt-6 max-w-4xl text-[26px] font-light leading-[1.3] tracking-[-0.02em] sm:text-[36px]">“{t.quote}”</blockquote>
            <figcaption className="mt-10 flex items-center gap-4">
              {t.photo && <img src={t.photo} alt="" width="56" height="56" loading="lazy" className="h-14 w-14 rounded-full object-cover" />}
              <span>
                <span className="block font-medium">{t.person}</span>
                <span className="block text-sm text-white/50">{t.role}</span>
              </span>
              {c.logo && <img src={c.logo} alt={`${c.name} logo`} width="44" height="44" loading="lazy" className="ml-2 h-12 w-12 rounded-xl bg-white object-contain p-1" />}
            </figcaption>
          </figure>
          <div className="mt-12 flex items-center justify-between gap-6">
            {BUSINESS.gbpUrl ? (
              <a href={BUSINESS.gbpUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 text-sm text-white/70 hover:text-white">
                <Star className="h-4 w-4" aria-hidden /> Read our Google reviews
              </a>
            ) : (
              <span />
            )}
            {ITEMS.length > 1 && (
              <div className="flex gap-2">
                <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 hover:border-white/60">
                  <ArrowLeft className="h-4 w-4" aria-hidden />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink hover:bg-paper">
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            )}
          </div>
        </Container>
      </div>
    </section>
  );
}
