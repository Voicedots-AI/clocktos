import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = { title: "NAAC, IQAC and continuous quality assurance" };
export default function Page() { return <PolicyDetail index={3} />; }
