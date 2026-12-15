import React from "react";

/** Large moving keyword band between sections, solid and outline words alternating. Decorative. */
const WORDS = ["Strategy", "Social", "Search", "Performance", "Branding", "Automation", "Websites", "Growth"];

function Row({ reverse = false }) {
  const list = [...WORDS, ...WORDS];
  return (
    <div className={`flex w-max items-center gap-8 sm:gap-12 ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}>
      {list.map((w, i) => (
        <span key={i} className="flex items-center gap-8 sm:gap-12">
          <span className={`display whitespace-nowrap text-[64px] sm:text-[104px] lg:text-[136px] ${i % 2 ? "text-outline" : "text-ink"}`}>{w}</span>
          <svg viewBox="0 0 40 40" className="h-7 w-7 shrink-0 text-brand sm:h-10 sm:w-10">
            <path d="M20 0 C21.5 13 27 18.5 40 20 C27 21.5 21.5 27 20 40 C18.5 27 13 21.5 0 20 C13 18.5 18.5 13 20 0Z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export default function KeywordBand() {
  return (
    <div aria-hidden className="overflow-hidden bg-paper py-10 sm:py-16">
      <Row />
      <div className="mt-2 sm:mt-4">
        <Row reverse />
      </div>
    </div>
  );
}
