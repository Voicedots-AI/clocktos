import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = pageMetadata("/solutions/higher-education-policy-readiness/nep-ugc-academic-pathways", { title: "NEP 2020 and the UGC 2025 UG/PG Regulations" });
export default function Page() { return <PageSeo path="/solutions/higher-education-policy-readiness/nep-ugc-academic-pathways"><PolicyDetail index={0} /></PageSeo>; }
