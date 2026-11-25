import type { Metadata } from "next";
import { CompanyTrustPage } from "@/components/company-trust-pages";
export const metadata: Metadata = { title: "Customer Stories & Trust" };
export default function Page() { return <CompanyTrustPage index={3} />; }
