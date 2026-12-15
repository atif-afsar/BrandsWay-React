import React from "react";
import { Eyebrow, Heading, Container } from "../../ui/kit";

/**
 * Approach on a dotted grid: three cards that stack on top of each other as you scroll
 * (position: sticky, works the same on phones and desktops).
 */
const STEPS = [
  { n: "01", title: "Build", body: "Deep-dive audit, strong foundations and a sharp plan for month one.", tone: "bg-white text-ink", sub: "text-muted" },
  { n: "02", title: "Learn", body: "Standout content and campaigns, tested and refined for maximum impact.", tone: "bg-ink-2 text-white", sub: "text-white/60" },
  { n: "03", title: "Grow", body: "Scale what performs best and set bigger goals for the next 90 days.", tone: "bg-brand text-white", sub: "text-white/80" },
];

export default function HomeApproach() {
  return (
    <section className="dot-grid bg-paper py-24 lg:py-36" aria-labelledby="home-approach-heading">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>Our approach</Eyebrow>
          <Heading id="home-approach-heading" className="mt-5 text-ink">
            Your first 90 days, <span className="text-ink/35">mapped out.</span>
          </Heading>
        </div>
        <ol className="relative">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className={`sticky mb-6 flex min-h-[300px] flex-col justify-between rounded-[28px] p-8 shadow-[0_-20px_60px_-30px_rgba(8,9,11,0.35)] ring-1 ring-black/5 sm:min-h-[340px] sm:p-12 ${s.tone}`}
              style={{ top: `${96 + i * 28}px` }}
            >
              <div className="flex items-start justify-between">
                <span className={`text-sm ${s.sub}`}>{s.n} / 03</span>
                <span className={`text-sm ${s.sub}`}>Month {i + 1}</span>
              </div>
              <div>
                <h3 className="display text-[56px] sm:text-[80px]">{s.title}</h3>
                <p className={`mt-3 max-w-md text-[17px] leading-relaxed ${s.sub}`}>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
