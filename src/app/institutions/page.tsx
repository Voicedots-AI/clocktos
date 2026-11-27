import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { InstitutionsOverview } from "@/components/institutions-overview";
export const metadata: Metadata = pageMetadata("/institutions", { title: "Institutions Overview" });
export default function Page() { return <PageSeo path="/institutions"><InstitutionsOverview /></PageSeo>; }
