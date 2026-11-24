import type { Metadata } from "next";
import { PolicyUpdates } from "@/components/policy-pages";
export const metadata: Metadata = { title: "Higher-Education Policy Hub" };
export default function Page() { return <PolicyUpdates hub />; }
