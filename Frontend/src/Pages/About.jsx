import React, { useRef, useMemo } from "react";
import AboutHero from "../Components/About/AboutHero";
import StorySection from "../Components/About/StorySection";
import CorePrinciples from "../Components/About/CorePrinciples";
import QuoteSection from "../Components/About/QuoteSection";
import AboutExpertiseSection from "../Components/About/AboutExpertiseSection";
import AboutCTA from "../Components/About/AboutCta";
import useSmoothScrollTo from "../hooks/useSmoothScrollTo";
import { SEOHead } from "../seo/SEOHead";
import { PAGE_META } from "../seo/routesMeta.js";
import { organizationSchema, websiteSchema, localBusinessSchema, breadcrumbSchema } from "../seo/schemaBuilders.js";

const About = () => {
  const storySectionRef = useRef(null);
  const scrollToStory = useSmoothScrollTo();

  const graphLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema(),
        websiteSchema(),
        localBusinessSchema(),
        breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "About", url: "/about-us" },
        ]),
      ],
    }),
    [],
  );

  return (
    <div>
      <SEOHead
        {...PAGE_META.about}
        jsonLd={[graphLd]}
      />
      <AboutHero onLearnStoryClick={() => scrollToStory(storySectionRef)} />
      <div ref={storySectionRef}>
        <StorySection />
      </div>
      <CorePrinciples />
      <QuoteSection />
      <AboutExpertiseSection />
      <AboutCTA />
    </div>
  );
};

export default About;
