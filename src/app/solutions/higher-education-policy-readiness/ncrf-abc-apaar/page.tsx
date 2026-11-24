import type { Metadata } from "next";
import { PolicyDetail } from "@/components/policy-pages";
export const metadata: Metadata = { title: "NCrF, ABC and APAAR" };
export default function Page() { return <PolicyDetail index={1} />; }
