import React from "react";
import { ChevronDown } from "lucide-react";

/**
 * Visible FAQs (audit SEO-10): every answer is in the HTML, so it matches the FAQPage schema.
 * Native <details> keeps it accessible without JS.
 */
export default function FaqList({ faqs, tone = "light" }) {
  const dark = tone === "dark";
  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <details
          key={faq.question}
          open={i === 0}
          className={`group rounded-2xl border overflow-hidden ${dark ? "border-white/10 bg-white/5" : "border-gray-200 bg-white"}`}
        >
          <summary
            className={`flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold [&::-webkit-details-marker]:hidden ${
              dark ? "text-white" : "text-[#080C12]"
            }`}
          >
            <span>{faq.question}</span>
            <ChevronDown className="h-5 w-5 shrink-0 text-[#C61407] transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className={`px-5 pb-5 text-sm leading-relaxed ${dark ? "text-gray-300" : "text-gray-600"}`}>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
