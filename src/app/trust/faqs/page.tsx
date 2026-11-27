import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { FaqSection } from "@/components/faq-section";
export const metadata: Metadata = pageMetadata("/trust/faqs", { title: "Frequently Asked Questions" });
export default function Page() { return <PageSeo path="/trust/faqs"><div className="container"><FaqSection standalone /></div></PageSeo>; }
