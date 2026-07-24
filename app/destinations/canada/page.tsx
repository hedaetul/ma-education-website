import type { Metadata } from "next";
import DestinationPage from "../common/components/destination-page";
import { destinationContent } from "../common/data";

export const metadata: Metadata = destinationContent.canada.metadata;

export default function CanadaPage() {
  return <DestinationPage countryKey="canada" />;
}
