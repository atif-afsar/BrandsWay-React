import React, { useEffect, useState } from "react";
import { Play, X, ArrowUpRight, Instagram } from "lucide-react";
import { WORK, WORK_TYPES, INDUSTRIES } from "../../data/work";
import { reveal } from "../../ui/motionUtils";

const chip = (active) =>
  `min-h-[44px] shrink-0 whitespace-nowrap rounded-full px-5 text-sm transition-colors ${
    active ? "bg-ink text-white" : "border border-ink/15 bg-white text-ink hover:border-ink/50"
  }`;

/* Phones: one swipeable row, edge to edge. Larger screens: wraps normally. */
const FILTER_ROW = "no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0";

function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);
  if (!item) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={item.title}>
      <button type="button" className="absolute inset-0 bg-black/80" onClick={onClose} aria-label="Close" />
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-3xl bg-black text-white sm:max-w-lg">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 hover:bg-white/40"
          aria-label="Close"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
        {item.type === "reel" ? (
          <video src={item.video} poster={item.image} controls autoPlay playsInline className="max-h-[75vh] w-full bg-black object-contain" />
        ) : (
          <img src={item.image} alt={item.title} className="max-h-[75vh] w-full object-contain" />
        )}
        <div className="p-5">
          <p className="font-semibold">{item.title}</p>
          {item.description && <p className="mt-1 text-sm text-gray-400">{item.description}</p>}
          {item.instagramUrl && (
            <a href={item.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white underline">
              <Instagram className="h-4 w-4" aria-hidden /> Watch on Instagram
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function Card({ item, onOpen }) {
  const meta = (
    <div className="p-5">
      <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
        {item.industry} · {item.type === "website" ? "Website" : item.type === "reel" ? "Reel" : "Creative"}
      </p>
      <h3 className="mt-1.5 text-[17px] font-normal tracking-[-0.01em] text-ink">{item.title}</h3>
      {item.result && <p className="mt-2 text-sm font-medium text-brand">{item.result}</p>}
    </div>
  );
  const ratio = item.type === "website" ? "aspect-[16/10] object-top" : item.type === "reel" ? "aspect-[9/16]" : "aspect-[4/5]";
  const img = <img src={item.image} alt={`${item.title}: ${item.type} for a ${item.industry.toLowerCase()} brand`} loading="lazy" decoding="async" className={`w-full object-cover ${ratio}`} />;

  if (item.type === "website") {
    return (
      <a href={item.url} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-[22px] border border-line bg-white transition-colors hover:border-ink/40">
        {img}
        <div className="flex items-start justify-between">
          {meta}
          <span className="m-5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-all group-hover:rotate-45 group-hover:border-brand group-hover:bg-brand group-hover:text-white"><ArrowUpRight className="h-4 w-4" aria-hidden /></span>
        </div>
      </a>
    );
  }
  return (
    <button type="button" onClick={() => onOpen(item)} className="group block w-full overflow-hidden rounded-[22px] border border-line bg-white text-left transition-colors hover:border-ink/40">
      <span className="relative block">
        {img}
        {item.type === "reel" && (
          <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand shadow-lg">
            <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden />
          </span>
        )}
      </span>
      {meta}
    </button>
  );
}

/** /portfolio gallery: type tabs + industry filters (audit B5 Work). */
export default function WorkGallery() {
  const [type, setType] = useState("all");
  const [industry, setIndustry] = useState("all");
  const [open, setOpen] = useState(null);

  const usedIndustries = INDUSTRIES.filter((i) => WORK.some((w) => w.industry === i));
  const items = WORK.filter((w) => (type === "all" || w.type === type) && (industry === "all" || w.industry === industry));
  const websites = items.filter((w) => w.type === "website");
  const others = items.filter((w) => w.type !== "website");

  return (
    <section className="bg-paper pb-24 pt-12 lg:pb-32" aria-labelledby="work-gallery-heading">
      <h2 id="work-gallery-heading" className="sr-only">
        Our work
      </h2>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-8 space-y-2 lg:mb-10 lg:flex lg:items-center lg:justify-between lg:gap-6 lg:space-y-0">
          <div className={FILTER_ROW} role="group" aria-label="Filter by type">
            {WORK_TYPES.map((t) => (
              <button key={t.key} type="button" aria-pressed={type === t.key} onClick={() => setType(t.key)} className={chip(type === t.key)}>
                {t.label}
              </button>
            ))}
          </div>
          <div className={FILTER_ROW} role="group" aria-label="Filter by industry">
            {["all", ...usedIndustries].map((i) => (
              <button key={i} type="button" aria-pressed={industry === i} onClick={() => setIndustry(i)} className={`${chip(industry === i)} !min-h-[40px] !px-4 text-xs`}>
                {i === "all" ? "All industries" : i}
              </button>
            ))}
          </div>
        </div>

        {items.length === 0 && <p className="py-16 text-center text-muted">Nothing here yet for this filter.</p>}

        {websites.length > 0 && (
          <ul className="mb-10 grid gap-6 md:grid-cols-2">
            {websites.map((w, i) => (
              <li key={w.id} {...reveal(i % 2, "scale")}>
                <Card item={w} onOpen={setOpen} />
              </li>
            ))}
          </ul>
        )}
        {others.length > 0 && (
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {others.map((w, i) => (
              <li key={w.id} {...reveal(i % 4, "scale", 70)}>
                <Card item={w} onOpen={setOpen} />
              </li>
            ))}
          </ul>
        )}
      </div>
      <Lightbox item={open} onClose={() => setOpen(null)} />
    </section>
  );
}
