import type { Metadata } from "next";
import { PolicyMapping } from "@/components/policy-pages";
export const metadata: Metadata = { title: "Policy-to-product mapping for the developer" };
export default function Page() { return <PolicyMapping />; }
