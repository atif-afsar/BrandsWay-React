import { Glow, HorizonArc, TagPill, PillButton } from "../ui/kit";
import React from "react";
import { Link } from "react-router-dom";
import { SEOHead } from "../seo/SEOHead";
import { PAGE_META } from "../seo/routesMeta.js";
import { waHref } from "../seo/business.js";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/portfolio", label: "Our Work" },
  { to: "/insights", label: "Blog" },
  { to: "/contact-us", label: "Contact" },
];

const NotFound = () => (
  <main className="relative isolate flex min-h-screen items-center overflow-hidden bg-ink px-6 pb-20 pt-32 text-white">
    <SEOHead {...PAGE_META.notFound} noindex />
    <Glow strong className="-left-48 -top-64 h-[700px] w-[700px]" />
    <HorizonArc className="bottom-0 left-0 h-1/2 w-full" />
    <div className="relative mx-auto w-full max-w-5xl">
      <TagPill dark>Error 404</TagPill>
      <h1 className="display mt-8 text-[52px] sm:text-[88px]">
        This page <span className="text-fade">doesn't exist.</span>
      </h1>
      <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-white/60">The link may be old or mistyped. Try one of these pages, or message us on WhatsApp.</p>
      <ul className="mt-10 flex flex-wrap gap-2">
        {LINKS.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="inline-flex min-h-[44px] items-center rounded-full border border-white/20 px-5 text-sm text-white/85 transition-colors hover:border-white/60 hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10">
        <PillButton href={waHref()} variant="red">WhatsApp us</PillButton>
      </div>
    </div>
  </main>
);

export default NotFound;
