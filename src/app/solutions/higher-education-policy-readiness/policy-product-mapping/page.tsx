import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PolicyMapping } from "@/components/policy-pages";
export const metadata: Metadata = pageMetadata("/solutions/higher-education-policy-readiness/policy-product-mapping", { title: "Policy-to-product mapping" });
export default function Page() { return <PageSeo path="/solutions/higher-education-policy-readiness/policy-product-mapping"><PolicyMapping /></PageSeo>; }
