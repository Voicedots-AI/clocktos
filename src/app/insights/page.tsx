import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { ArticleLibrary } from "@/components/article-library";
export const metadata: Metadata = pageMetadata("/insights", {"title": "Education ERP Insights", "description": "Explore education technology perspectives and product articles from the Clocktos website archive, alongside the higher-education policy hub."});
export default function Page() { return <PageSeo path="/insights"><ArticleLibrary /></PageSeo>; }
