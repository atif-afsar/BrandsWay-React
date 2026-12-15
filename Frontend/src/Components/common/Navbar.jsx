import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { ChevronDown } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { waHref, BUSINESS } from '../../seo/business.js';
import { CORE_SERVICES } from '../../data/services.js';

/** Menu: Services ▾ · Work · Pricing · About · Blog · Contact (redesign: small uppercase pills on a dark bar). */
const navItems = [
  { label: "Services", services: true },
  { label: "Work", to: "/portfolio" },
  { label: "Pricing", to: "/pricing" },
  { label: "About", to: "/about-us" },
  { label: "Blog", to: "/insights", match: (p) => p === "/insights" || p.startsWith("/blog/") },
  { label: "Contact", to: "/contact-us" },
];

const linkedServices = CORE_SERVICES.map((s) => ({ ...s, path: s.globalPath }));
const servicePaths = new Set([...CORE_SERVICES.flatMap((s) => [s.path, s.globalPath]), "/services"]);
const isActive = (item, pathname) =>
  item.services ? servicePaths.has(pathname) || pathname.startsWith("/services/") : item.match ? item.match(pathname) : pathname === item.to;

const navLinkClass = "relative group whitespace-nowrap rounded-full px-3.5 py-2 transition-colors duration-200 hover:bg-white/10 hover:text-white";


const AuditButton = ({ className, onClick }) => (
  <a href={waHref()} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>
    <FaWhatsapp className="w-4 h-4" aria-hidden />
    Let's talk
  </a>
);

/** Desktop Services dropdown: opens on hover or click, closes on Escape, outside click or choosing a service. */
const ServicesMenu = ({ active }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((o) => !o)}
        className={`${navLinkClass} flex items-center gap-1 ${active ? "bg-white/10 text-white" : ""}`}
      >
        Services
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="services-menu"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-80 normal-case tracking-normal"
          >
            <ul className="rounded-2xl bg-[#15171B] shadow-[0_12px_48px_rgba(0,0,0,0.4)] border border-white/10 p-2">
              {linkedServices.map((s) => (
                <li key={s.key}>
                  <Link to={s.path} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 hover:bg-white/5 group/item">
                    <span className="block text-[14px] font-medium text-white group-hover/item:text-[#FF5A4D]">{s.name}</span>
                    <span className="block text-xs text-white/50 mt-0.5">{s.short}</span>
                  </Link>
                </li>
              ))}
              <li className="mt-1 border-t border-white/10 pt-1">
                <Link to="/services" onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-[13px] font-medium text-white/70 hover:bg-white/5 hover:text-white">
                  All services & website development →
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lenis = useLenis();
  const { pathname } = useLocation();

  useEffect(() => {
    if (lenis) {
      const onScroll = (instance) => {
        const next = instance.scroll > 20;
        setScrolled((prev) => (prev === next ? prev : next));
      };
      lenis.on("scroll", onScroll);
      onScroll(lenis);
      return () => lenis.off("scroll", onScroll);
    }
    const onWindowScroll = () => {
      const next = window.scrollY > 20;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener("scroll", onWindowScroll, { passive: true });
    onWindowScroll();
    return () => window.removeEventListener("scroll", onWindowScroll);
  }, [lenis]);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const closeMobile = () => { setOpen(false); setServicesOpen(false); };

  // Hide the bar while scrolling down, bring it back on any scroll up (more room for content on phones).
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 240);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll behind the full-screen menu; close it with Escape.
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
        data-menu-open={open || undefined}
        style={{ paddingTop: scrolled ? '12px' : '24px', transform: hidden && !open ? 'translateY(-130%)' : 'none' }}
      >
        <div className="flex justify-center px-4">
          <div
            className="flex items-center justify-between w-full max-w-7xl pl-5 pr-2 py-2 rounded-full transition-all duration-300"
            style={{
              background: scrolled ? 'rgba(8,9,11,0.82)' : 'rgba(8,9,11,0.35)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: scrolled ? '0 8px 40px rgba(0,0,0,0.3)' : 'none',
            }}
          >
            {/* Logo */}
            <Link to="/" className="flex flex-shrink-0 items-center gap-2 text-[17px] font-medium tracking-tight text-white" aria-label="The BrandsWay home">
              <svg viewBox="0 0 40 40" className="h-5 w-5 text-[#FF5A4D]" aria-hidden>
                <path d="M20 0 C21.5 13 27 18.5 40 20 C27 21.5 21.5 27 20 40 C18.5 27 13 21.5 0 20 C13 18.5 18.5 13 20 0Z" fill="currentColor" />
              </svg>
              <span>The BrandsWay</span>
            </Link>

            {/* Desktop nav (lg and up, so items never wrap on tablets: NAV-04) */}
            <div className="hidden lg:flex items-center gap-1 text-[11.5px] font-medium uppercase tracking-[0.14em] text-white/70">
              {navItems.map((item) =>
                item.services ? (
                  <ServicesMenu key={item.label} active={isActive(item, pathname)} />
                ) : (
                  <Link
                    key={item.label}
                    to={item.to}
                    className={`${navLinkClass} ${isActive(item, pathname) ? "bg-white/10 text-white" : ""}`}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </div>

            {/* Desktop CTA */}
            <AuditButton className="hidden lg:flex items-center gap-2 bg-[#C61407] text-white px-5 py-2.5 rounded-full text-[13px] font-medium hover:bg-[#a51005] transition-colors" />

            {/* Mobile hamburger (44 px tap target) */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden flex flex-col justify-center items-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 transition-colors gap-[5px] flex-shrink-0"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-controls="mobile-menu"
              aria-expanded={open}
            >
              <motion.span animate={open ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25 }} className="block w-4 h-[1.5px] bg-white rounded-full origin-center" />
              <motion.span animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }} transition={{ duration: 0.2 }} className="block w-4 h-[1.5px] bg-white rounded-full" />
              <motion.span animate={open ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25 }} className="block w-4 h-[1.5px] bg-white rounded-full origin-center" />
            </button>
          </div>
        </div>

      </nav>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink px-6 pb-8 pt-28 text-white lg:hidden"
          >
            <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full blur-3xl" style={{ background: "radial-gradient(closest-side, rgba(198,20,7,.8), transparent)" }} />
            <ul className="relative flex flex-col">
              {[{ label: "Home", to: "/" }, ...navItems].map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + i * 0.05, duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                  className="border-b border-white/10"
                >
                  {item.services ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setServicesOpen((o) => !o)}
                        aria-expanded={servicesOpen}
                        className={`flex w-full items-center justify-between py-4 text-left text-[34px] font-light tracking-[-0.03em] ${isActive(item, pathname) ? "text-[#FF5A4D]" : ""}`}
                      >
                        Services
                        <ChevronDown className={`h-6 w-6 text-white/50 transition-transform ${servicesOpen ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                      {servicesOpen && (
                        <ul className="grid grid-cols-1 gap-1 pb-4">
                          {[...linkedServices, { key: "all", name: "All services & websites", path: "/services" }].map((sv) => (
                            <li key={sv.key}>
                              <Link to={sv.path} onClick={closeMobile} className={`flex min-h-[44px] items-center text-[16px] ${pathname === sv.path ? "text-[#FF5A4D]" : "text-white/65"}`}>
                                {sv.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.to}
                      onClick={closeMobile}
                      className={`flex items-center justify-between py-4 text-[34px] font-light tracking-[-0.03em] ${isActive(item, pathname) ? "text-[#FF5A4D]" : ""}`}
                    >
                      {item.label}
                      <span className="text-xs text-white/35">0{i + 1}</span>
                    </Link>
                  )}
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.45 }}
              className="relative mt-auto pt-10"
            >
              <AuditButton onClick={closeMobile} className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#C61407] text-[15px] font-medium text-white" />
              <p className="mt-6 text-center text-sm text-white/45">{BUSINESS.email}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
