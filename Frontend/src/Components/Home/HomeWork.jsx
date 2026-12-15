import React, { useRef, useState } from "react";
import { Play } from "lucide-react";
import { Eyebrow, Heading, PillButton, Container } from "../../ui/kit";
import { APPROVED_CLIENTS } from "../../data/clientsData";
import { reveal } from "../../ui/motionUtils";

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
const SPAN = ["lg:row-span-2", "", "", "lg:row-span-2", "", ""];

function Tile({ t, span, i }) {
  const [playing, setPlaying] = useState(false);
  const [preview, setPreview] = useState(false);
  const label = `${t.kind} · ${t.sector}`;
  const canPreview = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  return (
    <figure
      {...reveal(i, "scale", 70)}
      onMouseEnter={() => t.video && canPreview() && setPreview(true)}
      onMouseLeave={() => setPreview(false)}
      className={`group relative h-[460px] w-[78vw] shrink-0 snap-center overflow-hidden rounded-[22px] bg-ink-2 sm:w-[46vw] lg:h-auto lg:w-auto ${span}`}
    >
      {playing ? (
        <video src={t.video} poster={t.src} controls autoPlay playsInline preload="none" className="h-full w-full object-cover" />
      ) : (
        <>
          <img
            src={t.src}
            alt={`${t.kind} we made for a ${t.sector.toLowerCase()} brand`}
            loading="lazy"
            decoding="async"
            className={`h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05] ${t.kind === "Website" ? "object-cover object-top" : "object-cover"}`}
          />
          {preview && <video src={t.video} muted autoPlay loop playsInline className="absolute inset-0 h-full w-full object-cover" />}
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
        </>
      )}
      {t.video && !playing && (
        <button type="button" onClick={() => setPlaying(true)} className="absolute inset-0 flex items-center justify-center" aria-label={`Play ${label}`}>
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-brand backdrop-blur transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 h-6 w-6 fill-current" aria-hidden />
          </span>
        </button>
      )}
      {!playing && (
        <figcaption className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <span className="rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur">{label}</span>
          <span className="text-[11px] text-white/70">{String(i + 1).padStart(2, "0")}</span>
        </figcaption>
      )}
    </figure>
  );
}

export default function HomeWork() {
  const rail = useRef(null);
  const [progress, setProgress] = useState(0);
  if (TILES.length < 3) return null;
  const onScroll = () => {
    const el = rail.current;
    if (el) setProgress(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
  };
  return (
    <section className="overflow-hidden bg-white py-24 lg:py-36" aria-labelledby="home-work-heading">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Selected work</Eyebrow>
            <Heading id="home-work-heading" className="mt-5 text-ink">
              See how we bring <span className="text-ink/35">ideas to life.</span>
            </Heading>
          </div>
          <div {...reveal(2)} className="hidden md:block">
            <PillButton to="/portfolio" variant="dark">
              View all work
            </PillButton>
          </div>
        </div>
      </Container>
      {/* Phones/tablets: swipe rail with peek. Desktop: bento grid. */}
      <div
        ref={rail}
        onScroll={onScroll}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 sm:px-8 lg:mx-auto lg:mt-14 lg:grid lg:max-w-7xl lg:grid-flow-dense lg:auto-rows-[270px] lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:px-12"
      >
        {TILES.map((t, i) => (
          <Tile key={t.src + i} t={t} i={i} span={SPAN[i]} />
        ))}
      </div>
      <Container className="mt-8 flex items-center justify-between gap-6 lg:hidden">
        <span className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-ink/10" aria-hidden>
          <span className="absolute inset-y-0 left-0 rounded-full bg-ink transition-[width] duration-150" style={{ width: `${Math.max(12, progress * 100)}%` }} />
        </span>
        <PillButton to="/portfolio" variant="dark">
          View all work
        </PillButton>
      </Container>
    </section>
  );
}
