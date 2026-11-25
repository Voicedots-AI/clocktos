import Link from "next/link";
import routes from "@/content/routes.json";
import { CustomerShowcase } from "@/components/customer-showcase";
import { Hero } from "@/components/hero";
import { InstitutionalTransformation } from "@/components/institutional-transformation";
import { WhyClocktos } from "@/components/why-clocktos";
import { TechnologyIntegrations } from "@/components/technology-integrations";
import { ImplementationPlan } from "@/components/implementation-plan";
import { FaqSection } from "@/components/faq-section";
import { BlackBoxDemo } from "@/components/black-box-demo";
import { CampusConnections } from "@/components/campus-connections";
import { ComplianceExplorer } from "@/components/compliance-explorer";
import { ProofRibbon } from "@/components/proof-ribbon";
export default function Home() {
  return <>
    <Hero />
    <ProofRibbon />
    <InstitutionalTransformation />
    <WhyClocktos />
    <div className="container home-content"><CustomerShowcase /><CampusConnections /><BlackBoxDemo /></div>
    <ComplianceExplorer />
    <TechnologyIntegrations />
    <ImplementationPlan />
    <div className="container"><FaqSection />
    <section className="route-directory" aria-label="Website routes">{Array.from(new Set(routes.map(route => route.group))).map(group => <div key={group}><h2>{group}</h2><ul>{routes.filter(route => route.group === group).map(route => <li key={route.path}><Link href={route.path}>{route.title}</Link></li>)}</ul></div>)}</section>
    </div>
  </>;
}
