import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = pageMetadata("/solutions/higher-education-policy-readiness/obe-nba", { title: "Outcome-Based Education and NBA's May 2026 Manuals" });
export default function Page() { return <PageSeo path="/solutions/higher-education-policy-readiness/obe-nba"><PolicyDetail index={2} /></PageSeo>; }
