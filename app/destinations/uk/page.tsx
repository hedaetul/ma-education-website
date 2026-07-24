import type { Metadata } from "next";
import DestinationPage from "../common/components/destination-page";
import { destinationContent } from "../common/data";

export const metadata: Metadata = destinationContent.uk.metadata;

export default function UKPage() {
  return <DestinationPage countryKey="uk" />;
}
