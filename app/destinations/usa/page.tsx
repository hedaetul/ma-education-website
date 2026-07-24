import type { Metadata } from "next";
import DestinationPage from "../common/components/destination-page";
import { destinationContent } from "../common/data";

export const metadata: Metadata = destinationContent.usa.metadata;

export default function USAPage() {
  return <DestinationPage countryKey="usa" />;
}
