import type { Metadata } from "next";
import { InstitutionPage } from "@/components/institution-page";
import content from "@/content/institutions.json";
export const metadata: Metadata = { title: content.pages[1].title, description: content.pages[1].intro };
export default function Page() { return <InstitutionPage index={1} />; }
