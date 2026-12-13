import React from "react";
import { Eyebrow, Heading, Container } from "../../ui/kit";

// Values in plain words (audit B5 About, UI-07).
const VALUES = [
  { title: "We tell you the truth", desc: "If something isn't working, we say so and change it." },
  { title: "You see the numbers", desc: "Reach, enquiries and cost per lead, every month." },
  { title: "You approve everything", desc: "Nothing goes live without your OK." },
  { title: "You talk to the makers", desc: "The people doing your work answer your messages." },
];

export default function CorePrinciples() {
  return (
    <section className="dot-grid bg-paper py-24 lg:py-32" aria-labelledby="values-heading">
      <Container>
        <Eyebrow>How we work</Eyebrow>
        <Heading id="values-heading" className="mt-5 text-ink">
          What you can <span className="text-ink/35">expect.</span>
        </Heading>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <li key={v.title} className="rounded-[24px] border border-line bg-white p-8">
              <span className="text-sm text-muted">0{i + 1}</span>
              <h3 className="mt-8 text-[24px] font-light leading-tight tracking-[-0.03em] text-ink">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{v.desc}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
