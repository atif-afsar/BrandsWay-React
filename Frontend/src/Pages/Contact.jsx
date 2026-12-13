import { PageHero } from "../ui/kit";
import React, { useMemo } from "react";
import ContactForm from "../Components/contact/ContactForm";
import ContactSidebar from "../Components/contact/ContactSidebar";
import { SEOHead } from "../seo/SEOHead";
import { PAGE_META } from "../seo/routesMeta.js";
import { BUSINESS } from "../seo/business.js";
import { organizationSchema, websiteSchema, localBusinessSchema, breadcrumbSchema } from "../seo/schemaBuilders.js";

const Contact = () => {
  const graphLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema(),
        websiteSchema(),
        localBusinessSchema(),
        breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Contact", url: "/contact-us" },
        ]),
      ],
    }),
    [],
  );

  return (
    <>
      <SEOHead
        {...PAGE_META.contact}
        jsonLd={[graphLd]}
      />
      <main className="bg-paper pb-24 lg:pb-32">
        <PageHero
          tag="Contact"
          title="Let's talk about"
          fade="your growth."
          intro={`Tell us about your brand and we'll reply with an honest, free audit. Or just WhatsApp us on ${BUSINESS.telephoneDisplay}.`}
          overlap
        />
        <section className="relative z-10 -mt-24 px-3 sm:px-5" aria-label="Contact form and details">
          <div className="mx-auto grid max-w-[1360px] items-stretch gap-12 rounded-[28px] bg-white px-6 py-12 sm:px-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:px-16 lg:py-16">
            <ContactForm />
            <ContactSidebar />
          </div>
        </section>
      </main>
    </>
  );
};

export default Contact;
