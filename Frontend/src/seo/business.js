/**
 * Central NAP + brand constants for JSON-LD, meta, and GBP-aligned copy.
 * Single source of truth reduces mismatches between site and Google Business Profile.
 */
export const SITE_ORIGIN = "https://thebrandsway.com";

export const BUSINESS = {
  name: "The BrandsWay",
  alternateName: "BrandsWay",
  legalName: "The BrandsWay",
  description:
    "The BrandsWay is a digital marketing agency based in Aligarh, India, trusted by 120+ brands: social media marketing, SEO & local SEO, Meta and Google ads, branding & design, and AI automation.",
  url: SITE_ORIGIN,
  logo: `${SITE_ORIGIN}/logo/brandsway.png`,
  image: `${SITE_ORIGIN}/og/default.jpg`,
  /** E.164 for tel: links and JSON-LD */
  telephone: "+917302988037",
  /** Public display format (GBP / site copy) */
  telephoneDisplay: "073029 88037",
  whatsappE164: "917302988037",
  email: "brandswaying@gmail.com",
  address: {
    streetAddress: "Grand Bazaar, 1st Floor, Lal Diggi Road",
    addressLocality: "Aligarh",
    addressRegion: "Uttar Pradesh",
    postalCode: "202001",
    addressCountry: "IN",
  },
  geo: {
    latitude: 27.8974,
    longitude: 78.088,
  },
  areaServed: [
    { "@type": "City", name: "Aligarh" },
    { "@type": "AdministrativeArea", name: "Uttar Pradesh" },
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "19:00" },
  ],
  sameAs: [
    "https://www.facebook.com/Thebrandsway",
    "https://www.instagram.com/thebrandsway/",
    "https://www.linkedin.com/company/the-brandsway/",
    "https://x.com/BrandsWay00/",
  ],
  priceRange: "₹₹",
  /**
   * Google Business Profile URL. Add it when available; it is then included in sameAs.
   * Don't add aggregateRating to schema unless it mirrors the live GBP numbers.
   */
  gbpUrl: "",
};

/** Where the global (non-city) service pages are offered. */
export const GLOBAL_AREA = [
  { "@type": "Country", name: "India" },
  { "@type": "Country", name: "United Arab Emirates" },
];

export const DEFAULT_OG_IMAGE = BUSINESS.image;

/** Single-line address for NAP / CTAs */
export const addressLine = () =>
  `${BUSINESS.address.streetAddress}, ${BUSINESS.address.addressLocality}, ${BUSINESS.address.addressRegion} ${BUSINESS.address.postalCode}`;

/** Multi-line display (contact / trust blocks) */
export const addressLines = () => [
  "Grand Bazaar",
  "1st Floor",
  "Lal Diggi Road",
  `${BUSINESS.address.addressLocality}, ${BUSINESS.address.addressRegion} ${BUSINESS.address.postalCode}`,
];

/** Google Maps embed query for the studio */
export const mapsEmbedSrc = () =>
  "https://maps.google.com/maps?q=" +
  encodeURIComponent(
    `Grand Bazaar, 1st Floor, Lal Diggi Road, ${BUSINESS.address.addressLocality}, ${BUSINESS.address.addressRegion} ${BUSINESS.address.postalCode}, India`,
  ) +
  "&hl=en&z=16&output=embed";

/** Dialable tel: URI */
export const telHref = () => `tel:${BUSINESS.telephone.replace(/\s/g, "")}`;

/** Default WhatsApp opener (audit NAV-03). */
export const WA_DEFAULT_TEXT = "Hi BrandsWay, I want a free marketing check-up";

/** WhatsApp deep link with a pre-filled message. */
export const waHref = (text = WA_DEFAULT_TEXT) =>
  `https://wa.me/${BUSINESS.whatsappE164}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Opening hours, shown on the site. Keep in step with BUSINESS.openingHours. */
export const HOURS_DISPLAY = "Mon–Sat, 10 AM – 7 PM";

/** Google Maps link (opens the app on phones). */
export const mapsLink = () =>
  BUSINESS.gbpUrl ||
  "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(`The BrandsWay, Grand Bazaar, Lal Diggi Road, ${BUSINESS.address.addressLocality} ${BUSINESS.address.postalCode}`);

/** BrandsWay Skills (courses). Linked from the footer only, so agency pages stay focused (NAV-02). */
export const COURSES_URL = "https://bw-skills.vercel.app/";
