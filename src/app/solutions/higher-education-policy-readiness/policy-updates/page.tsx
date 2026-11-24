import type { Metadata } from "next";
import { PolicyUpdates } from "@/components/policy-pages";
export const metadata: Metadata = { title: "Featured Policy Updates" };
export default function Page() { return <PolicyUpdates />; }
