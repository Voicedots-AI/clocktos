import type { Metadata } from "next";
import { CompanyTrustPage } from "@/components/company-trust-pages";
export const metadata: Metadata = { title: "Clocktos ERP Implementation, Migration & Support" };
export default function Page() { return <CompanyTrustPage index={2} />; }
