import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { CompanyTrustPage } from "@/components/company-trust-pages";
export const metadata: Metadata = pageMetadata("/trust/security-governance", { title: "Education ERP Data Security, Privacy & Governance" });
export default function Page() { return <PageSeo path="/trust/security-governance"><CompanyTrustPage index={1} /></PageSeo>; }
