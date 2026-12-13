import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram, Globe } from "lucide-react";
import { clientResults, hasTestimonial } from "../../data/clientsData";

/**
 * One approved client's work: reels, creatives, and (only when the client approved them)
 * results and a testimonial. Used as the case-study block on service pages.
 */
export default function ClientWork({ client, headingId = "client-work-heading" }) {
  if (!client) return null;
  const results = clientResults(client);
  const reels = client.reels.slice(0, 2);
  const images = client.gallery.slice(0, reels.length ? 2 : 4);

  return (
    <section className="max-w-5xl mx-auto px-6 mb-16" aria-labelledby={headingId}>
      <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#C61407] mb-3">Client work</p>
      <h2 id={headingId} className="text-2xl sm:text-3xl font-bold text-[#080C12] mb-3">
        {client.name}
      </h2>
      <p className="text-gray-600 max-w-3xl mb-2">{client.summary}</p>
      <p className="text-xs text-gray-500 mb-8">
        {client.industry} · {client.services.join(" · ")}
      </p>

      {results.length > 0 && (
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {results.map((r) => (
            <div key={r.label} className="rounded-2xl bg-[#080C12] text-white p-5">
              <dd className="text-2xl font-bold">{r.value}</dd>
              <dt className="text-xs text-gray-400 mt-1">{r.label}</dt>
              {r.period && <p className="text-[11px] text-gray-500 mt-1">{r.period}</p>}
            </div>
          ))}
        </dl>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {reels.map((reel) => (
          <figure key={reel.video} className="relative rounded-2xl overflow-hidden bg-black aspect-[4/5]">
            <video
              src={`${reel.video}#t=0.5`}
              poster={reel.poster || undefined}
              controls
              muted
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
              aria-label={`${client.name}: ${reel.title}`}
            />
            {reel.instagramUrl && (
              <figcaption className="absolute top-2 left-2">
                <a
                  href={reel.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-black/80"
                >
                  <Instagram className="h-3 w-3" aria-hidden /> Watch on Instagram
                </a>
              </figcaption>
            )}
          </figure>
        ))}
        {images.map((src) => (
          <figure key={src} className="rounded-2xl overflow-hidden bg-gray-100 aspect-[4/5]">
            <img src={src} alt={`Creative made for ${client.name}`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </figure>
        ))}
      </div>

      {hasTestimonial(client) && (
        <blockquote className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
          <p className="text-lg text-[#080C12]">"{client.testimonial.quote}"</p>
          <footer className="mt-3 text-sm text-gray-500">
            {client.testimonial.person}, {client.testimonial.role}
          </footer>
        </blockquote>
      )}

      <div className="flex flex-wrap gap-4 mt-6 text-sm">
        {client.instagram && (
          <a href={client.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-[#080C12] hover:text-[#C61407]">
            <Instagram className="h-4 w-4" aria-hidden /> See their Instagram
          </a>
        )}
        {client.website && (
          <a href={client.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-[#080C12] hover:text-[#C61407]">
            <Globe className="h-4 w-4" aria-hidden /> Visit their website
          </a>
        )}
        <Link to="/portfolio" className="inline-flex items-center gap-1 font-semibold text-[#C61407] hover:underline">
          More of our work <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
