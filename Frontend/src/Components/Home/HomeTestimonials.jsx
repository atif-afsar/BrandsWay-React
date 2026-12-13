import React from "react";
import { Star } from "lucide-react";
import { APPROVED_CLIENTS, hasTestimonial } from "../../data/clientsData";
import { BUSINESS } from "../../seo/business.js";

/**
 * Audit B5 #7. Only real testimonials from clients.json (quote + name). Hidden entirely
 * until at least one exists, so the page never shows placeholder reviews.
 */
export default function HomeTestimonials() {
  const items = APPROVED_CLIENTS.filter(hasTestimonial).slice(0, 6);
  if (!items.length) return null;

  return (
    <section className="bg-[#FDF8F8] py-20 lg:py-28" aria-labelledby="home-testimonials-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C61407]">In their words</p>
        <h2 id="home-testimonials-heading" className="mb-12 font-['Syne',_sans-serif] text-4xl font-bold tracking-tight text-[#0F1115] md:text-5xl">
          What our clients say
        </h2>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => (
            <li key={c.slug}>
              <figure className="flex h-full flex-col rounded-3xl border border-[#E9E0E0] bg-white p-7">
                <blockquote className="flex-1 text-[#0F1115] leading-relaxed">"{c.testimonial.quote}"</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  {c.testimonial.photo && <img src={c.testimonial.photo} alt="" loading="lazy" className="h-11 w-11 rounded-full object-cover" />}
                  <span>
                    <span className="block font-semibold text-[#0F1115]">{c.testimonial.person}</span>
                    <span className="block text-xs text-[#5B6270]">
                      {c.testimonial.role}, {c.name}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        {BUSINESS.gbpUrl && (
          <a href={BUSINESS.gbpUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 font-semibold text-[#C61407] hover:underline">
            <Star className="h-4 w-4" aria-hidden /> Read our reviews on Google
          </a>
        )}
      </div>
    </section>
  );
}
