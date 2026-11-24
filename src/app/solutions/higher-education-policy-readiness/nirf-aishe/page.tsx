import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = { title: "NIRF and AISHE reporting intelligence" };
export default function Page() { return <PolicyDetail index={4} />; }
