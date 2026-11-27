import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { ContactDemoPage } from "@/components/company-trust-pages";
export const metadata: Metadata = pageMetadata("/request-demo", { title: "Contact & Book a Demo" });
export default function Page() { return <PageSeo path="/request-demo"><ContactDemoPage demo /></PageSeo>; }
