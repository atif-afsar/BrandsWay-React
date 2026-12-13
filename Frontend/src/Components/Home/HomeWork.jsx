import React, { useState } from "react";
import { Play } from "lucide-react";
import { Eyebrow, Heading, PillButton, Container } from "../../ui/kit";
import { APPROVED_CLIENTS } from "../../data/clientsData";

/**
 * Selected work collage (REDESIGN_PLAN §3 #6). Real reels, websites and creatives.
 * No client names on screen (owner decision): each tile shows only the type and industry.
 */
const SECTOR = { Education: "Education", Food: "Food & hospitality", Fashion: "Fashion & retail", Healthcare: "Healthcare" };
const sector = (c) => SECTOR[c.filter] || c.industry;

const reels = APPROVED_CLIENTS.flatMap((c) => c.reels.map((r) => ({ kind: "Reel", src: r.poster, video: r.video, sector: sector(c) })));
const sites = APPROVED_CLIENTS.filter((c) => c.websiteImage).map((c) => ({ kind: "Website", src: c.websiteImage, sector: sector(c) }));
const creatives = APPROVED_CLIENTS.flatMap((c) => c.gallery.slice(0, 1).map((g) => ({ kind: "Creative", src: g, sector: sector(c) })));

// Bento: tall reel · site · creative · tall reel, then site · creative under the middle two.
const TILES = [reels[0], sites[0], creatives[0], reels[2] || reels[1], sites[1], creatives[1]].filter(Boolean);
const SPAN = ["row-span-2", "", "", "row-span-2", "", ""];

function Tile({ t, span }) {
  const [playing, setPlaying] = useState(false);
  const label = `${t.kind} · ${t.sector}`;
  return (
    <figure className={`group relative overflow-hidden rounded-[22px] bg-ink-2 ${span}`}>
      {playing ? (
        <video src={t.video} poster={t.src} controls autoPlay playsInline preload="none" className="h-full w-full object-cover" />
      ) : (
        <img
          src={t.src}
          alt={`${t.kind} we made for a ${t.sector.toLowerCase()} brand`}
          loading="lazy"
          decoding="async"
          className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.04] ${t.kind === "Website" ? "object-cover object-top" : "object-cover"}`}
        />
      )}
      {t.video && !playing && (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="absolute inset-0 flex items-center justify-center"
          aria-label={`Play ${label}`}
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-brand backdrop-blur transition-transform group-hover:scale-110">
            <Play className="ml-1 h-6 w-6 fill-current" aria-hidden />
          </span>
        </button>
      )}
      {!playing && (
        <figcaption className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur">
          {label}
        </figcaption>
      )}
    </figure>
  );
}

export default function HomeWork() {
  if (TILES.length < 3) return null;
  return (
    <section className="bg-white py-24 lg:py-36" aria-labelledby="home-work-heading">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Selected work</Eyebrow>
            <Heading id="home-work-heading" className="mt-5 text-ink">
              See how we bring <span className="text-ink/35">ideas to life.</span>
            </Heading>
          </div>
          <PillButton to="/portfolio" variant="dark">
            View all work
          </PillButton>
        </div>
        <div className="mt-14 grid grid-flow-dense auto-rows-[220px] grid-cols-2 gap-3 sm:auto-rows-[260px] lg:grid-cols-4 lg:gap-4">
          {TILES.map((t, i) => (
            <Tile key={t.src + i} t={t} span={SPAN[i]} />
          ))}
        </div>
      </Container>
    </section>
  );
}
