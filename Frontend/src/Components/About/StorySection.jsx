import React from "react";
import { Eyebrow, Heading, SplitText } from "../../ui/kit";
import { FOUNDED_YEAR } from "../../data/team";

// Real client work instead of a stock photo (TRUST-07). No client names on screen.
const WORK = [
  { src: "/about/work-ims-big-dreams.webp", alt: "Admissions creative for a school" },
  { src: "/about/work-barkaas-shorba.webp", alt: "Menu creative for a restaurant" },
  { src: "/about/work-gravity-neet.webp", alt: "Course creative for a coaching institute" },
];

/** Story panel that overlaps the About hero. */
export default function StorySection() {
  return (
    <section id="story" className="relative z-10 -mt-24 px-3 sm:px-5" aria-labelledby="story-heading">
      <div className="mx-auto grid max-w-[1360px] items-center gap-14 rounded-[28px] bg-white px-6 py-16 sm:px-12 lg:grid-cols-[1.1fr_1fr] lg:px-16 lg:py-24">
        <div>
          <Eyebrow>Our story</Eyebrow>
          <Heading id="story-heading" className="mt-5 text-ink lg:!text-[60px]">
            Marketing that brings <span className="text-ink/35">enquiries.</span>
          </Heading>
          <SplitText
            className="mt-10 !text-[20px] sm:!text-[24px]"
            strong={`The BrandsWay is a growth marketing studio${FOUNDED_YEAR ? `, started in ${FOUNDED_YEAR}` : ""}.`}
            rest="We plan, shoot and run everything ourselves: content, ads, search, brand, websites and automation. You talk to the people doing the work."
          />
        </div>
        <div className="grid grid-cols-3 gap-3" aria-label="Some of our client work">
          {WORK.map((w, i) => (
            <img
              key={w.src}
              src={w.src}
              alt={w.alt}
              loading="lazy"
              decoding="async"
              width="480"
              height="600"
              className={`aspect-[4/5] w-full rounded-[18px] object-cover ${i === 1 ? "translate-y-8" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
