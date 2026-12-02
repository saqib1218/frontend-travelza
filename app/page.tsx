import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Compare from "@/components/Compare";
import StatsBanner from "@/components/StatsBanner";
import HowItWorks from "@/components/HowItWorks";
// import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import CtaSection from "@/components/CtaSection";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({ path: "/" });

export default function HomePage() {
  return (
    <div>
      <Hero />
      <Services />
      <Compare />
      <StatsBanner />
      <HowItWorks />
      {/* <Testimonials /> */}
      <Faq />
      <CtaSection />
    </div>
  );
}
