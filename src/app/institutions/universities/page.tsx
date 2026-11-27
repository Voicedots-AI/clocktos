import { PageSeo } from "@/components/page-seo";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { InstitutionPage } from "@/components/institution-page";
import content from "@/content/institutions.json";
export const metadata: Metadata = pageMetadata("/institutions/universities", { title: content.pages[0].title, description: content.pages[0].intro });
export default function Page() { return <PageSeo path="/institutions/universities"><InstitutionPage index={0} /></PageSeo>; }
