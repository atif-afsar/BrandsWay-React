import React from "react";
import { RotatingBadge, TagPill, PillButton, Container } from "../../ui/kit";
import { useSpotlight } from "../../ui/motionUtils";
import { waHref } from "../../seo/business.js";

/**
 * Homepage hero: generated crimson background art, headline lines sliding up out of a mask
 * (transform only, so the H1 paints immediately), cursor spotlight on desktop, scroll cue.
 */
export default function Hero() {
  const spot = useSpotlight();
  return (
    <section
      ref={spot}
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-ink pb-32 pt-28 text-white sm:pb-44 lg:min-h-[96vh] lg:pt-40"
    >
      {/* Background art generated for the redesign (design-src/hero-glow.png): crimson light + horizon line. */}
      <img
        src="/design/hero-glow.webp"
        srcSet="/design/hero-glow-sm.webp 900w, /design/hero-glow.webp 1920w"
        sizes="100vw"
        alt=""
        aria-hidden
        fetchPriority="high"
        className="animate-breathe absolute inset-0 -z-10 h-full w-full object-cover object-[20%_0%]"
      />
      <div aria-hidden className="spotlight pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

      <Container className="relative">
        <div className="load-up">
          <TagPill dark>Digital marketing agency</TagPill>
        </div>
        <h1 className="display mt-8 text-[58px] sm:text-[92px] lg:text-[128px]">
          <span className="line-mask">
            <span style={{ "--d": "80ms" }}>Your Digital{" "}</span>
          </span>
          <span className="line-mask">
            <span style={{ "--d": "200ms" }}>
              Growth <span className="text-fade">Partner</span>
            </span>
          </span>
        </h1>
        <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-md">
            <p className="load-up text-[17px] leading-relaxed text-white/65" style={{ "--d": "420ms" }}>
              Social media, SEO, ads, branding and websites that help ambitious brands grow faster.
            </p>
            <div className="load-up mt-8 flex flex-col gap-3 min-[420px]:flex-row" style={{ "--d": "540ms" }}>
              <PillButton href={waHref()} variant="red" className="justify-between">
                Get a free audit
              </PillButton>
              <PillButton to="/portfolio" variant="ghost" className="justify-between">
                See our work
              </PillButton>
            </div>
          </div>
          <div className="load-up hidden sm:block" style={{ "--d": "700ms" }}>
            <RotatingBadge className="text-white/70" />
          </div>
        </div>
      </Container>

      <div aria-hidden className="load-up absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex" style={{ "--d": "1000ms" }}>
        <span className="text-[10px] uppercase tracking-[0.35em] text-white/45">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-white/10">
          <span className="animate-scroll-cue absolute inset-0 bg-white/70" />
        </span>
      </div>
    </section>
  );
}
