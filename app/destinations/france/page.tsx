import type { Metadata } from "next";
import DestinationPage from "../common/components/destination-page";
import { destinationContent } from "../common/data";

export const metadata: Metadata = destinationContent.france.metadata;

export default function FrancePage() {
  return <DestinationPage countryKey="france" />;
}
