import type { Metadata } from "next";
import DestinationPage from "../common/components/destination-page";
import { destinationContent } from "../common/data";

export const metadata: Metadata = destinationContent.denmark.metadata;

export default function DenmarkPage() {
  return <DestinationPage countryKey="denmark" />;
}
