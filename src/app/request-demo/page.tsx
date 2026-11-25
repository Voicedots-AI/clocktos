import type { Metadata } from "next";
import { ContactDemoPage } from "@/components/company-trust-pages";
export const metadata: Metadata = { title: "Contact & Book a Demo" };
export default function Page() { return <ContactDemoPage demo />; }
