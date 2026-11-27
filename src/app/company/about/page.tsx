import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { CompanyTrustPage } from "@/components/company-trust-pages";
export const metadata: Metadata = pageMetadata("/company/about", { title: "About Clocktos Infotech | Education ERP Since 1997" });
export default function Page() { return <PageSeo path="/company/about"><CompanyTrustPage index={0} /></PageSeo>; }
