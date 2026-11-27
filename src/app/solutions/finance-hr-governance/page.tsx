import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { SolutionPage } from "@/components/solution-page";
import content from "@/content/solutions.json";
const page = content.pages[4];
export const metadata: Metadata = pageMetadata("/solutions/finance-hr-governance", { title: { absolute: page.seo }, description: page.intro });
export default function Page() { return <PageSeo path="/solutions/finance-hr-governance"><SolutionPage index={4} /></PageSeo>; }
