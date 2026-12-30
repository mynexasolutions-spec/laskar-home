import { pageMeta } from "@/lib/seo";
import CtaBanner from "@/components/CtaBanner";
import Included from "@/components/Included";
import MachineCleaning from "@/components/MachineCleaning";
import PageHero from "@/components/PageHero";
import Services from "@/components/Services";
import Steps from "@/components/Steps";

export const metadata = pageMeta({
  title: "Deep Cleaning Services in Hyderabad | Laskar",
  description: "Full home, kitchen, bathroom, sofa, move-in and post-construction deep cleaning in Narsingi, Manikonda and Kokapet, Hyderabad.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main id="top">
      <PageHero eyebrow="Services" title="Deep Cleaning for Every Corner" text="Choose a service and see what we clean in each area." />
      <Services />
      <MachineCleaning tint />
      <Included />
      <Steps />
      <CtaBanner />
    </main>
  );
}
