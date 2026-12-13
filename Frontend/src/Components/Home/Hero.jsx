import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle, ArrowRight, MapPin, Clock } from "lucide-react";
import { waHref, HOURS_DISPLAY } from "../../seo/business.js";

/**
 * Homepage hero (audit B5 #1, UI-04): clean off-white background, the real H1, two CTAs,
 * and a collage of real client work instead of a stock background.
 */
const WORK = [
  { src: "/videos/posters/reel-05.webp", alt: "Reel made for Barkaas Aligarh", client: "Barkaas · Reel" },
  { src: "/hero/work-ims-sharp-mind.webp", alt: "Creative made for Islamic Mission School", client: "Islamic Mission School" },
  { src: "/hero/work-barkaas-saudi-champagne.webp", alt: "Menu creative made for Barkaas Aligarh", client: "Barkaas · Creative" },
];

const Tile = ({ item, className = "", priority = false }) => (
  <figure className={`relative overflow-hidden rounded-3xl bg-gray-200 shadow-xl shadow-black/10 ${className}`}>
    <img
      src={item.src}
      alt={item.alt}
      width="480"
      height="600"
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className="h-full w-full object-cover"
    />
    <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#0F1115]">{item.client}</figcaption>
  </figure>
);

const Hero = () => (
  <section className="relative bg-[#FDF8F8] pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
    <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:px-12">
      <div>
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E9E0E0] bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#5B6270]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C61407]" aria-hidden />
          The BrandsWay · Aligarh
        </p>
        <h1 className="font-['Syne',_sans-serif] text-[32px] font-bold leading-[1.1] tracking-tight text-[#0F1115] sm:text-[44px] xl:text-[52px]">
          Aligarh's <span className="text-[#C61407]">growth marketing agency</span> for schools, coaching institutes &amp; local brands.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#5B6270]">
          Reels, ads, SEO and automation that bring real enquiries, not just likes.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={waHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C61407] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200/60 transition-colors hover:bg-red-800"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Get Free Audit
          </a>
          <Link
            to="/portfolio"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-[#0F1115] px-6 py-3 text-sm font-semibold text-[#0F1115] transition-colors hover:bg-[#0F1115] hover:text-white"
          >
            See Our Work
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-10 flex flex-col gap-2 border-t border-[#E9E0E0] pt-6 text-sm text-[#5B6270] sm:flex-row sm:gap-8">
          <li className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#C61407]" aria-hidden />
            Grand Bazaar, Lal Diggi Road, Aligarh
          </li>
          <li className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#C61407]" aria-hidden />
            {HOURS_DISPLAY}
          </li>
        </ul>
      </div>

      <div className="grid grid-cols-[1.1fr_1fr] gap-4 sm:gap-5" aria-label="Recent client work">
        <Tile item={WORK[0]} priority className="row-span-2 aspect-[9/16] sm:aspect-auto sm:h-full" />
        <Tile item={WORK[1]} className="aspect-[4/5]" />
        <Tile item={WORK[2]} className="aspect-[4/5]" />
      </div>
    </div>
  </section>
);

export default Hero;
