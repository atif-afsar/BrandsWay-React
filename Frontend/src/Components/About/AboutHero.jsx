import React from "react";
import { PageHero, PillButton } from "../../ui/kit";
import { waHref } from "../../seo/business.js";

/** About hero (redesign). */
export default function AboutHero() {
  return (
    <PageHero tag="About us" title="The team behind" fade="brands that grow." intro="120+ brands trust us to build their presence, earn attention and turn it into growth." overlap>
      <div className="mt-10 flex flex-wrap gap-3">
        <PillButton href={waHref()} variant="red">Get a free audit</PillButton>
        <PillButton to="/portfolio" variant="ghost">See our work</PillButton>
      </div>
    </PageHero>
  );
}
