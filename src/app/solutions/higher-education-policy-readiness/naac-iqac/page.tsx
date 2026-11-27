import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = pageMetadata("/solutions/higher-education-policy-readiness/naac-iqac", { title: "NAAC, IQAC and continuous quality assurance" });
export default function Page() { return <PageSeo path="/solutions/higher-education-policy-readiness/naac-iqac"><PolicyDetail index={3} /></PageSeo>; }
