import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PlatformPage } from "@/components/platform-page";
export const metadata: Metadata = pageMetadata("/platform", { title: { absolute: "Clocktos Education ERP Platform | Complete Campus Intelligence" }, description: "Clocktos connects the institutional journey from admission to graduation through coordinated academic, financial, administrative and student-facing operations. Instead of asking every department to maintain isolated processes, Clocktos provides a shared operational foundation with configurable rules, role-based access and management insight." });
export default function Page() { return <PageSeo path="/platform"><PlatformPage index={0} /></PageSeo>; }
