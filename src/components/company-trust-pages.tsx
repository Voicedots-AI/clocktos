import Link from "next/link";
import { AcademicCapIcon, ArrowRightIcon, ArrowUpRightIcon, ShieldCheckIcon, DocumentCheckIcon, UserGroupIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import content from "@/content/company-trust.json";
import { DemoRequestForm } from "./demo-request-form";
import { JourneyRoadmap } from "./journey-roadmap";
import { AlbumGallery } from "./album-gallery";
import styles from "./company-trust-pages.module.css";

const icons = [AcademicCapIcon, ShieldCheckIcon, DocumentCheckIcon, UserGroupIcon, EnvelopeIcon];

function PageNav({ index }: { index: number }) {
  return <nav className={styles.pageNav} aria-label="Company and trust pages"><div className="container">{content.pages.map((page, i) => <Link key={page.number} href={page.path} aria-current={index === i ? "page" : undefined}><span>{page.number}</span>{page.title}</Link>)}</div></nav>;
}

function SourceNotes({ index, labels }: { index: number; labels: string[] }) {
  const blocks = content.pages[index].blocks.filter(block => labels.includes(block.label));
  return blocks.length ? <details className={styles.notes}><summary>Blueprint source notes</summary>{blocks.map(block => <div key={block.label}><h3>{block.label}</h3><p>{block.text}</p></div>)}</details> : null;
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
  const caseStudy = page.blocks.find(block => block.label.startsWith("Case study structure"));

  return <div className={styles.page} data-page={index}>
    <section className={styles.hero}><div className={`container ${styles.heroGrid}`}><div><p className={styles.eyebrow}>CLOCKTOS / {page.number} / {page.title}</p><h1>{page.hero}</h1><p className={styles.intro}>{page.intro}</p></div><div className={styles.heroVisual} aria-hidden="true">{index === 0 ? <><span className={styles.since}>SINCE</span><strong className={styles.year}>1997</strong><span className={styles.yearRule} /><span>Chennai · Tokyo · Education</span></> : index === 2 ? <><span>DISCOVERY</span><div className={styles.processLine}><span>01</span><span>06</span></div><strong>Adoption.<br />With direction.</strong></> : <><Icon width={64} height={64} /><span>{page.number}</span><strong>{index === 1 ? "Access. Privacy. Accountability." : "Evidence behind every story."}</strong></>}</div></div></section>
    <PageNav index={index} />
    <div className={`container ${styles.body}`}>
      {index === 0 && <><div className={styles.aboutSections}>{sections.slice(0, 3).map((section, i) => <section key={section.title}><span className={styles.number}>0{i + 1}</span><h2>{section.title}</h2><p>{section.text}</p></section>)}</div><div className={styles.missionVision}>{sections.slice(3).map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}</div>{values && <section className={styles.values}><h2>{values.label}</h2><ul>{values.text.split(" | ").map(value => <li key={value}>{value}</li>)}</ul></section>}<JourneyRoadmap /><SourceNotes index={0} labels={["Suggested story timeline:"]} /></>}
      {index === 1 && <><div className={styles.securityLayout}><aside><ShieldCheckIcon width={32} height={32} aria-hidden="true" /><h2>Security, Privacy &amp; Governance</h2><nav aria-label="Security topics">{sections.map((section, i) => <a key={section.title} href={`#governance-${i}`}>{section.title}</a>)}</nav></aside><div>{sections.map((section, i) => <section id={`#governance-${i}`.slice(1)} className={styles.governance} key={section.title}><span className={styles.number}>0{i + 1}</span><h2>{section.title}</h2><p>{section.text}</p></section>)}</div></div><SourceNotes index={index} labels={["Security proof blocks [publish only if documented]:"]} /></>}
      {index === 2 && <>{stages && <section><p className={styles.eyebrow}>{stages.label}</p><ol className={styles.stages}>{stages.items?.map((stage, i) => { const separator = stage.indexOf(":"); return <li key={stage}><span className={styles.stepNumber}>0{i + 1}</span><div><h2>{stage.slice(0, separator + 1)}</h2><p>{stage.slice(separator + 1).trim()}</p></div></li>; })}</ol></section>}<div className={styles.supportSections}>{sections.map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}</div>{page.blocks.filter(block => block.label === "Recommended conversion offer:").map(block => <section key={block.label} className={styles.workshop}><h2>{block.label}</h2><p>{block.text}</p><Link href="/request-demo">Plan Your Clocktos Rollout.<ArrowRightIcon width={16} height={16} aria-hidden="true" /></Link></section>)}</>}
      {index === 3 && <div className={styles.storyLayout}><aside className={styles.storyAside}><UserGroupIcon width={32} height={32} aria-hidden="true" /><p className={styles.eyebrow}>CUSTOMER STORIES & TRUST</p><h2>Evidence.<br />In context.</h2><p>Institution-approved stories will appear here when available.</p><Link href="/request-demo">Speak to Our Team About Relevant References.<ArrowUpRightIcon width={20} height={20} aria-hidden="true" /></Link></aside><div>{caseStudy && <section className={styles.caseStudy}><h2>{caseStudy.label}</h2><ol>{caseStudy.items?.map((item, i) => <li key={item}><span>0{i + 1}</span><p>{item}</p></li>)}</ol></section>}{page.blocks.filter(block => block.label === "Proof data to request:").map(block => <section key={block.label} className={styles.proof}><h2>{block.label}</h2><p>{block.text}</p></section>)}</div></div>}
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
    <div className={`container ${styles.contactBody}`}><aside className={styles.contactInfo}><span className={styles.duration}>45<span>MINUTES</span></span><h2>{invitation.label}</h2><p>{invitation.text}</p><a className={styles.email} href={`mailto:${content.demoInbox}`}><EnvelopeIcon width={20} height={20} aria-hidden="true" />{content.demoInbox}</a><SourceNotes index={4} labels={["Existing publicly listed India contact, verify before go-live:"]} /></aside><section id="institutional-demo" className={styles.formPanel}><DemoRequestForm inbox={content.demoInbox} /><SourceNotes index={4} labels={["Suggested form fields:", "Thank-you copy:"]} /></section></div>
  </div>;
}
