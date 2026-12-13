import React from "react";
import { APPROVED_CLIENTS } from "../../data/clientsData";
import { FOUNDED_YEAR } from "../../data/team";

// Real client work instead of a stock photo (TRUST-07).
const WORK = [
  { src: "/about/work-ims-big-dreams.webp", alt: "Admissions creative for Islamic Mission School" },
  { src: "/about/work-barkaas-shorba.webp", alt: "Menu creative for Barkaas Aligarh" },
  { src: "/about/work-gravity-neet.webp", alt: "NEET creative for Gravity Classes" },
];

export default function StorySection() {
  return (
    <section id="story" className="bg-white py-20 lg:py-28" aria-labelledby="story-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C61407]">Our story</p>
          <h2 id="story-heading" className="mb-6 font-['Syne',_sans-serif] text-4xl font-bold tracking-tight text-[#0F1115] md:text-5xl">
            Marketing that brings enquiries
          </h2>
          <div className="space-y-5 leading-relaxed text-[#5B6270]">
            <p>
              The BrandsWay is a marketing agency at Grand Bazaar, Lal Diggi Road, Aligarh{FOUNDED_YEAR ? `, started in ${FOUNDED_YEAR}` : ""}. We help
              schools, coaching institutes, restaurants, clinics and local shops get found online and turn that attention into real enquiries.
            </p>
            <p>
              Our team plans, shoots and runs everything ourselves: reels and social media, Google and Meta ads, SEO and Google Business Profile,
              branding, websites and WhatsApp automation. You talk to the people doing the work, not a call centre.
            </p>
            <p>
              We keep it honest. You get a clear plan, a fixed monthly price and a simple report every month showing what worked, what didn't and
              what we're changing next.
            </p>
          </div>
          <p className="mt-8 inline-flex items-baseline gap-3 rounded-2xl bg-[#0F1115] px-6 py-4 text-white">
            <span className="text-3xl font-bold">{APPROVED_CLIENTS.length}</span>
            <span className="text-sm text-gray-300">Aligarh brands we've worked with</span>
          </p>
        </div>
        <div className="grid grid-cols-3 gap-4" aria-label="Some of our client work">
          {WORK.map((w, i) => (
            <img
              key={w.src}
              src={w.src}
              alt={w.alt}
              loading="lazy"
              decoding="async"
              width="480"
              height="600"
              className={`aspect-[4/5] w-full rounded-2xl object-cover shadow-lg ${i === 1 ? "translate-y-8" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
