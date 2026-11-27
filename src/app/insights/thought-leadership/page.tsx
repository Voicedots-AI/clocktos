import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { ArticleLibrary } from "@/components/article-library";
export const metadata: Metadata = pageMetadata("/insights/thought-leadership", {"title": "Education Technology Thought Leadership", "description": "Read archived Clocktos perspectives on education technology, institutional operations, student experiences and connected campus management."});
export default function Page() { return <PageSeo path="/insights/thought-leadership"><ArticleLibrary category="Thought leadership" /></PageSeo>; }
