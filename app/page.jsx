import JsonLd from "@/components/JsonLd";
import { businessSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import Areas from "@/components/Areas";
import CtaBanner from "@/components/CtaBanner";
import Follow from "@/components/Follow";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import MachineCleaning from "@/components/MachineCleaning";
import Packages from "@/components/Packages";
import Reviews from "@/components/Reviews";
import Services from "@/components/Services";
import Steps from "@/components/Steps";
import WhyUs from "@/components/WhyUs";

export const metadata = pageMeta({
  title: "Home Deep Cleaning in Narsingi, Manikonda, Kokapet | Laskar",
  description: "Professional full home deep cleaning in Narsingi, Manikonda and Kokapet, Hyderabad. Kitchen, bathroom and sofa cleaning. Book on call or WhatsApp.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <main id="top">
        <JsonLd data={businessSchema} />
        <Hero />
        <MachineCleaning tint />
        <Services />
        <WhyUs />
        <Steps />
        <Packages />
        <Areas />
        <Reviews />
        <Faq />
        <Follow />
        <CtaBanner />
      </main>
    </>
  );
}
