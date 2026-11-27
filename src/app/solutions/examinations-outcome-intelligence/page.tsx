import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { SolutionPage } from "@/components/solution-page";
import content from "@/content/solutions.json";
const page = content.pages[2];
export const metadata: Metadata = pageMetadata("/solutions/examinations-outcome-intelligence", { title: { absolute: page.seo }, description: page.intro });
export default function Page() { return <PageSeo path="/solutions/examinations-outcome-intelligence"><SolutionPage index={2} /></PageSeo>; }
