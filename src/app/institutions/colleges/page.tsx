import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { InstitutionPage } from "@/components/institution-page";
import content from "@/content/institutions.json";
export const metadata: Metadata = pageMetadata("/institutions/colleges", { title: content.pages[1].title, description: content.pages[1].intro });
export default function Page() { return <PageSeo path="/institutions/colleges"><InstitutionPage index={1} /></PageSeo>; }
