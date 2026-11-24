import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = { title: "NEP 2020 and the UGC 2025 UG/PG Regulations" };
export default function Page() { return <PolicyDetail index={0} />; }
