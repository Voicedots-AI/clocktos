import type { Metadata } from "next";
import { InstitutionPage } from "@/components/institution-page";
import content from "@/content/institutions.json";
export const metadata: Metadata = { title: content.pages[3].title, description: content.pages[3].intro };
export default function Page() { return <InstitutionPage index={3} />; }
