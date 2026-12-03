import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CustomerShowcase } from "@/components/customer-showcase";
import { Hero } from "@/components/hero";
import { InstitutionalTransformation } from "@/components/institutional-transformation";
import { WhyClocktos } from "@/components/why-clocktos";
import { TechnologyIntegrations } from "@/components/technology-integrations";
import { ImplementationPlan } from "@/components/implementation-plan";
import { FaqSection } from "@/components/faq-section";
import { BlackBoxDemo } from "@/components/black-box-demo";
import { CampusConnections } from "@/components/campus-connections";
import { ErpFeatures } from "@/components/erp-features";
import { ComplianceExplorer } from "@/components/compliance-explorer";
import { ProofRibbon } from "@/components/proof-ribbon";
export default function Home() {
  return <>
    <Hero />
    <ProofRibbon />
    <InstitutionalTransformation />
    <WhyClocktos />
    <ErpFeatures />
    <div className="container"><CampusConnections /><BlackBoxDemo /></div>
    <ComplianceExplorer />
    <TechnologyIntegrations />
    <ImplementationPlan />
    <div className="container"><CustomerShowcase /><FaqSection /></div>
  </>;
}

export const metadata: Metadata = pageMetadata("/");
