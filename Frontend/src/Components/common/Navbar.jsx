import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { ChevronDown } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { waHref } from '../../seo/business.js';
import { CORE_SERVICES } from '../../data/services.js';

/** Menu (audit NAV-01): Home · Services ▾ · Work · About · Blog · Contact. Pricing joins in Phase 4. */
const navItems = [
  { label: "Home", to: "/" },
  { label: "Services", services: true },
  { label: "Work", to: "/portfolio" },
  { label: "Pricing", to: "/pricing" },
  { label: "About", to: "/about-us" },
  { label: "Blog", to: "/insights", match: (p) => p === "/insights" || p.startsWith("/blog/") },
  { label: "Contact", to: "/contact-us" },
];

const linkedServices = CORE_SERVICES.filter((s) => s.path);
const isActive = (item, pathname) =>
  item.services ? linkedServices.some((s) => s.path === pathname) : item.match ? item.match(pathname) : pathname === item.to;

const navLinkClass = "relative group whitespace-nowrap transition-colors duration-200 hover:text-[#C61407]";

const Underline = ({ active }) => (
  <span className={`absolute -bottom-0.5 left-0 h-[1.5px] bg-[#C61407] rounded-full transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"}`} />
);

const AuditButton = ({ className, onClick }) => (
  <a href={waHref()} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>
    <FaWhatsapp className="w-4 h-4" aria-hidden />
    Get Free Audit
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
        className={`${navLinkClass} flex items-center gap-1 ${active ? "text-[#C61407] font-semibold" : ""}`}
      >
        Services
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
        <Underline active={active} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="services-menu"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-80"
          >
            <ul className="rounded-2xl bg-white shadow-[0_12px_48px_rgba(0,0,0,0.14)] border border-gray-100 p-2">
              {linkedServices.map((s) => (
                <li key={s.key}>
                  <Link to={s.path} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 hover:bg-[#FDF8F8] group/item">
                    <span className="block text-[14px] font-semibold text-gray-900 group-hover/item:text-[#C61407]">{s.name}</span>
                    <span className="block text-xs text-gray-500 mt-0.5">{s.short}</span>
                  </Link>
                </li>
              ))}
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
        className="fixed top-0 left-0 right-0 z-50 font-['Poppins',_sans-serif] transition-all duration-300"
        style={{ paddingTop: scrolled ? '12px' : '24px' }}
      >
        <div className="flex justify-center px-4">
          <div
            className="flex items-center justify-between w-full max-w-6xl px-6 py-2.5 rounded-full transition-all duration-300"
            style={{
              background: scrolled ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.80)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.4)',
              boxShadow: scrolled ? '0 8px 40px rgba(0,0,0,0.14)' : '0 4px 24px rgba(0,0,0,0.08)',
            }}
          >
            {/* Logo */}
            <Link to="/" className="flex flex-col flex-shrink-0 text-xl font-black tracking-tight">
              <div>
                <span className="text-black">The Brands</span>
                <span className="text-[#C61407]">Way</span>
              </div>
              <p className="text-[10px] font-medium text-gray-600 leading-tight">Growth Marketing Agency</p>
            </Link>

            {/* Desktop nav (lg and up, so items never wrap on tablets: NAV-04) */}
            <div className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-gray-500">
              {navItems.map((item) =>
                item.services ? (
                  <ServicesMenu key={item.label} active={isActive(item, pathname)} />
                ) : (
                  <Link
                    key={item.label}
                    to={item.to}
                    className={`${navLinkClass} ${isActive(item, pathname) ? "text-[#C61407] font-semibold" : ""}`}
                  >
                    {item.label}
                    <Underline active={isActive(item, pathname)} />
                  </Link>
                ),
              )}
            </div>

            {/* Desktop CTA */}
            <AuditButton className="hidden lg:flex items-center gap-2 bg-[#C61407] text-white px-5 py-2 rounded-full text-[13px] font-semibold hover:bg-red-700 transition-colors shadow-sm shadow-red-200" />

            {/* Mobile hamburger (44 px tap target) */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden flex flex-col justify-center items-center w-11 h-11 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors gap-[5px] flex-shrink-0"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <motion.span animate={open ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25 }} className="block w-4 h-[1.5px] bg-gray-800 rounded-full origin-center" />
              <motion.span animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }} transition={{ duration: 0.2 }} className="block w-4 h-[1.5px] bg-gray-800 rounded-full" />
              <motion.span animate={open ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25 }} className="block w-4 h-[1.5px] bg-gray-800 rounded-full origin-center" />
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
                background: 'rgba(255,255,255,0.97)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                border: '1px solid rgba(255,255,255,0.5)',
                boxShadow: '0 12px 48px rgba(0,0,0,0.13)',
              }}
            >
              <div className="flex flex-col px-6 py-5">
                {navItems.map((item) =>
                  item.services ? (
                    <div key={item.label} className="border-b border-gray-100">
                      <button
                        type="button"
                        onClick={() => setServicesOpen((o) => !o)}
                        aria-expanded={servicesOpen}
                        className={`w-full flex items-center justify-between py-3 min-h-[44px] text-[15px] font-medium ${isActive(item, pathname) ? "text-[#C61407]" : "text-gray-700"}`}
                      >
                        Services
                        <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                      {servicesOpen && (
                        <ul className="pb-3 pl-3 flex flex-col">
                          {linkedServices.map((s) => (
                            <li key={s.key}>
                              <Link to={s.path} onClick={closeMobile} className={`block py-2.5 text-[14px] ${pathname === s.path ? "text-[#C61407] font-semibold" : "text-gray-600"}`}>
                                {s.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={closeMobile}
                      className={`flex items-center py-3 min-h-[44px] text-[15px] font-medium border-b border-gray-100 last:border-0 transition-colors ${isActive(item, pathname) ? "text-[#C61407]" : "text-gray-700 hover:text-[#C61407]"}`}
                    >
                      {item.label}
                    </Link>
                  ),
                )}
                <AuditButton
                  onClick={closeMobile}
                  className="mt-4 flex items-center justify-center gap-2 bg-[#C61407] text-white px-5 py-3 rounded-2xl text-[14px] font-semibold hover:bg-red-700 transition-colors shadow-md shadow-red-200/60 w-full"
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
