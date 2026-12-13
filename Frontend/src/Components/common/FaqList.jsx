import React from "react";
import { Plus } from "lucide-react";

/**
 * Visible FAQs (audit SEO-10): every answer is in the HTML, so it matches the FAQPage schema.
 * Native <details> keeps it accessible without JS. Redesign: thin rules, light type, plus icon.
 */
export default function FaqList({ faqs, tone = "light" }) {
  const dark = tone === "dark";
  return (
    <div className={`border-t ${dark ? "border-white/10" : "border-line"}`}>
      {faqs.map((faq, i) => (
        <details key={faq.question} open={i === 0} className={`group border-b ${dark ? "border-white/10" : "border-line"}`}>
          <summary
            className={`flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-[18px] font-normal tracking-[-0.01em] [&::-webkit-details-marker]:hidden ${
              dark ? "text-white" : "text-ink"
            }`}
          >
            <span>{faq.question}</span>
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all group-open:rotate-45 group-open:border-brand group-open:bg-brand group-open:text-white ${
                dark ? "border-white/20 text-white" : "border-ink/15 text-ink"
              }`}
            >
              <Plus className="h-4 w-4" aria-hidden />
            </span>
          </summary>
          <p className={`max-w-2xl pb-6 pr-12 leading-relaxed ${dark ? "text-white/60" : "text-muted"}`}>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
