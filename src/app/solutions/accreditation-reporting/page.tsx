import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { SolutionPage } from "@/components/solution-page";
import content from "@/content/solutions.json";
const page = content.pages[3];
export const metadata: Metadata = pageMetadata("/solutions/accreditation-reporting", { title: { absolute: page.seo }, description: page.intro });
export default function Page() { return <PageSeo path="/solutions/accreditation-reporting"><SolutionPage index={3} /></PageSeo>; }
