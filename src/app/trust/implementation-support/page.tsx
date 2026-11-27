import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { CompanyTrustPage } from "@/components/company-trust-pages";
export const metadata: Metadata = pageMetadata("/trust/implementation-support", { title: "Clocktos ERP Implementation, Migration & Support" });
export default function Page() { return <PageSeo path="/trust/implementation-support"><CompanyTrustPage index={2} /></PageSeo>; }
