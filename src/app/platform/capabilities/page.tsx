import { PageSeo } from "@/components/page-seo";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CapabilityAtlas } from "@/components/capability-atlas";
export const metadata: Metadata = pageMetadata("/platform/capabilities", {
  title: "Product Capability Directory",
  description: "Explore student, academic, campus-service, community, governance and intelligence capabilities across the connected Clocktos platform.",
});
export default function Page() { return <PageSeo path="/platform/capabilities"><CapabilityAtlas /></PageSeo>; }
