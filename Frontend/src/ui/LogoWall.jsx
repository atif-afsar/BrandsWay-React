import React from "react";
import { APPROVED_CLIENTS } from "../data/clientsData";

/**
 * Client logos only, never names on screen (owner decision). The name stays in alt text
 * for screen readers. Logos live in public/clients/<slug>.(webp|png|svg) and are set in clients.json → "logo".
 * Instagram profile pictures are round, so logos sit in round frames unless "logoShape": "wide".
 * Hidden until at least 4 logos exist, so the section never looks empty.
 */
export const LOGO_CLIENTS = APPROVED_CLIENTS.filter((c) => c.logo);

export default function LogoWall({ dark = false, title = "Trusted by 120+ growing brands", min = 4, className = "" }) {
  if (LOGO_CLIENTS.length < min) return null;
  const row = [...LOGO_CLIENTS, ...LOGO_CLIENTS];
  const item = (c, i, hidden) => (
    <li key={`${c.slug}-${i}`} className="shrink-0" aria-hidden={hidden || undefined}>
      {c.logoShape === "wide" ? (
        <img src={c.logo} alt={hidden ? "" : `${c.name} logo`} loading="lazy" decoding="async" className={`h-10 w-auto opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0 ${dark ? "invert" : ""}`} />
      ) : (
        <img
          src={c.logo}
          alt={hidden ? "" : `${c.name} logo`}
          width="72"
          height="72"
          loading="lazy"
          decoding="async"
          className={`h-[72px] w-[72px] rounded-full object-cover ring-1 grayscale transition duration-300 hover:grayscale-0 ${dark ? "ring-white/10" : "ring-ink/10"}`}
        />
      )}
    </li>
  );
  return (
    <section aria-label={title} className={`overflow-hidden py-14 ${className}`}>
      <p className={`mb-8 text-center text-[11px] font-medium uppercase tracking-[0.28em] ${dark ? "text-white/50" : "text-muted"}`}>{title}</p>
      <div className="pause-on-hover relative [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="animate-marquee flex w-max items-center gap-10 sm:gap-14">
          {row.map((c, i) => item(c, i, i >= LOGO_CLIENTS.length))}
        </ul>
      </div>
    </section>
  );
}
