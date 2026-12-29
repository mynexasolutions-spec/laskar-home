import { faqs, services } from "./data";
import { AREAS, BUSINESS_NAME, EMAIL, PHONE, SITE_URL, SOCIAL } from "./site";

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: BUSINESS_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/images/hero.jpg`,
  telephone: `+${PHONE}`,
  email: EMAIL,
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" },
  areaServed: AREAS.map((a) => ({ "@type": "Place", name: `${a}, Hyderabad` })),
  sameAs: SOCIAL.map((s) => s.url),
  makesOffer: services.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.title, description: s.text },
    priceSpecification: { "@type": "PriceSpecification", minPrice: Number(s.price.replace(/,/g, "")), priceCurrency: "INR" },
  })),
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
