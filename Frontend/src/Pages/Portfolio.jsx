import React, { useState, useMemo } from "react";
import { SEOHead } from "../seo/SEOHead";
import { PAGE_META } from "../seo/routesMeta.js";
import {
  organizationSchema,
  websiteSchema,
  localBusinessSchema,
  breadcrumbSchema,
} from "../seo/schemaBuilders";
import PortfolioHero from "../Components/portfolio/PortfolioHero";
import PortfolioFilters from "../Components/portfolio/PortfolioFilters";
import PortfolioGrid from "../Components/portfolio/PortfolioGrid";
import PortfolioCTA from "../Components/portfolio/PortfolioCTA";
import ClientStrip from "../Components/clients/ClientStrip";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema(),
        websiteSchema(),
        localBusinessSchema(),
        breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Portfolio", url: "/portfolio" },
        ]),
      ],
    }),
    []
  );

  return (
    <div className="bg-[#fdf8f8] min-h-screen font-['Geist',_sans-serif]">
      <SEOHead
        {...PAGE_META.portfolio}
        jsonLd={[jsonLd]}
      />

      <PortfolioHero />

      <PortfolioFilters
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <PortfolioGrid activeCategory={activeCategory} />

      <ClientStrip />
      <PortfolioCTA />
    </div>
  );
}
