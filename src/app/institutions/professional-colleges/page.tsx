import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { InstitutionPage } from "@/components/institution-page";
import content from "@/content/institutions.json";
export const metadata: Metadata = pageMetadata("/institutions/professional-colleges", { title: content.pages[2].title, description: content.pages[2].intro });
export default function Page() { return <PageSeo path="/institutions/professional-colleges"><InstitutionPage index={2} /></PageSeo>; }
