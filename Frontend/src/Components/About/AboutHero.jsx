import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { waHref } from "../../seo/business.js";

/** About hero: plain words, no stock background (TRUST-07, UI-04). */
export default function AboutHero() {
  return (
    <section className="bg-[#FDF8F8] pt-32 pb-16 lg:pt-40 lg:pb-20">
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E9E0E0] bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#5B6270]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C61407]" aria-hidden />
          About us
        </p>
        <h1 className="font-['Syne',_sans-serif] text-4xl font-bold leading-[1.1] tracking-tight text-[#0F1115] sm:text-5xl lg:text-6xl">
          A local team that does your marketing <span className="text-[#C61407]">properly.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#5B6270]">
          Social media, SEO, ads, branding and automation for businesses in Aligarh, explained plainly and reported honestly.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={waHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C61407] px-6 py-3 text-sm font-semibold text-white hover:bg-red-800"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Get Free Audit
          </a>
          <Link
            to="/portfolio"
            className="inline-flex min-h-[48px] items-center rounded-full border-2 border-[#0F1115] px-6 py-3 text-sm font-semibold text-[#0F1115] hover:bg-[#0F1115] hover:text-white"
          >
            See Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}
