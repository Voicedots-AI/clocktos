import type { Metadata } from "next";
import { CompanyTrustPage } from "@/components/company-trust-pages";
export const metadata: Metadata = { title: "Education ERP Data Security, Privacy & Governance" };
export default function Page() { return <CompanyTrustPage index={1} />; }
