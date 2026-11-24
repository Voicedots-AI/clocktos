import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = { title: "Student grievance and data protection governance" };
export default function Page() { return <PolicyDetail index={7} />; }
