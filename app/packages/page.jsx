import { pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import CtaBanner from "@/components/CtaBanner";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import Packages from "@/components/Packages";

export const metadata = pageMeta({
  title: "Home Deep Cleaning Packages in Hyderabad | 1BHK, 2BHK, 3BHK",
  description: "Deep cleaning packages for 1BHK, 2BHK and 3BHK homes in Narsingi, Manikonda and Kokapet. Contact Laskar to book.",
  path: "/packages",
});

export default function PackagesPage() {
  return (
    <main id="top">
      <JsonLd data={faqSchema} />
      <PageHero eyebrow="Packages" title="Packages for Every Home" text="1BHK, 2BHK and 3BHK deep cleaning. Contact us to book." />
      <Packages />
      <Faq />
      <CtaBanner />
    </main>
  );
}
