import React from "react";
import { Eyebrow, Heading } from "../../ui/kit";
import { ScrollFillText, CountUp } from "../../ui/motion";
import { reveal } from "../../ui/motionUtils";
import ConnectKeys from "../../ui/ConnectKeys";
import { STATS } from "../../data/stats";

/**
 * White panel that overlaps the hero (REDESIGN_PLAN §3 #2).
 * Stats come from data/stats.js (owner-supplied figures).
 */
const COLS = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" };

export default function HomeIntro() {
  return (
    <section className="relative z-10 -mt-24 px-3 sm:px-5" aria-labelledby="home-intro-heading">
      <div className="mx-auto max-w-[1360px] rounded-[28px] bg-white px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <Heading id="home-intro-heading" className="mt-5 text-ink lg:!text-[60px]">
              Building brands that lead.
            </Heading>
          </div>
          <div>
            <ScrollFillText
              className="text-[24px] font-light leading-[1.32] tracking-[-0.02em] text-ink sm:text-[30px]"
              text="We turn ambitious brands into the names people remember, trust and choose. Strategy, creativity and performance working as one, so every campaign builds your brand and grows your business."
            />
            <div {...reveal(2)}>
              <ConnectKeys className="mt-10" />
            </div>
          </div>
        </div>
        {STATS.length === 1 ? (
          <dl className="mt-16 flex flex-col gap-4 border-t border-line pt-10 sm:flex-row sm:items-end sm:justify-between">
            <dt {...reveal(2)} className="order-2 max-w-xs pb-4 text-[20px] font-light leading-snug tracking-[-0.01em] text-ink sm:text-right">
              {STATS[0].label}
              <span className="mt-1 block text-sm text-muted">across education, food, fashion, healthcare and more.</span>
            </dt>
            <dd className="display order-1 text-[104px] text-ink sm:text-[150px] lg:text-[190px]" {...reveal(0, "scale")}>
              <CountUp value={STATS[0].value} />
            </dd>
          </dl>
        ) : (
          <dl className={`mt-16 grid grid-cols-1 border-t border-line ${COLS[STATS.length] || COLS[4]}`}>
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col border-b border-line py-8 sm:border-b-0 sm:border-l sm:px-8 sm:first:border-l-0 sm:first:pl-0">
                <dt className="order-2 mt-2 text-sm text-muted">{s.label}</dt>
                <dd className="display order-1 text-[64px] text-ink lg:text-[88px]"><CountUp value={s.value} /></dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
