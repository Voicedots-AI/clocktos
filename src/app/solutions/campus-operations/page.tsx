import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { SolutionPage } from "@/components/solution-page";
import content from "@/content/solutions.json";
const page = content.pages[5];
export const metadata: Metadata = pageMetadata("/solutions/campus-operations", { title: { absolute: page.seo }, description: page.intro });
export default function Page() { return <PageSeo path="/solutions/campus-operations"><SolutionPage index={5} /></PageSeo>; }
