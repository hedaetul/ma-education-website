import type { Metadata } from "next";
import DestinationPage from "../common/components/destination-page";
import { destinationContent } from "../common/data";

export const metadata: Metadata = destinationContent["new-zealand"].metadata;

export default function NewZealandPage() {
  return <DestinationPage countryKey="new-zealand" />;
}
