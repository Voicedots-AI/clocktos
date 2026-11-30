import Link from "next/link";
import { AcademicCapIcon, ArrowRightIcon, ArrowUpRightIcon, ShieldCheckIcon, DocumentCheckIcon, UserGroupIcon, EnvelopeIcon, ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";
import content from "@/content/company-trust.json";
import { DemoRequestForm } from "./demo-request-form";
import { enquiryInbox, whatsappNumber, whatsappEnquiryHref } from "@/lib/demo-request";
import { JourneyRoadmap } from "./journey-roadmap";
import { AlbumGallery } from "./album-gallery";
import styles from "./company-trust-pages.module.css";

const icons = [AcademicCapIcon, ShieldCheckIcon, DocumentCheckIcon, UserGroupIcon, EnvelopeIcon];

function PageNav({ index }: { index: number }) {
  return <nav className={styles.pageNav} aria-label="Company and trust pages"><div className="container">{content.pages.map((page, i) => <Link key={page.number} href={page.path} aria-current={index === i ? "page" : undefined}><span>{page.number}</span>{page.title}</Link>)}</div></nav>;
}

function Closing({ index }: { index: number }) {
  const cta = content.pages[index].blocks.find(block => block.label === "CTA:")!.text;
  return <section className={styles.closing}><div className="container"><h2>{cta}</h2><Link href={index === 4 ? "#institutional-demo" : "/request-demo"}>{cta}<ArrowUpRightIcon width={20} height={20} aria-hidden="true" /></Link></div></section>;
}

export function CompanyTrustPage({ index }: { index: number }) {
  const page = content.pages[index];
  const Icon = icons[index];
  const sections = page.blocks.filter(block => block.label === "Section:");
  const values = page.blocks.find(block => block.label === "Values:");
  const stages = page.blocks.find(block => block.label === "Implementation stages:");

  return <div className={styles.page} data-page={index}>
    <section className={styles.hero}><div className={`container ${styles.heroGrid}`}><div><p className={styles.eyebrow}>CLOCKTOS / {page.number} / {page.title}</p><h1>{page.hero}</h1><p className={styles.intro}>{index === 3 ? "Speak to our team about institutional references relevant to your campus." : page.intro}</p></div><div className={styles.heroVisual} aria-hidden="true">{index === 0 ? <><span className={styles.since}>SINCE</span><strong className={styles.year}>1997</strong><span className={styles.yearRule} /><span>Chennai · Tokyo · Education</span></> : index === 2 ? <><span>DISCOVERY</span><div className={styles.processLine}><span>01</span><span>06</span></div><strong>Adoption.<br />With direction.</strong></> : <><Icon width={64} height={64} /><span>{page.number}</span><strong>{index === 1 ? "Access. Privacy. Accountability." : "Evidence behind every story."}</strong></>}</div></div></section>
    <PageNav index={index} />
    <div className={`container ${styles.body}`}>
      {index === 0 && <><div className={styles.aboutSections}>{sections.slice(0, 3).map((section, i) => <section key={section.title}><span className={styles.number}>0{i + 1}</span><h2>{section.title}</h2><p>{section.text}</p></section>)}</div><div className={styles.missionVision}>{sections.slice(3).map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}</div>{values && <section className={styles.values}><h2>{values.label}</h2><ul>{values.text.split(" | ").map(value => <li key={value}>{value}</li>)}</ul></section>}<JourneyRoadmap /></>}
      {index === 1 && <><div className={styles.securityLayout}><aside><ShieldCheckIcon width={32} height={32} aria-hidden="true" /><h2>Security, Privacy &amp; Governance</h2><nav aria-label="Security topics">{sections.map((section, i) => <a key={section.title} href={`#governance-${i}`}>{section.title}</a>)}</nav></aside><div>{sections.map((section, i) => <section id={`#governance-${i}`.slice(1)} className={styles.governance} key={section.title}><span className={styles.number}>0{i + 1}</span><h2>{section.title}</h2><p>{section.text}</p></section>)}</div></div></>}
      {index === 2 && <>{stages && <section><p className={styles.eyebrow}>{stages.label}</p><ol className={styles.stages}>{stages.items?.map((stage, i) => { const separator = stage.indexOf(":"); return <li key={stage}><span className={styles.stepNumber}>0{i + 1}</span><div><h2>{stage.slice(0, separator + 1)}</h2><p>{stage.slice(separator + 1).trim()}</p></div></li>; })}</ol></section>}<div className={styles.supportSections}>{sections.map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}</div>{page.blocks.filter(block => block.label === "Recommended conversion offer:").map(block => <section key={block.label} className={styles.workshop}><h2>Implementation workshop</h2><p>Book a scoped implementation workshop for groups, universities or projects involving several integrations.</p><Link href="/request-demo">Plan Your Clocktos Rollout.<ArrowRightIcon width={16} height={16} aria-hidden="true" /></Link></section>)}</>}
      {index === 3 && <section className={styles.storyAside}><UserGroupIcon width={32} height={32} aria-hidden="true" /><p className={styles.eyebrow}>CUSTOMER STORIES & TRUST</p><h2>Institutional references.</h2><p>Discuss your campus priorities with our team and ask about relevant institutional references.</p><Link href="/request-demo">Speak to Our Team About Relevant References.<ArrowUpRightIcon width={20} height={20} aria-hidden="true" /></Link></section>}
    </div>
    {index === 0 && <AlbumGallery />}
    <Closing index={index} />
  </div>;
}

export function ContactDemoPage({ demo = false }: { demo?: boolean }) {
  const page = content.pages[4];
  const invitation = page.blocks.find(block => block.label === "Demo invitation:")!;
  return <div className={styles.page} data-contact={demo ? "demo" : "contact"}>
    <section className={styles.contactHero}><div className="container"><p className={styles.eyebrow}>CLOCKTOS / 8.5 / {demo ? "BOOK A DEMO" : "CONTACT"}</p><h1>{page.hero}</h1><p>{page.intro}</p></div></section><PageNav index={4} />
    <div className={`container ${styles.contactBody}`}><aside className={styles.contactInfo}><span className={styles.duration}>45<span>MINUTES</span></span><h2>Your 45-minute demonstration</h2><p>{invitation.text}</p><a className={styles.email} href={`mailto:${enquiryInbox}`}><EnvelopeIcon width={20} height={20} aria-hidden="true" />{enquiryInbox}</a><a className={styles.whatsapp} href={whatsappEnquiryHref} target="_blank" rel="noopener noreferrer" aria-label={`Enquire on WhatsApp at ${whatsappNumber} (opens in a new tab)`}><ChatBubbleLeftRightIcon width={20} height={20} aria-hidden="true" /><span>WhatsApp<small>{whatsappNumber}</small></span><ArrowUpRightIcon width={16} height={16} aria-hidden="true" /></a></aside><section id="institutional-demo" className={styles.formPanel}><DemoRequestForm formName={demo ? "Demo request" : "Contact enquiry"} /></section></div>
  </div>;
}
