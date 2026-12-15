import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow, Heading, PillButton, Container } from "../../ui/kit";
import { CORE_SERVICES } from "../../data/services";
import { reveal } from "../../ui/motionUtils";

/** Dark numbered services list (REDESIGN_PLAN §3 #4). Each row links to the global service page. */
export default function HomeServices({ headingId = "home-services-heading" }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-24 text-white lg:py-36" aria-labelledby={headingId}>
      <img src="/design/services-glow.webp" alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-x-0 top-0 -z-10 h-[70%] w-full object-cover object-top" />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow dark>Services</Eyebrow>
            <Heading id={headingId} className="mt-5">
              What can we do for <span className="text-fade">your business?</span>
            </Heading>
            <p {...reveal(2)} className="mt-8 max-w-sm text-white/55">Pick one, or let us run them together.</p>
            <div {...reveal(3)} className="mt-8">
              <PillButton to="/services" variant="light">
                Explore our services
              </PillButton>
            </div>
          </div>
          <ol className="border-t border-white/10">
            {CORE_SERVICES.map((s, i) => (
              <li key={s.key} className="border-b border-white/10" {...reveal(i, "", 80)}>
                <Link
                  to={s.globalPath}
                  className="tap group relative isolate flex items-center gap-5 overflow-hidden rounded-2xl px-2 py-7 sm:gap-8 sm:px-5 sm:py-9"
                >
                  <span aria-hidden className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-2xl bg-gradient-to-r from-brand/25 via-white/[0.04] to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <span className="w-10 text-sm text-white/40 transition-colors group-hover:text-brand-on-dark">({String(i + 1).padStart(2, "0")})</span>
                  <span className="flex-1">
                    <span className="block text-[24px] font-light tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-2 sm:text-[34px]">{s.name}</span>
                    <span className="mt-1 block text-sm text-white/45">{s.short}</span>
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 transition-all group-hover:rotate-45 group-hover:border-brand group-hover:bg-brand">
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
