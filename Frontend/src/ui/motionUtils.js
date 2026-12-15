import { useEffect, useRef, useState } from "react";
import { IS_PRERENDER } from "../utils/prerender.js";

/** Motion helpers shared by src/ui/motion.jsx and the page sections. */
export const reducedMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Props for a revealed element with a stagger delay: <li {...reveal(i)}>. */
export const reveal = (i = 0, kind, step = 90) => ({
  "data-reveal": kind || "",
  style: { "--d": `${i * step}ms` },
});

/** Cursor-following glow for a dark section (fine pointers only). Returns a ref for the section. */
export function useSpotlight() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || IS_PRERENDER || reducedMotion() || !window.matchMedia("(pointer: fine)").matches) return undefined;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    el.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);
  return ref;
}

/** Shows the children only after the page has scrolled past `offset` px (client only). */
export function useScrolledPast(offset = 500) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);
  return past;
}
