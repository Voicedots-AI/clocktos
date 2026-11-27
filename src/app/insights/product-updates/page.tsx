import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { ArticleLibrary } from "@/components/article-library";
export const metadata: Metadata = pageMetadata("/insights/product-updates", {"title": "Clocktos Product Article Archive", "description": "Explore archived Clocktos articles about attendance, leave management, transport and institutional workflows. Confirm current availability with our team."});
export default function Page() { return <PageSeo path="/insights/product-updates"><ArticleLibrary category="Product updates" /></PageSeo>; }
