import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = pageMetadata("/solutions/higher-education-policy-readiness/nirf-aishe", { title: "NIRF and AISHE reporting intelligence" });
export default function Page() { return <PageSeo path="/solutions/higher-education-policy-readiness/nirf-aishe"><PolicyDetail index={4} /></PageSeo>; }
