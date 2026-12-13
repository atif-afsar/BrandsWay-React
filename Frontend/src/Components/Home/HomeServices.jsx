import React from "react";
import { Link } from "react-router-dom";
import { Share2, Search, Target, Palette, Bot, ArrowRight, Code } from "lucide-react";
import { CORE_SERVICES, EXTRA_SERVICES } from "../../data/services";
import { LANDING_PAGES } from "../../data/landingPages.data";

const ICONS = { social: Share2, seo: Search, performance: Target, branding: Palette, automation: Bot };

const LINES = {
  social: "Reels, posts, shoots and page management that turn followers into enquiries.",
  seo: "Google Business Profile, reviews and website SEO so people nearby find you first.",
  performance: "Meta and Google ads for leads, with a clear cost per lead every month.",
  branding: "Logo, identity, print and social templates that make you look premium.",
  automation: "Instant WhatsApp and Instagram replies, lead capture and follow-ups, 24/7.",
};

/** Homepage "5 services" (audit B5 #3): icon, one line, plans from ₹… */
export default function HomeServices() {
  const website = EXTRA_SERVICES.find((s) => s.key === "website");
  return (
    <section className="bg-white py-20 lg:py-28" aria-labelledby="home-services-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C61407]">What we do</p>
            <h2 id="home-services-heading" className="font-['Syne',_sans-serif] text-4xl font-bold tracking-tight text-[#0F1115] md:text-5xl">
              Five services. One local team.
            </h2>
          </div>
          <p className="max-w-md text-[#5B6270]">Pick one, or let us run them together. Every plan comes with a clear monthly report.</p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_SERVICES.map((svc) => {
            const Icon = ICONS[svc.key];
            const from = LANDING_PAGES[svc.path]?.pricing?.from;
            return (
              <li key={svc.key}>
                <Link
                  to={svc.path}
                  className="group flex h-full flex-col rounded-3xl border border-[#E9E0E0] bg-[#FDF8F8] p-7 transition-colors hover:border-[#C61407] hover:bg-white"
                >
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C61407]/10 text-[#C61407]">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="text-xl font-bold text-[#0F1115]">{svc.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5B6270]">{LINES[svc.key]}</p>
                  <p className="mt-6 flex items-center justify-between text-sm">
                    <span className="font-semibold text-[#0F1115]">{from ? `Plans from ${from}/mo` : "Quoted per project"}</span>
                    <ArrowRight className="h-5 w-5 text-[#C61407] transition-transform group-hover:translate-x-1" aria-hidden />
                  </p>
                </Link>
              </li>
            );
          })}
          {website && (
            <li>
              <Link
                to={website.path}
                className="group flex h-full flex-col justify-between rounded-3xl bg-[#0F1115] p-7 text-white transition-colors hover:bg-black"
              >
                <div>
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                    <Code className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="text-xl font-bold">Need a website too?</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">Fast, mobile-friendly websites, built as a one-time project.</p>
                </div>
                <p className="mt-6 flex items-center justify-between text-sm font-semibold">
                  Website development
                  <ArrowRight className="h-5 w-5 text-[#C61407] transition-transform group-hover:translate-x-1" aria-hidden />
                </p>
              </Link>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
