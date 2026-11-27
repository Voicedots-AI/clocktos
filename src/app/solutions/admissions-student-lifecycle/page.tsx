import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { SolutionPage } from "@/components/solution-page";
import content from "@/content/solutions.json";
const page = content.pages[0];
export const metadata: Metadata = pageMetadata("/solutions/admissions-student-lifecycle", { title: { absolute: page.seo }, description: page.intro });
export default function Page() { return <PageSeo path="/solutions/admissions-student-lifecycle"><SolutionPage index={0} /></PageSeo>; }
