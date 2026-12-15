import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { IS_PRERENDER } from "../utils/prerender.js";
import { reducedMotion } from "./motionUtils";

/**
 * Motion layer (experience pass). Everything here is progressive:
 * - the prerendered HTML is complete and visible without it;
 * - nothing runs while prerendering (IS_PRERENDER) or with prefers-reduced-motion;
 * - it only adds data attributes / CSS variables that React doesn't manage, so re-renders never undo it.
 */


/** One IntersectionObserver for every [data-reveal] element, including ones added after navigation. */
export function RevealObserver() {
  useEffect(() => {
    if (IS_PRERENDER) return undefined;
    window.__bwMotion = true;
    const root = document.getElementById("root");
    const markAll = () => root.querySelectorAll("[data-reveal]").forEach((el) => el.setAttribute("data-in", ""));
    if (reducedMotion() || !("IntersectionObserver" in window)) {
      markAll();
      const mo = new MutationObserver(markAll);
      mo.observe(root, { childList: true, subtree: true });
      return () => mo.disconnect();
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.02 },
    );
    const scan = () => root.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(root, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}

/**
 * Wraps each page so in-app navigation fades the new page in. The first page load is not
 * animated (it is prerendered and should paint at once).
 */
export function PageShell({ children }) {
  const { pathname } = useLocation();
  const [initial] = useState(pathname);
  const [moved, setMoved] = useState(false);
  // Once the visitor has navigated away from the first page, every page change animates.
  if (!moved && pathname !== initial) setMoved(true);
  return (
    <div key={pathname} className={moved ? "page-enter" : undefined}>
      {children}
    </div>
  );
}

/**
 * Paragraph whose words go from light to full colour as it scrolls through the viewport,
 * like the reference design. Without JS (and in the prerendered HTML) every word is fully visible.
 */
export function ScrollFillText({ text, className = "", as: Tag = "p" }) {
  const ref = useRef(null);
  const words = text.split(" ");
  useEffect(() => {
    const el = ref.current;
    if (!el || IS_PRERENDER || reducedMotion()) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top reaches 85% of the viewport, 1 when its bottom reaches 45%.
      const start = vh * 0.85;
      const end = vh * 0.45;
      const p = (start - r.top) / (start - end + r.height);
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <Tag ref={ref} data-fill="" className={className} style={{ "--n": words.length }}>
      {words.map((w, i) => (
        <span key={i} className="fw" style={{ "--i": i }}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

/**
 * Counts up to a number like "120+" when it scrolls into view. The real value is in the HTML;
 * the animation only rewrites it on the client, after hydration.
 */
export function CountUp({ value, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const m = /^(\D*)(\d+)(.*)$/.exec(value);
    if (!el || !m || IS_PRERENDER || reducedMotion() || !("IntersectionObserver" in window)) return undefined;
    const [, pre, num, post] = m;
    const target = Number(num);
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return undefined; // already visible: leave it
    el.textContent = `${pre}0${post}`;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1600;
        const tick = (t) => {
          const k = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - k, 4);
          el.textContent = `${pre}${Math.round(target * eased)}${post}`;
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value]);
  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}

