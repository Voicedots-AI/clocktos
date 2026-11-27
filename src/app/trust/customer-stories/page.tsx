import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { CompanyTrustPage } from "@/components/company-trust-pages";
export const metadata: Metadata = pageMetadata("/trust/customer-stories", { title: "Customer Stories & Trust" });
export default function Page() { return <PageSeo path="/trust/customer-stories"><CompanyTrustPage index={3} /></PageSeo>; }
