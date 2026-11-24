import type { Metadata } from "next";
import { SolutionsOverview } from "@/components/solution-page";
export const metadata: Metadata = { title: "Solutions Overview" };
export default function Page() { return <SolutionsOverview />; }
