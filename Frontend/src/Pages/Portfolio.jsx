import React, { useMemo } from "react";
import { SEOHead } from "../seo/SEOHead";
import { PAGE_META } from "../seo/routesMeta.js";
import { organizationSchema, websiteSchema, localBusinessSchema, breadcrumbSchema } from "../seo/schemaBuilders";
import WorkGallery from "../Components/portfolio/WorkGallery";
import LogoWall from "../ui/LogoWall";
import { PageHero } from "../ui/kit";
import HomeCta from "../Components/Home/HomeCta";

export default function Portfolio() {
  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema(),
        websiteSchema(),
        localBusinessSchema(),
        breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Our work", url: "/portfolio" },
        ]),
      ],
    }),
    [],
  );

  return (
    <main className="bg-paper">
      <SEOHead {...PAGE_META.portfolio} jsonLd={[jsonLd]} />
      <PageHero tag="Our work" title="Real work," fade="for real brands." intro="Websites, reels and creatives across education, food, fashion and healthcare. Filter by type or industry." />
      <WorkGallery />
      <LogoWall className="border-t border-line bg-white" />
      <HomeCta />
    </main>
  );
}
