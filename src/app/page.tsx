import Link from "next/link";
import routes from "@/content/routes.json";
import { CustomerShowcase } from "@/components/customer-showcase";
import { Hero } from "@/components/hero";
import { FaqSection } from "@/components/faq-section";
export default function Home() {
  return <>
    <Hero />
    <div className="container home-content"><CustomerShowcase /><FaqSection />
    <section className="route-directory" aria-label="Website routes">{Array.from(new Set(routes.map(route => route.group))).map(group => <div key={group}><h2>{group}</h2><ul>{routes.filter(route => route.group === group).map(route => <li key={route.path}><Link href={route.path}>{route.title}</Link></li>)}</ul></div>)}</section>
    </div>
  </>;
}
