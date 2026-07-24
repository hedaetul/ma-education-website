import CallToAction from "@/components/call-to-action";
import ContactSection from "@/components/contact-section";
import FAQ from "@/components/faq";
import { CountryKey, destinationContent } from "../data";
import DestinationHighlight from "./destination-highlight";
import DestinationRequirements from "./destination-requirements";
import DestinationUniversities from "./destination-universities";
import Hero from "./hero";

interface DestinationPageProps {
  countryKey: CountryKey;
}

export default function DestinationPage({ countryKey }: DestinationPageProps) {
  const content = destinationContent[countryKey];

  if (!content) {
    return null;
  }

  return (
    <main className="min-h-screen">
      <Hero
        countryName={content.name}
        description={content.hero.description}
        backgroundImage={content.hero.backgroundImage}
      />
      <DestinationUniversities {...content.universities} />
      <DestinationRequirements {...content.requirements} />
      <DestinationHighlight countryName={content.name} {...content.highlight} />
      <FAQ />
      <ContactSection />
      <CallToAction />
    </main>
  );
}
