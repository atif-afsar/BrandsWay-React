import React, { useRef, useMemo } from "react";
import { SEOHead } from "../seo/SEOHead";
import { PAGE_META } from "../seo/routesMeta.js";
import { SITE_ORIGIN } from "../seo/business.js";
import {
  organizationSchema,
  websiteSchema,
  localBusinessSchema,
  faqPageSchema,
  homeWebPageSchema,
  breadcrumbSchema,
} from "../seo/schemaBuilders.js";
import { homePageFaqData } from "../data/homeFaq";
import Hero from "../Components/Home/Hero";
import ServicesSection from "../Components/Home/Services";
import SelectedWorkSection from "../Components/Home/SelectedWorkSection";
import ReelMarqueeSection from "../Components/Home/ReelMarqueeSection";
import ResultsSection from "../Components/Home/Results";
import WhyChooseUs from "../Components/Home/WhyChooseUs";
import FAQSection from "../Components/Home/FAQs";
import CTASection from "../Components/Home/CTA";
import ProcessSection from "../Components/Home/Process";
import ScrollFillSection from "./ScrollFillSection";
import { HomeLocalGrowth } from "../Components/Home/HomeLocalGrowth";
import { HomeLocalTrustGBP } from "../Components/Home/HomeLocalTrustGBP";
import useSmoothScrollTo from "../hooks/useSmoothScrollTo";

const Home = () => {
  const selectedWorkRef = useRef(null);
  const scrollToSelectedWork = useSmoothScrollTo();

  const homeUrl = SITE_ORIGIN + "/";

  /** @graph bundles entities for crawlers and keeps @id references consistent sitewide. */
  const homeJsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema(),
        websiteSchema(),
        localBusinessSchema(),
        homeWebPageSchema({
          name: PAGE_META.home.title,
          description: PAGE_META.home.description,
          url: homeUrl,
        }),
        breadcrumbSchema([
          { name: "Home", url: "/" },
        ]),
        faqPageSchema(homePageFaqData),
      ],
    }),
    [homeUrl]
  );

  return (
    <div>
      <SEOHead
        title={PAGE_META.home.title}
        description={PAGE_META.home.description}
        canonicalPath="/"
        jsonLd={[homeJsonLd]}
      />
      <Hero onSeeImpactClick={() => scrollToSelectedWork(selectedWorkRef)} />
      <ServicesSection />
      <ScrollFillSection />
      <ReelMarqueeSection />

      <ProcessSection />
      <HomeLocalGrowth />
      <div id="selected-work" ref={selectedWorkRef}>
        <SelectedWorkSection id="selected-work-section" />
      </div>
      {/* Infinite Reel Marquee Showcase */}
      <ResultsSection />
      <WhyChooseUs />
      <HomeLocalTrustGBP />
      <FAQSection />
      <CTASection />
    </div>
  );
};

export default Home;
