import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = pageMetadata("/solutions/higher-education-policy-readiness/ncrf-abc-apaar", { title: "NCrF, ABC and APAAR" });
export default function Page() { return <PageSeo path="/solutions/higher-education-policy-readiness/ncrf-abc-apaar"><PolicyDetail index={1} /></PageSeo>; }
