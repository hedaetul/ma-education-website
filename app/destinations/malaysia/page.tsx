import type { Metadata } from "next";
import DestinationPage from "../common/components/destination-page";
import { destinationContent } from "../common/data";

export const metadata: Metadata = destinationContent.malaysia.metadata;

export default function MalaysiaPage() {
  return <DestinationPage countryKey="malaysia" />;
}
