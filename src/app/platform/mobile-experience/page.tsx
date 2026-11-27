import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PlatformPage } from "@/components/platform-page";
export const metadata: Metadata = pageMetadata("/platform/mobile-experience", { title: { absolute: "Mobile Education ERP for Faculty Students & Parents | Clocktos" }, description: "Clocktos extends campus operations beyond the desktop with role-appropriate mobile experiences for staff, students, parents and authorised administrators. Attendance, academic updates, alerts, communication and everyday workflows can move with the people who need them." });
export default function Page() { return <PageSeo path="/platform/mobile-experience"><PlatformPage index={3} /></PageSeo>; }
