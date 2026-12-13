import React from "react";
import { APPROVED_CLIENTS } from "../../data/clientsData";

/**
 * "Brands we work with" strip. Shows the logo when clients.json has one, otherwise the name,
 * so it never needs a placeholder image.
 */
export default function ClientStrip({ title = "Aligarh brands we work with", tone = "light" }) {
  if (!APPROVED_CLIENTS.length) return null;
  const dark = tone === "dark";
  return (
    <section aria-label={title} className="max-w-6xl mx-auto px-6 py-10">
      <p className={`text-center text-[11px] font-bold uppercase tracking-[0.3em] mb-6 ${dark ? "text-gray-400" : "text-gray-500"}`}>{title}</p>
      <ul className="flex flex-wrap justify-center gap-3">
        {APPROVED_CLIENTS.map((c) => {
          const body = c.logo ? (
            <img src={c.logo} alt={c.name} loading="lazy" className="h-8 w-auto" />
          ) : (
            <span className="text-sm font-semibold">{c.name}</span>
          );
          const cls = `inline-flex items-center rounded-full border px-4 py-2 transition-colors ${
            dark ? "border-white/15 text-gray-200 hover:border-white/40" : "border-gray-200 bg-white text-[#080C12] hover:border-[#C61407]"
          }`;
          const href = c.instagram || c.website;
          return (
            <li key={c.slug}>
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
                  {body}
                </a>
              ) : (
                <span className={cls}>{body}</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
