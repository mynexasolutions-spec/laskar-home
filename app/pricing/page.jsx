import { pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import CtaBanner from "@/components/CtaBanner";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import Pricing from "@/components/Pricing";

export const metadata = pageMeta({
  title: "Home Deep Cleaning Price in Hyderabad | 1BHK, 2BHK, 3BHK",
  description: "Home deep cleaning starting prices: 1BHK Rs 2,499, 2BHK Rs 3,499, 3BHK Rs 4,499. Serving Narsingi, Manikonda and Kokapet.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <main id="top">
      <JsonLd data={faqSchema} />
      <PageHero eyebrow="Pricing" title="Simple, Clear Pricing" text="Starting prices. The final amount depends on size and condition." />
      <Pricing />
      <Faq />
      <CtaBanner />
    </main>
  );
}
