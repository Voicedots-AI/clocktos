import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PlatformPage } from "@/components/platform-page";
export const metadata: Metadata = pageMetadata("/platform/integrations-deployment", { title: { absolute: "Cloud On-Premise Hybrid Education ERP | Clocktos" }, description: "Every institution carries its own technology decisions, infrastructure investments and governance responsibilities. Clocktos offers deployment choices and integration pathways designed to make transition practical while retaining visibility over institutional data and access." });
export default function Page() { return <PageSeo path="/platform/integrations-deployment"><PlatformPage index={4} /></PageSeo>; }
