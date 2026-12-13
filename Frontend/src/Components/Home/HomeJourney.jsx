import React from "react";

// Audit B5 #6: honest expectations for the first 90 days.
const MONTHS = [
  {
    label: "Month 1",
    title: "Build",
    points: [
      "Free check-up of your pages, Google profile and competitors",
      "Fix the basics: profile, bio, Google Business Profile, tracking",
      "First content calendar and shoot",
    ],
  },
  {
    label: "Month 2",
    title: "Learn",
    points: [
      "Post consistently and test different reels and offers",
      "Start small ad tests if they're part of your plan",
      "See which posts and ads bring calls and messages",
    ],
  },
  {
    label: "Month 3",
    title: "Grow",
    points: [
      "Do more of what worked, drop what didn't",
      "Put more budget behind the best-performing content",
      "Agree the next 90 days' goals together",
    ],
  },
];

export default function HomeJourney() {
  return (
    <section className="bg-white py-20 lg:py-28" aria-labelledby="home-journey-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C61407]">How we work</p>
        <h2 id="home-journey-heading" className="mb-4 font-['Syne',_sans-serif] text-4xl font-bold tracking-tight text-[#0F1115] md:text-5xl">
          Your first 90 days with us
        </h2>
        <p className="mb-12 max-w-2xl text-[#5B6270]">
          Marketing isn't magic. Here's what actually happens, month by month, so you know what to expect.
        </p>
        <ol className="grid gap-6 md:grid-cols-3">
          {MONTHS.map((m, i) => (
            <li key={m.label} className="relative rounded-3xl border border-[#E9E0E0] bg-[#FDF8F8] p-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#5B6270]">{m.label}</p>
              <h3 className="mt-1 mb-5 flex items-center gap-3 text-2xl font-bold text-[#0F1115]">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C61407] text-sm text-white">{i + 1}</span>
                {m.title}
              </h3>
              <ul className="space-y-3">
                {m.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed text-[#5B6270]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C61407]" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
