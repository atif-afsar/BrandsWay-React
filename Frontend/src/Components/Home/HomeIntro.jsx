import React from "react";
import { Eyebrow, Heading, SplitText } from "../../ui/kit";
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
            <SplitText
              strong="We turn ambitious brands into the names people remember, trust and choose."
              rest="Strategy, creativity and performance working as one, so every campaign builds your brand and grows your business."
            />
            <ConnectKeys className="mt-10" />
          </div>
        </div>
        {STATS.length === 1 ? (
          <dl className="mt-16 flex flex-col gap-4 border-t border-line pt-10 sm:flex-row sm:items-end sm:justify-between">
            <dd className="display text-[96px] text-ink sm:text-[150px] lg:text-[180px]">{STATS[0].value}</dd>
            <dt className="max-w-xs pb-4 text-[20px] font-light leading-snug tracking-[-0.01em] text-ink sm:text-right">
              {STATS[0].label}
              <span className="mt-1 block text-sm text-muted">across education, food, fashion, healthcare and more.</span>
            </dt>
          </dl>
        ) : (
          <dl className={`mt-16 grid grid-cols-1 border-t border-line ${COLS[STATS.length] || COLS[4]}`}>
            {STATS.map((s) => (
              <div key={s.label} className="border-b border-line py-8 sm:border-b-0 sm:border-l sm:px-8 sm:first:border-l-0 sm:first:pl-0">
                <dd className="display text-[64px] text-ink lg:text-[88px]">{s.value}</dd>
                <dt className="mt-2 text-sm text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
