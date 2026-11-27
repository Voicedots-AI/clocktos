import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = pageMetadata("/solutions/higher-education-policy-readiness/apprenticeship-prior-learning", { title: "Apprenticeship Embedded Degree and Recognition of Prior Learning" });
export default function Page() { return <PageSeo path="/solutions/higher-education-policy-readiness/apprenticeship-prior-learning"><PolicyDetail index={6} /></PageSeo>; }
