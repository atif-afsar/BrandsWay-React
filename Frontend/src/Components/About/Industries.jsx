import React from "react";
import { GraduationCap, UtensilsCrossed, Shirt, Stethoscope, Store } from "lucide-react";
import { APPROVED_CLIENTS } from "../../data/clientsData";

// Industries served (audit B5 About), with the real clients from clients.json under each.
const INDUSTRIES = [
  { key: "Education", icon: GraduationCap, title: "Schools & coaching", desc: "Admissions campaigns, results posts and parent-friendly pages." },
  { key: "Food", icon: UtensilsCrossed, title: "Restaurants & food brands", desc: "Menu reels, offers and festive creatives that fill tables." },
  { key: "Fashion", icon: Shirt, title: "Fashion & retail", desc: "Product shoots, styling reels and online stores." },
  { key: "Healthcare", icon: Stethoscope, title: "Clinics & diagnostics", desc: "Trust-building content and Google Business Profile care." },
  { key: null, icon: Store, title: "Local shops & services", desc: "Get found on Google Maps and stay visible on Instagram." },
];

export default function Industries() {
  return (
    <section className="bg-white py-20 lg:py-28" aria-labelledby="industries-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C61407]">Who we help</p>
        <h2 id="industries-heading" className="mb-12 font-['Syne',_sans-serif] text-4xl font-bold tracking-tight text-[#0F1115] md:text-5xl">
          Industries we work with
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map(({ key, icon: Icon, title, desc }) => {
            const clients = key ? APPROVED_CLIENTS.filter((c) => c.filter === key) : [];
            return (
              <li key={title} className="rounded-3xl border border-[#E9E0E0] bg-[#FDF8F8] p-7">
                <Icon className="mb-4 h-7 w-7 text-[#C61407]" aria-hidden />
                <h3 className="mb-2 text-lg font-bold text-[#0F1115]">{title}</h3>
                <p className="text-sm leading-relaxed text-[#5B6270]">{desc}</p>
                {clients.length > 0 && <p className="mt-4 text-xs font-semibold text-[#0F1115]">{clients.map((c) => c.name).join(" · ")}</p>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
