import React from "react";
import { TEAM } from "../../data/team";

/** Team grid: hidden until real photos, names and roles are added to data/team.js. */
export default function TeamGrid() {
  if (!TEAM.length) return null;
  return (
    <section className="bg-white py-20 lg:py-28" aria-labelledby="team-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C61407]">Our team</p>
        <h2 id="team-heading" className="mb-12 font-['Syne',_sans-serif] text-4xl font-bold tracking-tight text-[#0F1115] md:text-5xl">
          The people doing your work
        </h2>
        <ul className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
          {TEAM.map((m) => (
            <li key={m.name}>
              <img src={m.photo} alt={m.name} loading="lazy" className="aspect-square w-full rounded-3xl object-cover" />
              <p className="mt-3 font-bold text-[#0F1115]">{m.name}</p>
              <p className="text-sm text-[#5B6270]">{m.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
