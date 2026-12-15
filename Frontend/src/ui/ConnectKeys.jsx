import React, { useState } from "react";
import { BUSINESS } from "../seo/business.js";

/**
 * "Hey! Feel free to connect" with two key caps, as in the reference.
 * Pressing them copies the email address (and says so for screen readers).
 */
export default function ConnectKeys({ dark = false, className = "" }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${BUSINESS.email}`;
    }
  };
  const cap = `flex h-12 min-w-12 items-center justify-center rounded-xl border px-3 text-[15px] font-medium shadow-[inset_0_-3px_0_rgba(0,0,0,0.12)] transition-transform group-active:translate-y-0.5 ${
    dark ? "border-white/15 bg-white/5 text-white" : "border-ink/10 bg-white text-ink"
  }`;
  return (
    <div className={`flex items-center gap-5 ${className}`}>
      <button type="button" onClick={copy} className="group flex items-center gap-2" aria-label={`⌘ C: copy our email address, ${BUSINESS.email}`}>
        <span className={cap} aria-hidden>⌘</span>
        <span className={cap} aria-hidden>C</span>
      </button>
      <p className={`text-sm leading-snug ${dark ? "text-white/60" : "text-muted"}`} aria-live="polite">
        {copied ? (
          <span className={dark ? "text-white" : "text-ink"}>Email copied. Talk soon!</span>
        ) : (
          <>
            Hey! Feel free to connect.
            <br />
            <span className={dark ? "text-white" : "text-ink"}>{BUSINESS.email}</span>
          </>
        )}
      </p>
    </div>
  );
}
