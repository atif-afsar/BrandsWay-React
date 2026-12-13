import React from "react";
import { TEAM } from "../../data/team";
import { Eyebrow, Heading, Container } from "../../ui/kit";

/** Team grid: hidden until real photos, names and roles are added to data/team.js. */
export default function TeamGrid() {
  if (!TEAM.length) return null;
  return (
    <section className="bg-paper py-24 lg:py-32" aria-labelledby="team-heading">
      <Container>
        <Eyebrow>Our team</Eyebrow>
        <Heading id="team-heading" className="mt-5 text-ink">
          The people doing <span className="text-ink/35">your work.</span>
        </Heading>
        <ul className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {TEAM.map((m) => (
            <li key={m.name}>
              <img src={m.photo} alt={m.name} loading="lazy" className="aspect-[4/5] w-full rounded-[20px] object-cover grayscale transition hover:grayscale-0" />
              <p className="mt-3 font-medium text-ink">{m.name}</p>
              <p className="text-sm text-muted">{m.role}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
