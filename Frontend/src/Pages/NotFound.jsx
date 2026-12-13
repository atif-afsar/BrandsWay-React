import React from "react";
import { Link } from "react-router-dom";
import { SEOHead } from "../seo/SEOHead";
import { PAGE_META } from "../seo/routesMeta.js";
import { waHref } from "../seo/business.js";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/social-media-marketing-aligarh", label: "Social Media Marketing" },
  { to: "/seo-company-aligarh", label: "SEO & Local SEO" },
  { to: "/branding-agency-aligarh", label: "Branding & Design" },
  { to: "/portfolio", label: "Our Work" },
  { to: "/insights", label: "Blog" },
  { to: "/contact-us", label: "Contact" },
];

const NotFound = () => (
  <main className="min-h-screen bg-[#FAF9F6] flex items-center px-6 pt-32 pb-20">
    <SEOHead {...PAGE_META.notFound} noindex />
    <div className="max-w-3xl mx-auto w-full">
      <p className="text-[#C61407] text-xs font-bold uppercase tracking-[0.3em] mb-4">Error 404</p>
      <h1 className="font-['Syne',_sans-serif] text-4xl sm:text-6xl font-bold text-[#0F1115] tracking-tight mb-6">
        This page doesn't exist.
      </h1>
      <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-xl">
        The link may be old or mistyped. Try one of these pages, or message us on WhatsApp and we'll help.
      </p>
      <ul className="flex flex-wrap gap-3 mb-10">
        {LINKS.map((l) => (
          <li key={l.to}>
            <Link
              to={l.to}
              className="inline-block px-5 py-3 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-800 hover:border-[#C61407] hover:text-[#C61407] transition-colors"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <a
        href={waHref()}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-[#C61407] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-red-800 transition-colors"
      >
        WhatsApp us
      </a>
    </div>
  </main>
);

export default NotFound;
