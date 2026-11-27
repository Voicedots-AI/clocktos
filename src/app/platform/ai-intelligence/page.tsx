import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PlatformPage } from "@/components/platform-page";
export const metadata: Metadata = pageMetadata("/platform/ai-intelligence", { title: { absolute: "AI-Powered Campus Intelligence & Dashboards | Clocktos" }, description: "Information becomes valuable when the right person can recognise a trend, understand a risk and make a timely decision. Clocktos brings together operational dashboards, analysis, configured alerts and supported AI-assisted capabilities to strengthen institutional planning and accountability." });
export default function Page() { return <PageSeo path="/platform/ai-intelligence"><PlatformPage index={2} /></PageSeo>; }
