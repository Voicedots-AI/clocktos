import type { Metadata } from "next";
import { CapabilityAtlas } from "@/components/capability-atlas";
export const metadata: Metadata = {
  title: "Product Capability Directory",
  description: "Explore student, academic, campus-service, community, governance and intelligence capabilities across the connected Clocktos platform.",
};
export default function Page() { return <CapabilityAtlas />; }
