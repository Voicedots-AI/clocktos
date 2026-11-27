import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = pageMetadata("/solutions/higher-education-policy-readiness/aicte-approvals", { title: "AICTE Approval Process Handbook 2024–2027" });
export default function Page() { return <PageSeo path="/solutions/higher-education-policy-readiness/aicte-approvals"><PolicyDetail index={5} /></PageSeo>; }
