import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PolicyUpdates } from "@/components/policy-pages";
export const metadata: Metadata = pageMetadata("/solutions/higher-education-policy-readiness/policy-updates", { title: "Featured Policy Updates" });
export default function Page() { return <PageSeo path="/solutions/higher-education-policy-readiness/policy-updates"><PolicyUpdates /></PageSeo>; }
