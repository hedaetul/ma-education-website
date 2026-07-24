import type { Metadata } from "next";
import DestinationPage from "../common/components/destination-page";
import { destinationContent } from "../common/data";

export const metadata: Metadata = destinationContent.hungary.metadata;

export default function HungaryPage() {
  return <DestinationPage countryKey="hungary" />;
}
