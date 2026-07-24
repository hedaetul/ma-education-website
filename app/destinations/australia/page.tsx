import type { Metadata } from "next";
import DestinationPage from "../common/components/destination-page";
import { destinationContent } from "../common/data";

export const metadata: Metadata = destinationContent.australia.metadata;

export default function AustraliaPage() {
  return <DestinationPage countryKey="australia" />;
}
