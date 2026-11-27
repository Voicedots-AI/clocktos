import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { SolutionsOverview } from "@/components/solution-page";
export const metadata: Metadata = pageMetadata("/solutions", { title: "Solutions Overview" });
export default function Page() { return <PageSeo path="/solutions"><SolutionsOverview /></PageSeo>; }
