import React from "react";
import { APPROVED_CLIENTS } from "../data/clientsData";

/**
 * Client logos only, never names on screen (owner decision). The name stays in alt text
 * for screen readers. Logos live in public/clients/<slug>.(webp|png|svg) and are set in clients.json → "logo".
 * "logoShape": "circle" rounds logos saved from a round crop (dark corners).
 * Every logo sits whole (object-contain) on a white rounded tile, so wide wordmarks are never cropped.
 * Hidden until at least 4 logos exist, so the section never looks empty.
 */
export const LOGO_CLIENTS = APPROVED_CLIENTS.filter((c) => c.logo);

export default function LogoWall({ dark = false, title = "Trusted by 120+ growing brands", min = 4, className = "" }) {
  if (LOGO_CLIENTS.length < min) return null;
  const row = [...LOGO_CLIENTS, ...LOGO_CLIENTS];
  const item = (c, i, hidden) => (
    <li key={`${c.slug}-${i}`} className="shrink-0" aria-hidden={hidden || undefined}>
      <span className={`flex h-24 w-24 items-center justify-center overflow-hidden rounded-[20px] bg-white p-2 ring-1 sm:h-28 sm:w-28 ${dark ? "ring-white/10" : "ring-ink/[0.06]"}`}>
        <img
          src={c.logo}
          alt={hidden ? "" : `${c.name} logo`}
          width="240"
          height="240"
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-contain opacity-75 ${c.logoShape === "circle" ? "rounded-full" : ""} grayscale transition duration-300 hover:opacity-100 hover:grayscale-0`}
        />
      </span>
    </li>
  );
  return (
    <section aria-label={title} className={`overflow-hidden py-14 ${className}`}>
      <p className={`mb-8 text-center text-[11px] font-medium uppercase tracking-[0.28em] ${dark ? "text-white/50" : "text-muted"}`}>{title}</p>
      <div className="pause-on-hover relative [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="animate-marquee flex w-max items-center gap-4 sm:gap-6">
          {row.map((c, i) => item(c, i, i >= LOGO_CLIENTS.length))}
        </ul>
      </div>
    </section>
  );
}
