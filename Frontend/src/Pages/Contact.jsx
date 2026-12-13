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
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-medium tracking-tighter mb-4 mt-6">
            Get in <span className="text-[#C61407]">touch.</span>
          </h1>
          <p className="text-gray-500 max-w-xl leading-relaxed">
            Tell us about your business and we'll suggest what will bring you more enquiries, free of charge. Fill in the form, or just WhatsApp
            us on {BUSINESS.telephoneDisplay}.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-stretch">
          <ContactForm />
          <ContactSidebar />
        </div>

        <div className="mt-12 flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
          <span>Follow Us</span>
          {[
            { name: "LinkedIn", href: "https://www.linkedin.com/company/the-brandsway/" },
            { name: "X (Twitter)", href: "https://x.com/BrandsWay00/" },
            { name: "Instagram", href: "https://www.instagram.com/thebrandsway/" },
            { name: "Facebook", href: "https://www.facebook.com/Thebrandsway" },
          ].map((link) => (
            <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-block py-3 text-gray-900 hover:text-[#C61407] transition-colors">
              {link.name}
            </a>
          ))}
        </div>
      </section>
    </>
  );
};

export default Contact;
