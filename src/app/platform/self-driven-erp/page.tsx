import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PlatformPage } from "@/components/platform-page";
export const metadata: Metadata = pageMetadata("/platform/self-driven-erp", { title: { absolute: "Clocktos Black Box Controllers | Self-Driven Education ERP" }, description: "What if your ERP could do more than store completed forms? Clocktos Black Box Controllers are designed to observe configured activities, identify operational deviations, generate alerts and support accountable follow-through. It is a practical step toward a more self-driven campus \u2014 without removing the academic or administrative authority of your institution." });
export default function Page() { return <PageSeo path="/platform/self-driven-erp"><PlatformPage index={1} /></PageSeo>; }
