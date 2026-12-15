import React from "react";
import { useLocation } from "react-router-dom";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { waHref, telHref } from "../../seo/business.js";
import { useScrolledPast } from "../../ui/motionUtils";

/**
 * App-style bottom bar on phones and tablets: appears after the first screen, so the main
 * action (free audit on WhatsApp) and a call button are always one thumb-tap away.
 * Replaces the floating WhatsApp button below the lg breakpoint.
 */
export default function MobileActionBar() {
  const past = useScrolledPast(520);
  const { pathname } = useLocation();
  if (pathname === "/contact-us") return null;
  return (
    <div
      className={`fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-[55] transition-all duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] lg:hidden ${
        past ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[140%] opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-md items-center gap-2 rounded-full border border-white/10 bg-ink/90 p-1.5 shadow-[0_18px_50px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl">
        <a
          href={waHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="tap flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-full bg-brand px-5 text-[15px] font-medium text-white"
        >
          <FaWhatsapp className="h-5 w-5" aria-hidden />
          Get a free audit
        </a>
        <a href={telHref()} aria-label="Call The BrandsWay" className="tap flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white/10 text-white">
          <Phone className="h-5 w-5" aria-hidden />
        </a>
      </div>
    </div>
  );
}
