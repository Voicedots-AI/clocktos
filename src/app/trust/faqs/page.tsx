import type { Metadata } from "next";
import { FaqSection } from "@/components/faq-section";
export const metadata: Metadata = { title: "Frequently Asked Questions" };
export default function Page() { return <div className="container"><FaqSection standalone /></div>; }
