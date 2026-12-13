import React, { useMemo } from "react";
import { SEOHead } from "../seo/SEOHead";
import { PAGE_META } from "../seo/routesMeta.js";
import { organizationSchema, websiteSchema, localBusinessSchema, breadcrumbSchema } from "../seo/schemaBuilders";
import WorkGallery from "../Components/portfolio/WorkGallery";
import ClientStrip from "../Components/clients/ClientStrip";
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
    <main className="bg-[#FDF8F8]">
      <SEOHead {...PAGE_META.portfolio} jsonLd={[jsonLd]} />
      <header className="mx-auto max-w-7xl px-5 pt-32 pb-8 sm:px-8 lg:px-12 lg:pt-40">
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C61407]">Our work</p>
        <h1 className="max-w-4xl font-['Syne',_sans-serif] text-4xl font-bold leading-[1.1] tracking-tight text-[#0F1115] sm:text-5xl lg:text-6xl">
          Websites, reels and creatives for Aligarh brands
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-[#5B6270]">
          Real work for schools, coaching institutes, restaurants and fashion brands. Filter by type or industry.
        </p>
      </header>
      <WorkGallery />
      <div className="border-t border-[#E9E0E0] bg-white">
        <ClientStrip />
      </div>
      <HomeCta />
    </main>
  );
}
