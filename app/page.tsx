import CallToAction from "@/components/call-to-action";
import DestinationHighlights from "@/components/destination-highlights";
import FamousUniversities from "@/components/famous-universities";
import FAQ from "@/components/faq";
import FounderMessage from "@/components/founder-message";
import Hero from "@/components/hero";
import Metrics from "@/components/metrics";
import Testimonials from "@/components/testimonials";
import WhyChooseUs from "@/components/why-choose-us";

export default function Home() {
  return (
    <div className="flex flex-col gap-16">
      <Hero />
      <Metrics />
      <DestinationHighlights />
      <FounderMessage />
      <WhyChooseUs />
      <FamousUniversities />
      <Testimonials />
      <FAQ />
      {/* <FeaturedServices />
      <PartnerUniversities /> */}
      <CallToAction />
    </div>
  );
}
