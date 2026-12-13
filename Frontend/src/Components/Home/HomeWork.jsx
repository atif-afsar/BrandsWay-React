import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Instagram, Globe } from "lucide-react";
import { APPROVED_CLIENTS, clientResults } from "../../data/clientsData";

/**
 * Audit B5 #4. Clients with approved results show as case studies (with numbers); until any
 * results are filled in clients.json, the featured clients show as "recent work" with no numbers.
 */
export default function HomeWork() {
  const withResults = APPROVED_CLIENTS.filter((c) => clientResults(c).length > 0);
  const caseStudies = withResults.length > 0;
  const list = (caseStudies ? withResults : APPROVED_CLIENTS.filter((c) => c.featured)).slice(0, 3);
  if (!list.length) return null;

  return (
    <section className="bg-[#FDF8F8] py-20 lg:py-28" aria-labelledby="home-work-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C61407]">{caseStudies ? "Case studies" : "Recent work"}</p>
            <h2 id="home-work-heading" className="font-['Syne',_sans-serif] text-4xl font-bold tracking-tight text-[#0F1115] md:text-5xl">
              Work for Aligarh brands
            </h2>
          </div>
          <Link to="/portfolio" className="inline-flex items-center gap-2 font-semibold text-[#C61407] hover:underline">
            See all our work <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <ul className="grid gap-6 md:grid-cols-3">
          {list.map((c) => {
            const image = c.gallery[0] || c.reels[0]?.poster || c.websiteImage;
            const results = clientResults(c).slice(0, 3);
            const href = c.instagram || c.website;
            return (
              <li key={c.slug} className="flex flex-col overflow-hidden rounded-3xl border border-[#E9E0E0] bg-white">
                {image && <img src={image} alt={`Work for ${c.name}`} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />}
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6270]">{c.industry}</p>
                  <h3 className="mt-1 text-xl font-bold text-[#0F1115]">{c.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5B6270]">{c.summary}</p>
                  {results.length > 0 && (
                    <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-[#E9E0E0] pt-4">
                      {results.map((r) => (
                        <div key={r.label}>
                          <dd className="text-lg font-bold text-[#C61407]">{r.value}</dd>
                          <dt className="text-[11px] leading-tight text-[#5B6270]">{r.label}</dt>
                        </div>
                      ))}
                    </dl>
                  )}
                  <p className="mt-4 text-xs text-[#5B6270]">{c.services.join(" · ")}</p>
                  {href && (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0F1115] hover:text-[#C61407]">
                      {c.instagram ? <Instagram className="h-4 w-4" aria-hidden /> : <Globe className="h-4 w-4" aria-hidden />}
                      {c.instagram ? "See their Instagram" : "Visit their website"}
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
