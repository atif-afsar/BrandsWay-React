import React from "react";
import { Eyebrow, Heading, Container } from "../../ui/kit";

/** Approach on a dotted grid (REDESIGN_PLAN §3 #5): the honest first 90 days, three words each. */
const STEPS = [
  { n: "01", title: "Build", body: "Deep-dive audit, strong foundations and a sharp plan for month one." },
  { n: "02", title: "Learn", body: "Standout content and campaigns, tested and refined for maximum impact." },
  { n: "03", title: "Grow", body: "Scale what performs best and set bigger goals for the next 90 days." },
];

export default function HomeApproach() {
  return (
    <section className="dot-grid bg-paper py-24 lg:py-36" aria-labelledby="home-approach-heading">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow>Our approach</Eyebrow>
          <Heading id="home-approach-heading" className="mt-5 text-ink">
            Your first 90 days, <span className="text-ink/35">mapped out.</span>
          </Heading>
        </div>
        <ol className="mt-16 grid gap-4 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="rounded-[24px] border border-line bg-white p-8 lg:p-10">
              <span className="text-sm text-muted">{s.n}</span>
              <h3 className="mt-10 text-[32px] font-light tracking-[-0.03em] text-ink">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
