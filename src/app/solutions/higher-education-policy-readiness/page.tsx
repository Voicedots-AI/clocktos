import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PolicyOverview } from "@/components/policy-pages";
export const metadata: Metadata = pageMetadata("/solutions/higher-education-policy-readiness", { title: "NEP 2020, UGC 2025, NBA 2026, AISHE & NIRF ERP Readiness" });
export default function Page() { return <PageSeo path="/solutions/higher-education-policy-readiness"><PolicyOverview /></PageSeo>; }
