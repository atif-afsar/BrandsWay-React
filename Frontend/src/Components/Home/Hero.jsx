import React from "react";
import { RotatingBadge, TagPill, PillButton, Container } from "../../ui/kit";
import { waHref } from "../../seo/business.js";

/** Homepage hero (REDESIGN_PLAN §3 #1): dark, crimson glow, horizon arc, large light H1. */
export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-36 pt-36 text-white sm:pb-44 lg:min-h-[94vh] lg:pt-44">
      {/* Background art generated for the redesign (design-src/hero-glow.png): crimson light + horizon line. */}
      <img
        src="/design/hero-glow.webp"
        srcSet="/design/hero-glow-sm.webp 900w, /design/hero-glow.webp 1920w"
        sizes="100vw"
        alt=""
        aria-hidden
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[20%_0%]"
      />
      <Container className="relative">
        <TagPill dark>Growth marketing agency</TagPill>
        <h1 className="display mt-8 text-[56px] sm:text-[88px] lg:text-[120px]">
          Your Digital{" "}
          <br />
          Growth <span className="text-fade">Partner</span>
        </h1>
        <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-md">
            <p className="text-[17px] leading-relaxed text-white/60">
              Strategy, creativity and performance marketing that help ambitious brands grow faster.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillButton href={waHref()} variant="red">
                Get a free audit
              </PillButton>
              <PillButton to="/portfolio" variant="ghost">
                See our work
              </PillButton>
            </div>
          </div>
          <RotatingBadge className="hidden text-white/70 sm:block" />
        </div>
      </Container>
    </section>
  );
}
