import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { waHref } from "../../seo/business.js";

/**
 * Floating WhatsApp button on every page (audit NAV-03).
 * 56 px tap target, kept clear of the iPhone home bar, and fixed in place on mobile.
 */
const WhatsAppFloat = () => (
  <a
    href={waHref()}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with The BrandsWay on WhatsApp"
    className="group fixed z-[60] right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:right-6 sm:bottom-6 flex items-center gap-2 rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 hover:bg-[#1ebe5a] transition-colors h-14 pl-4 pr-4 sm:pr-5"
  >
    <FaWhatsapp className="w-7 h-7 shrink-0" aria-hidden />
    <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">Free marketing check-up</span>
  </a>
);

export default WhatsAppFloat;
