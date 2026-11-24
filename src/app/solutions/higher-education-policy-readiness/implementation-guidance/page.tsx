import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = { title: "Guidance for the developer" };
export default function Page() { return <PolicyDetail index={8} />; }
