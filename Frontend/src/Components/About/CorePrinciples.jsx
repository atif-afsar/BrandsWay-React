import React from "react";
import { MessageSquareText, BarChart3, CheckCircle2, MapPin } from "lucide-react";

// Values in plain words (audit B5 About, UI-07).
const VALUES = [
  { icon: MessageSquareText, title: "We tell you the truth", desc: "If something isn't working, we say so and change it. No fancy words to hide weak results." },
  { icon: BarChart3, title: "You see the numbers", desc: "A simple monthly report: reach, enquiries, cost per lead and what we're doing next." },
  { icon: CheckCircle2, title: "You approve everything", desc: "Nothing goes live on your pages or ads without your OK." },
  { icon: MapPin, title: "We're just down the road", desc: "Our office is in Aligarh. You can meet the team doing your work." },
];

export default function CorePrinciples() {
  return (
    <section className="bg-[#FDF8F8] py-20 lg:py-28" aria-labelledby="values-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C61407]">How we work</p>
        <h2 id="values-heading" className="mb-12 font-['Syne',_sans-serif] text-4xl font-bold tracking-tight text-[#0F1115] md:text-5xl">
          What you can expect from us
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, desc }) => (
            <li key={title} className="rounded-3xl border border-[#E9E0E0] bg-white p-7">
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C61407]/10 text-[#C61407]">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mb-2 text-lg font-bold text-[#0F1115]">{title}</h3>
              <p className="text-sm leading-relaxed text-[#5B6270]">{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
