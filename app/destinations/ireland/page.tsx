import type { Metadata } from "next";
import DestinationPage from "../common/components/destination-page";
import { destinationContent } from "../common/data";

export const metadata: Metadata = destinationContent.ireland.metadata;

export default function IrelandPage() {
  return <DestinationPage countryKey="ireland" />;
}
