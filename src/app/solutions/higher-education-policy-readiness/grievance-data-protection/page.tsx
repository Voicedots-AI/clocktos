import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = pageMetadata("/solutions/higher-education-policy-readiness/grievance-data-protection", { title: "Student grievance and data protection governance" });
export default function Page() { return <PageSeo path="/solutions/higher-education-policy-readiness/grievance-data-protection"><PolicyDetail index={7} /></PageSeo>; }
