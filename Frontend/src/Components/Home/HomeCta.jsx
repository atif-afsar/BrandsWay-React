import React from "react";
import { Mail } from "lucide-react";
import { Glow, HorizonArc, PillButton, Container } from "../../ui/kit";
import ConnectKeys from "../../ui/ConnectKeys";
import { BUSINESS, waHref } from "../../seo/business.js";

/** Final call to action (REDESIGN_PLAN §3 #10). */
export default function HomeCta({ title = "Let's grow your brand.", note = "Share your Instagram or website and get a free growth audit with clear, practical next steps." }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-28 text-white lg:py-40" aria-labelledby="home-cta-heading">
      <Glow strong className="-bottom-80 left-1/2 h-[700px] w-[1000px] -translate-x-1/2 opacity-80" />
      <HorizonArc className="left-0 top-0 h-full w-full opacity-60" />
      <img src="/design/glass-shapes.webp" alt="" aria-hidden width="900" height="630" loading="lazy" decoding="async" className="pointer-events-none absolute -right-24 top-10 -z-0 hidden w-[420px] rotate-12 opacity-70 lg:block" />
      <Container className="relative text-center">
        <h2 id="home-cta-heading" className="display mx-auto max-w-4xl text-[52px] sm:text-[80px] lg:text-[104px]">
          {title}
        </h2>
        <p className="mx-auto mt-8 max-w-lg text-white/60">{note}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <PillButton href={waHref()} variant="red">
            WhatsApp us
          </PillButton>
          <PillButton href={`mailto:${BUSINESS.email}`} variant="ghost" icon={Mail}>
            Email us
          </PillButton>
        </div>
        <ConnectKeys dark className="mt-14 justify-center" />
      </Container>
    </section>
  );
}
