import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = { title: "Apprenticeship Embedded Degree and Recognition of Prior Learning" };
export default function Page() { return <PolicyDetail index={6} />; }
