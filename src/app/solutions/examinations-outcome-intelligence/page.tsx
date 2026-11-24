import type { Metadata } from "next";
import { SolutionPage } from "@/components/solution-page";
import content from "@/content/solutions.json";
const page = content.pages[2];
export const metadata: Metadata = { title: { absolute: page.seo }, description: page.intro };
export default function Page() { return <SolutionPage index={2} />; }
