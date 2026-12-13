import React, { useMemo } from "react";
import { SEOHead } from "../seo/SEOHead";
import { PAGE_META } from "../seo/routesMeta.js";
import { SITE_ORIGIN } from "../seo/business.js";
import { organizationSchema, websiteSchema, localBusinessSchema, faqPageSchema, homeWebPageSchema } from "../seo/schemaBuilders.js";
import { homePageFaqData } from "../data/homeFaq";
import Hero from "../Components/Home/Hero";
import ClientStrip from "../Components/clients/ClientStrip";
import HomeServices from "../Components/Home/HomeServices";
import HomeWork from "../Components/Home/HomeWork";
import HomeReels from "../Components/Home/HomeReels";
import HomeJourney from "../Components/Home/HomeJourney";
import HomeTestimonials from "../Components/Home/HomeTestimonials";
import HomePricing from "../Components/Home/HomePricing";
import HomeCta from "../Components/Home/HomeCta";
import FaqList from "../Components/common/FaqList";

/** Homepage, in the order from audit B5. Sections with no approved data hide themselves. */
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
    <main>
      <SEOHead {...PAGE_META.home} jsonLd={[homeJsonLd]} />
      <Hero />
      <div className="border-y border-[#E9E0E0] bg-white">
        <ClientStrip title="Aligarh brands we work with" />
      </div>
      <HomeServices />
      <HomeWork />
      <HomeReels />
      <HomeJourney />
      <HomeTestimonials />
      <HomePricing />
      <section className="bg-white pt-20 lg:pt-28" aria-labelledby="home-faq-heading">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C61407]">FAQ</p>
          <h2 id="home-faq-heading" className="mb-10 font-['Syne',_sans-serif] text-4xl font-bold tracking-tight text-[#0F1115] md:text-5xl">
            Questions we hear a lot
          </h2>
          <FaqList faqs={homePageFaqData} />
        </div>
      </section>
      <HomeCta />
    </main>
  );
};

export default Home;
