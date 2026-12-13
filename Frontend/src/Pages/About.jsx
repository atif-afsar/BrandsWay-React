import React, { useMemo } from "react";
import AboutHero from "../Components/About/AboutHero";
import StorySection from "../Components/About/StorySection";
import CorePrinciples from "../Components/About/CorePrinciples";
import Industries from "../Components/About/Industries";
import TeamGrid from "../Components/About/TeamGrid";
import QuoteSection from "../Components/About/QuoteSection";
import HomeServices from "../Components/Home/HomeServices";
import HomeCta from "../Components/Home/HomeCta";
import LogoWall from "../ui/LogoWall";
import { SEOHead } from "../seo/SEOHead";
import { PAGE_META } from "../seo/routesMeta.js";
import { organizationSchema, websiteSchema, localBusinessSchema, breadcrumbSchema } from "../seo/schemaBuilders.js";

const About = () => {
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
    <main className="bg-paper">
      <SEOHead {...PAGE_META.about} jsonLd={[graphLd]} />
      <AboutHero />
      <StorySection />
      <div className="h-24 bg-paper lg:h-32" aria-hidden />
      <LogoWall className="bg-paper !pt-0" />
      <CorePrinciples />
      <Industries />
      <QuoteSection />
      <TeamGrid />
      <HomeServices />
      <HomeCta />
    </main>
  );
};

export default About;
