import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { ChevronDown } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { waHref } from '../../seo/business.js';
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

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{ paddingTop: scrolled ? '12px' : '24px' }}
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
              aria-expanded={open}
            >
              <motion.span animate={open ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25 }} className="block w-4 h-[1.5px] bg-white rounded-full origin-center" />
              <motion.span animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }} transition={{ duration: 0.2 }} className="block w-4 h-[1.5px] bg-white rounded-full" />
              <motion.span animate={open ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25 }} className="block w-4 h-[1.5px] bg-white rounded-full origin-center" />
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="lg:hidden mx-4 mt-2 rounded-3xl overflow-hidden max-h-[calc(100vh-110px)] overflow-y-auto"
              style={{
                background: 'rgba(15,16,19,0.97)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 12px 48px rgba(0,0,0,0.13)',
              }}
            >
              <div className="flex flex-col px-6 py-5">
                {navItems.map((item) =>
                  item.services ? (
                    <div key={item.label} className="border-b border-white/10">
                      <button
                        type="button"
                        onClick={() => setServicesOpen((o) => !o)}
                        aria-expanded={servicesOpen}
                        className={`w-full flex items-center justify-between py-3 min-h-[44px] text-[15px] font-medium ${isActive(item, pathname) ? "text-[#FF5A4D]" : "text-white/85"}`}
                      >
                        Services
                        <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                      {servicesOpen && (
                        <ul className="pb-3 pl-3 flex flex-col">
                          {linkedServices.map((s) => (
                            <li key={s.key}>
                              <Link to={s.path} onClick={closeMobile} className={`block py-2.5 text-[14px] ${pathname === s.path ? "text-[#FF5A4D] font-semibold" : "text-white/60"}`}>
                                {s.name}
                              </Link>
                            </li>
                          ))}
                          <li>
                            <Link to="/services" onClick={closeMobile} className="block py-2.5 text-[14px] text-white/60">All services & websites →</Link>
                          </li>
                        </ul>
                      )}
                    </div>
                  ) : (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={closeMobile}
                      className={`flex items-center py-3 min-h-[44px] text-[15px] font-medium border-b border-white/10 last:border-0 transition-colors ${isActive(item, pathname) ? "text-[#FF5A4D]" : "text-white/85 hover:text-white"}`}
                    >
                      {item.label}
                    </Link>
                  ),
                )}
                <AuditButton
                  onClick={closeMobile}
                  className="mt-4 flex items-center justify-center gap-2 bg-[#C61407] text-white px-5 py-3 rounded-2xl text-[14px] font-semibold hover:bg-[#a51005] transition-colors w-full"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMobile}
            className="fixed inset-0 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
