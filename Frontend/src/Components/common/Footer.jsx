import React from "react";
import { Link } from "react-router-dom";
import { Wordmark } from "../../ui/kit";
import { FaXTwitter, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa6";
import { BUSINESS, telHref, waHref, addressLine, mapsLink, HOURS_DISPLAY, COURSES_URL } from "../../seo/business.js";
import { CORE_SERVICES, EXTRA_SERVICES } from "../../data/services.js";
import { LANDING_PAGES, LANDING_PAGE_ORDER, INDIA_PAGE_PATH } from "../../data/landingPages.data.js";

/**
 * Redesign footer: global services in the main column, the Aligarh SEO pages in their own
 * "Aligarh" column (so local search keeps its internal links), and the real studio address.
 */
const services = [...CORE_SERVICES, ...EXTRA_SERVICES].map((s) => ({ name: s.name, href: s.globalPath }));
const company = [
  { name: "About", href: "/about-us" },
  { name: "Work", href: "/portfolio" },
  { name: "Pricing", href: "/pricing" },
  { name: "Blog", href: "/insights" },
  { name: "Contact", href: "/contact-us" },
];
const local = LANDING_PAGE_ORDER.map((p) => ({ name: LANDING_PAGES[p].serviceName, href: p }));
const SOCIAL = [
  { name: "Instagram", icon: FaInstagram, href: "https://www.instagram.com/thebrandsway/" },
  { name: "LinkedIn", icon: FaLinkedin, href: "https://www.linkedin.com/company/the-brandsway/" },
  { name: "Facebook", icon: FaFacebook, href: "https://www.facebook.com/Thebrandsway" },
  { name: "X", icon: FaXTwitter, href: "https://x.com/BrandsWay00/" },
];

const DEVELOPER_URL = "https://portfolio-rgzt.vercel.app/";

const Col = ({ title, links }) => (
  <div>
    <h2 className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/45">{title}</h2>
    <ul className="mt-5 space-y-1">
      {links.map((l) => (
        <li key={l.href}>
          {/^https?:/.test(l.href) ? (
            <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 text-sm text-white/70 transition-colors hover:text-white">
              {l.name}
            </a>
          ) : (
            <Link to={l.href} className="inline-block py-1.5 text-sm text-white/70 transition-colors hover:text-white">
              {l.name}
            </Link>
          )}
        </li>
      ))}
    </ul>
  </div>
);

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink px-5 pb-28 pt-20 text-white sm:px-8 lg:px-12 lg:pb-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Link to="/" className="inline-block text-[44px] leading-none sm:text-[56px]" aria-label="The BrandsWay home">
              <Wordmark />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">Good brands get noticed. Great ones get remembered. We&apos;ve helped 120+ brands do both.</p>
            <address className="mt-8 space-y-1 text-sm not-italic text-white/55">
              <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="block py-1 hover:text-white">
                Studio: {addressLine()}
              </a>
              <span className="block">{HOURS_DISPLAY} (IST)</span>
              <span className="block">
                <a href={telHref()} className="inline-block py-2 text-white/80 hover:text-white">{BUSINESS.telephoneDisplay}</a>
                {" · "}
                <a href={waHref()} target="_blank" rel="noopener noreferrer" className="inline-block py-2 text-white/80 hover:text-white">WhatsApp</a>
                {" · "}
                <a href={`mailto:${BUSINESS.email}`} className="inline-block py-2 text-white/80 hover:text-white">Email</a>
              </span>
            </address>
            <div className="mt-6 flex gap-2">
              {SOCIAL.map(({ name, icon: Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`The BrandsWay on ${name}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white/50 hover:text-white"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <Col title="Services" links={services} />
            <Col title="Company" links={company} />
            <Col title="Aligarh" links={local} />
            <Col
              title="More"
              links={[
                { name: "Digital Marketing in India", href: INDIA_PAGE_PATH },
                { name: "BrandsWay Skills", href: COURSES_URL },
                { name: "Terms", href: "/terms-and-condition" },
                { name: "Privacy", href: "/privacy-policy" },
              ]}
            />
          </div>
        </div>
        <p aria-hidden className="display pointer-events-none mt-16 select-none whitespace-nowrap text-center text-[17vw] leading-[0.8] text-fade opacity-30 lg:text-[min(16vw,240px)]">
          BrandsWay
        </p>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between lg:pr-20">
          <p>© {new Date().getFullYear()} The BrandsWay. Real enquiries. Honest reports.</p>
          <p>
            Designed &amp; developed by{" "}
            <a
              href={DEVELOPER_URL}
              target="_blank"
              rel="noopener"
              className="inline-block py-2 font-medium text-white underline decoration-brand-on-dark decoration-1 underline-offset-4 transition-colors hover:text-brand-on-dark"
            >
              Atif Afsar
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
