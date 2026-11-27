import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { InstitutionPage } from "@/components/institution-page";
import content from "@/content/institutions.json";
export const metadata: Metadata = pageMetadata("/institutions/schools", { title: content.pages[3].title, description: content.pages[3].intro });
export default function Page() { return <PageSeo path="/institutions/schools"><InstitutionPage index={3} /></PageSeo>; }
