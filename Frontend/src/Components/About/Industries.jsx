import React from "react";
import { Eyebrow, Heading, Container } from "../../ui/kit";

// Industries served (audit B5 About). No client names on screen (owner decision).
const INDUSTRIES = [
  { title: "Schools & coaching", desc: "Admissions campaigns and parent-friendly pages." },
  { title: "Restaurants & food", desc: "Menu reels, offers and festive creatives." },
  { title: "Fashion & retail", desc: "Product shoots, styling reels and online stores." },
  { title: "Clinics & diagnostics", desc: "Trust-building content and local search." },
  { title: "Local services", desc: "Get found on Google and stay visible on Instagram." },
];

export default function Industries() {
  return (
    <section className="bg-white py-24 lg:py-32" aria-labelledby="industries-heading">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <Eyebrow>Who we help</Eyebrow>
          <Heading id="industries-heading" className="mt-5 text-ink">
            Industries we <span className="text-ink/35">know.</span>
          </Heading>
        </div>
        <ul className="border-t border-line">
          {INDUSTRIES.map((x) => (
            <li key={x.title} className="grid gap-1 border-b border-line py-6 sm:grid-cols-[1fr_1.2fr] sm:gap-8">
              <h3 className="text-[22px] font-light tracking-[-0.02em] text-ink">{x.title}</h3>
              <p className="text-muted">{x.desc}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
