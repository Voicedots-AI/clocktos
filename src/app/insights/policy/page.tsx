import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PolicyUpdates } from "@/components/policy-pages";
export const metadata: Metadata = pageMetadata("/insights/policy", { title: "Higher-Education Policy Hub" });
export default function Page() { return <PageSeo path="/insights/policy"><PolicyUpdates hub /></PageSeo>; }
