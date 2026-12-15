import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Plus } from "lucide-react";
import { useSpotlight } from "./motionUtils";

/**
 * Redesign UI kit (REDESIGN_PLAN.md §1). The glows, arc and badge are CSS/SVG,
 * so they stay sharp and cost nothing to load.
 */

/** Soft crimson light. Place inside a `relative overflow-hidden` parent. */
export function Glow({ className = "", strong = false }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
      style={{
        background: strong
          ? "radial-gradient(closest-side, rgba(198,20,7,.95), rgba(122,10,3,.55) 45%, transparent 100%)"
          : "radial-gradient(closest-side, rgba(198,20,7,.65), rgba(122,10,3,.3) 50%, transparent 100%)",
      }}
    />
  );
}

/** Thin curved horizon line, like the edge of a planet. */
export function HorizonArc({ className = "" }) {
  return (
    <svg aria-hidden className={`pointer-events-none absolute ${className}`} viewBox="0 0 1600 600" fill="none" preserveAspectRatio="none">
      <defs>
        <linearGradient id="bw-arc" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".45" stopColor="#ffb3ad" stopOpacity=".55" />
          <stop offset=".75" stopColor="#fff" stopOpacity=".9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 590 C 420 210, 1100 70, 1600 120" stroke="url(#bw-arc)" strokeWidth="1.4" />
    </svg>
  );
}

/** Rotating circular text with a four-point star in the middle. */
export function RotatingBadge({ text = "SOCIAL · SEO · ADS · BRANDING · AUTOMATION · ", className = "" }) {
  return (
    <div aria-hidden className={`relative h-28 w-28 sm:h-32 sm:w-32 ${className}`}>
      <svg viewBox="0 0 120 120" className="animate-spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id="bw-circle" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
        </defs>
        <text fill="currentColor" fontSize="9.2" letterSpacing="2.4" className="uppercase">
          <textPath href="#bw-circle">{text}</textPath>
        </text>
      </svg>
      <img src="/design/star-emblem.webp" alt="" width="56" height="56" loading="lazy" className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}

/** Small outlined pill above a headline: "+ Growth marketing studio". */
export function TagPill({ children, dark = false, className = "" }) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12px] font-medium tracking-wide ${
        dark ? "border-white/20 text-white/80" : "border-ink/15 text-ink/70"
      } ${className}`}
    >
      <Plus className="h-3 w-3" aria-hidden />
      {children}
    </p>
  );
}

/** Small uppercase label used as a section eyebrow. */
/* The BrandsWay wordmark, as in the brand logo: "Brands" in white (or ink), "Way" in red. */
export function Wordmark({ dark = true, className = "" }) {
  return (
    <span className={`font-semibold tracking-[-0.035em] ${dark ? "text-white" : "text-ink"} ${className}`}>
      Brands<span className={dark ? "text-brand-on-dark" : "text-brand"}>Way</span>
    </span>
  );
}

export function Eyebrow({ children, dark = false, className = "" }) {
  return <p data-reveal="" className={`text-[11px] font-medium uppercase tracking-[0.28em] ${dark ? "text-white/55" : "text-muted"} ${className}`}>{children}</p>;
}

const PILL = {
  red: "bg-brand text-white hover:bg-[#a51005]",
  light: "bg-white text-ink hover:bg-paper",
  dark: "bg-ink text-white hover:bg-black",
  ghost: "border border-white/25 text-white hover:border-white/60",
  outline: "border border-ink/20 text-ink hover:border-ink/60",
};
const DOT = {
  red: "bg-white text-brand",
  light: "bg-ink text-white",
  dark: "bg-brand text-white",
  ghost: "bg-white text-ink",
  outline: "bg-ink text-white",
};

/**
 * Pill button with the arrow circle on the right, as in the reference.
 * `to` → internal Link, `href` → external link (new tab), otherwise a <button>.
 */
export function PillButton({ to, href, onClick, variant = "red", children, className = "", icon: Icon = ArrowUpRight, ...rest }) {
  const cls = `tap group inline-flex min-h-[52px] items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-[14px] font-medium transition-colors ${PILL[variant]} ${className}`;
  const body = (
    <>
      <span>{children}</span>
      <span className={`flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${DOT[variant]}`}>
        <Icon className="h-4 w-4" aria-hidden />
      </span>
    </>
  );
  if (to) return <Link to={to} className={cls} {...rest}>{body}</Link>;
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>{body}</a>;
  return <button type="button" onClick={onClick} className={cls} {...rest}>{body}</button>;
}

/** Section wrapper with the standard width and padding. */
export function Container({ children, className = "" }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

/** Big light section heading. `as` lets a page choose h1/h2/h3. */
export function Heading({ as: Tag = "h2", children, className = "", id }) {
  return (
    <Tag id={id} data-reveal="" style={{ "--d": "80ms" }} className={`display text-[40px] sm:text-[56px] lg:text-[68px] ${className}`}>
      {children}
    </Tag>
  );
}

/** Paragraph whose first part is dark and the rest grey, like the reference intro. */
export function SplitText({ strong, rest, dark = false, className = "" }) {
  return (
    <p data-reveal="" style={{ "--d": "120ms" }} className={`text-[22px] font-light leading-[1.35] tracking-[-0.015em] sm:text-[28px] ${className}`}>
      <span className={dark ? "text-white" : "text-ink"}>{strong} </span>
      <span className={dark ? "text-white/40" : "text-ink/35"}>{rest}</span>
    </p>
  );
}

/**
 * Standard dark page hero for inner pages: glow, arc, tag pill, large light H1, one line of text.
 * `overlap` leaves room at the bottom for a white panel that overlaps the hero.
 */
export function PageHero({ tag, title, fade, intro, children, breadcrumb, overlap = false, compact = false }) {
  const spot = useSpotlight();
  return (
    <section
      ref={spot}
      className={`relative isolate overflow-hidden bg-ink text-white ${compact ? "pb-16 pt-32 lg:pt-40" : "pt-36 lg:pt-44"} ${overlap ? "pb-40" : compact ? "" : "pb-24 lg:pb-28"}`}
    >
      <Glow strong className="animate-breathe -left-48 -top-64 h-[680px] w-[680px]" />
      <div aria-hidden className="spotlight pointer-events-none absolute inset-0" />
      <HorizonArc className="bottom-0 left-0 h-1/2 w-full" />
      <Container className="relative">
        {breadcrumb && <div className="load-up">{breadcrumb}</div>}
        {tag && (
          <div className="load-up" style={{ "--d": "60ms" }}>
            <TagPill dark className={breadcrumb ? "mt-6" : ""}>{tag}</TagPill>
          </div>
        )}
        <h1 className={`display mt-8 max-w-5xl ${compact ? "text-[40px] sm:text-[56px] lg:text-[68px]" : "text-[48px] sm:text-[76px] lg:text-[96px]"}`}>
          <span className="line-mask">
            <span style={{ "--d": "120ms" }}>
              {title}
              {fade && <> <span className="text-fade">{fade}</span></>}
            </span>
          </span>
        </h1>
        {intro && (
          <p className="load-up mt-8 max-w-xl text-[17px] leading-relaxed text-white/60" style={{ "--d": "380ms" }}>
            {intro}
          </p>
        )}
        {children && <div className="load-up" style={{ "--d": "480ms" }}>{children}</div>}
      </Container>
    </section>
  );
}
