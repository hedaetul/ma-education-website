import type { Metadata } from "next";
import DestinationPage from "../common/components/destination-page";
import { destinationContent } from "../common/data";

export const metadata: Metadata = destinationContent.sweden.metadata;

export default function SwedenPage() {
  return <DestinationPage countryKey="sweden" />;
}
