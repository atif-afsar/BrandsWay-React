import React, { useState } from "react";
import { Play, Instagram } from "lucide-react";
import { APPROVED_CLIENTS } from "../../data/clientsData";

// Audit B5 #5 / PERF: poster images, and a video only loads when someone presses play. Max 4.
const REELS = APPROVED_CLIENTS.flatMap((c) => c.reels.map((r) => ({ ...r, client: c.name }))).slice(0, 4);

function ReelCard({ reel }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="relative aspect-[9/16] overflow-hidden rounded-3xl bg-black">
      {playing ? (
        <video src={reel.video} poster={reel.poster} controls autoPlay playsInline preload="none" className="h-full w-full object-cover" />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full" aria-label={`Play reel: ${reel.client}, ${reel.title}`}>
          <img src={reel.poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" aria-hidden />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#C61407] shadow-lg">
            <Play className="ml-1 h-7 w-7 fill-current" aria-hidden />
          </span>
        </button>
      )}
      {!playing && (
        <figcaption className="pointer-events-none absolute bottom-0 left-0 right-0 p-4 text-white">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/70">{reel.client}</p>
          <p className="text-sm font-semibold">{reel.title}</p>
        </figcaption>
      )}
      {reel.instagramUrl && (
        <a
          href={reel.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/80"
          aria-label={`Watch on Instagram: ${reel.client}`}
        >
          <Instagram className="h-4 w-4" aria-hidden />
        </a>
      )}
    </figure>
  );
}

export default function HomeReels() {
  if (!REELS.length) return null;
  return (
    <section className="bg-[#0F1115] py-20 lg:py-28 text-white" aria-labelledby="home-reels-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C61407]">Reels we shot</p>
        <h2 id="home-reels-heading" className="mb-4 font-['Syne',_sans-serif] text-4xl font-bold tracking-tight md:text-5xl">
          Shot, edited and posted by our team
        </h2>
        <p className="mb-12 max-w-2xl text-gray-400">Real reels for real Aligarh businesses, from planning the idea to the final cut.</p>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {REELS.map((r) => (
            <ReelCard key={r.video} reel={r} />
          ))}
        </div>
      </div>
    </section>
  );
}
