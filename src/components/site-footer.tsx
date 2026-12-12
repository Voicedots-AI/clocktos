import { ContactDetails } from "./contact-details";
import { ArrowRightIcon, ArrowUpIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import styles from "./site-footer.module.css";

const navigation = [
  { title: "Platform", links: [
    ["Platform overview", "/platform"],
    ["Self-driven ERP", "/platform/self-driven-erp"],
    ["AI & intelligence", "/platform/ai-intelligence"],
    ["Mobile experience", "/platform/mobile-experience"],
    ["Integrations & deployment", "/platform/integrations-deployment"],
  ] },
  { title: "Solutions", links: [
    ["Admissions & student lifecycle", "/solutions/admissions-student-lifecycle"],
    ["Academics & credits", "/solutions/academic-nep-credit-management"],
    ["Examinations & outcomes", "/solutions/examinations-outcome-intelligence"],
    ["Finance & HR", "/solutions/finance-hr-governance"],
    ["Campus operations", "/solutions/campus-operations"],
  ] },
  { title: "Explore Clocktos", links: [
    ["About us", "/company/about"],
    ["Customer stories", "/trust/customer-stories"],
    ["Implementation & support", "/trust/implementation-support"],
    ["Insights", "/insights"],
    ["Frequently asked questions", "/trust/faqs"],
  ] },
];

export function SiteFooter() {
  return <>
    <section id="final-cta" className={styles.invitation} aria-labelledby="final-cta-title">
      <div className="container">
        <div className={styles.invitationInner}>
          <h2 id="final-cta-title">Your next institutional breakthrough starts with one connected conversation.</h2>
          <p className={styles.intro}>See how Clocktos can connect your academic, operational and governance priorities in an interactive demonstration tailored to your institution.</p>
          <Link href="/request-demo" className={styles.demo}>Schedule a 45-Minute Live Demo</Link>
          <Link href="/contact" className={styles.specialist}>Talk to an ERP Specialist</Link>
          <p className={styles.reassurance}>No obligation. Institution-focused demonstration. Detailed implementation discussion available.</p>
        </div>
      </div>
    </section>
    <footer id="site-footer" className={styles.footer}>
    <div className="container">
      <div className={styles.main}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo} aria-label="Clocktos home">
            <Image src="/brand/clocktos-logo.png" alt="Clocktos" width={706} height={287} />
          </Link>
          <p className={styles.promise}>One Institution.<br /><strong>One Intelligent Ecosystem.</strong></p>
          <p className={styles.description}>Connected education ERP for the people, processes, and possibilities of your institution.</p>
          <ContactDetails />
          <Link href="/contact" className={styles.contact}>Let’s talk about your campus <span aria-hidden="true"><ArrowRightIcon className="ui-icon" aria-hidden="true" /></span></Link>
        </div>
        <nav aria-label="Footer navigation" className={styles.navigation}>
          {navigation.map(group => <div key={group.title}>
            <h3>{group.title}</h3>
            <ul>{group.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </div>)}
        </nav>
      </div>
      <div className={styles.bottom}>
        <p>© 2026 Clocktos Infotech. All rights reserved.</p>
        <div><Link href="/trust/security-governance">Security &amp; governance</Link><Link href="/contact">Contact</Link><a href="#" className={styles.top}>Back to top <span aria-hidden="true"><ArrowUpIcon className="ui-icon" aria-hidden="true" /></span></a></div>
      </div>
    </div>
  </footer>
  </>;
}
