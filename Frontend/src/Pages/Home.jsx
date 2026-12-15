import React, { useMemo } from "react";
import { SEOHead } from "../seo/SEOHead";
import { PAGE_META } from "../seo/routesMeta.js";
import { SITE_ORIGIN } from "../seo/business.js";
import { organizationSchema, websiteSchema, localBusinessSchema, faqPageSchema, homeWebPageSchema } from "../seo/schemaBuilders.js";
import { homePageFaqData } from "../data/homeFaq";
import Hero from "../Components/Home/Hero";
import HomeIntro from "../Components/Home/HomeIntro";
import LogoWall from "../ui/LogoWall";
import HomeServices from "../Components/Home/HomeServices";
import KeywordBand from "../Components/Home/KeywordBand";
import HomeApproach from "../Components/Home/HomeApproach";
import HomeWork from "../Components/Home/HomeWork";
import HomeTestimonials from "../Components/Home/HomeTestimonials";
import HomePricing from "../Components/Home/HomePricing";
import HomeCta from "../Components/Home/HomeCta";
import FaqList from "../Components/common/FaqList";
import { Eyebrow, Heading, Container } from "../ui/kit";

/** Homepage in the reference order (REDESIGN_PLAN §3). Sections with no approved data hide themselves. */
const Home = () => {
  const homeUrl = SITE_ORIGIN + "/";
  const homeJsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema(),
        websiteSchema(),
        localBusinessSchema(),
        homeWebPageSchema({ name: PAGE_META.home.title, description: PAGE_META.home.description, url: homeUrl }),
        faqPageSchema(homePageFaqData),
      ],
    }),
    [homeUrl],
  );

  return (
    <main className="bg-paper">
      <SEOHead {...PAGE_META.home} jsonLd={[homeJsonLd]} />
      <Hero />
      <HomeIntro />
      <LogoWall className="bg-paper" />
      <KeywordBand />
      <HomeServices />
      <HomeApproach />
      <HomeWork />
      <HomeTestimonials />
      <HomePricing />
      <section className="bg-white py-24 lg:py-36" aria-labelledby="home-faq-heading">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <Heading id="home-faq-heading" className="mt-5 text-ink">
              Good <span className="text-ink/35">questions.</span>
            </Heading>
          </div>
          <FaqList faqs={homePageFaqData} />
        </Container>
      </section>
      <HomeCta />
    </main>
  );
};

export default Home;
