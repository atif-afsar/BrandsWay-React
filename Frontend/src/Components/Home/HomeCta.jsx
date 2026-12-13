import React from "react";
import { MessageCircle, Phone, MapPin, Clock } from "lucide-react";
import { BUSINESS, waHref, telHref, addressLine, mapsLink, HOURS_DISPLAY } from "../../seo/business.js";

/** Audit B5 #10: final CTA with WhatsApp, phone and the office details. */
export default function HomeCta() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28" aria-labelledby="home-cta-heading">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#0F1115] p-8 text-white sm:p-12 lg:p-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 id="home-cta-heading" className="font-['Syne',_sans-serif] text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Get your free <span className="text-[#C61407]">marketing check-up</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg text-gray-400">
              Send us your Instagram or Google profile. We'll tell you honestly what's working, what isn't, and what we'd do first. No obligation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={waHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#25D366] px-7 py-3 text-sm font-bold text-[#0b3d1f] hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                WhatsApp us
              </a>
              <a
                href={telHref()}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-white/30 px-7 py-3 text-sm font-semibold text-white hover:border-white"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Call {BUSINESS.telephoneDisplay}
              </a>
            </div>
          </div>
          <ul className="space-y-5 rounded-3xl bg-white/5 p-7 text-sm text-gray-300">
            <li className="flex gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-[#C61407]" aria-hidden />
              <span>
                {addressLine()}
                <br />
                <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="inline-block py-3 font-semibold text-white underline underline-offset-4">
                  Get directions
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <Clock className="h-5 w-5 shrink-0 text-[#C61407]" aria-hidden />
              {HOURS_DISPLAY}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
