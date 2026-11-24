import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = { title: "AICTE Approval Process Handbook 2024–2027" };
export default function Page() { return <PolicyDetail index={5} />; }
