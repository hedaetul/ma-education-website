import type { Metadata } from "next";
import DestinationPage from "../common/components/destination-page";
import { destinationContent } from "../common/data";

export const metadata: Metadata = destinationContent.cyprus.metadata;

export default function CyprusPage() {
  return <DestinationPage countryKey="cyprus" />;
}
