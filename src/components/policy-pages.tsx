import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, AcademicCapIcon, ShieldCheckIcon, DocumentChartBarIcon } from "@heroicons/react/24/outline";
import content from "@/content/policy.json";
import { PolicyUpdatesCarousel } from "./policy-updates-carousel";
import styles from "./policy-pages.module.css";

const publicTopics = content.topics.filter(topic => topic.number !== "7.1.9");
const mappingTitle = "Policy-to-product mapping";
const mappingHeaders = ["Policy or framework", "Campus data and processes", "Relevant Clocktos workflows", "Scope and availability"];

const base = "/solutions/higher-education-policy-readiness";
const icons = [AcademicCapIcon, DocumentChartBarIcon, ShieldCheckIcon];
const destinations = [
  { path: base, label: "Policy & Quality Readiness", number: "7.1" },
  { path: `${base}/policy-product-mapping`, label: "Policy-to-product mapping", number: "7.2" },
  { path: `${base}/policy-updates`, label: "Featured policy updates", number: "7.3" },
];

function Navigation({ current }: { current: string }) {
  return <nav className={styles.navigation} aria-label="Policy readiness pages"><div className="container">{destinations.map(item => <Link key={item.path} href={item.path} aria-current={current === item.path ? "page" : undefined}><span>{item.number}</span>{item.label}</Link>)}</div></nav>;
}

function Copy({ paragraphs }: { paragraphs: string[] }) {
  const publicParagraphs = paragraphs.map(paragraph => paragraph
    .replace("Important: Do not claim live ABC/APAAR transfer, automatic APAAR issuance or government integration unless Clocktos can demonstrate credentials, access authorisation and live workflows.", "Important: External exchange depends on authorised integration access and institution-specific configuration.")
    .replace(" Ensure the website content is framework-neutral where NAAC processes are changing; verify current official manuals before implementing any fixed template.", "")
    .replace("Treat capability beyond core academic records as configuration work unless demonstrated.", "Additional workflows depend on institution-specific configuration and feature availability."));
  return <>{publicParagraphs.map((paragraph, index) => {
    const label = ["Clocktos workflow relevance:", "Publish-safe language:", "Important:"].find(prefix => paragraph.startsWith(prefix));
    return <div key={index} className={label === "Clocktos workflow relevance:" ? styles.workflow : label ? styles.sourceNote : styles.prose}>{label ? <><h3>{label === "Publish-safe language:" ? "Workflow support" : label}</h3><p>{paragraph.slice(label.length).trim()}</p></> : <p>{paragraph}</p>}</div>;
  })}</>;
}

function Closing() {
  return <section className={styles.closing}><div className="container"><p>POLICY-ALIGNED CAMPUS WORKFLOWS</p><h2>{content.cta}</h2><Link href="/request-demo">{content.cta}<ArrowUpRightIcon width={20} height={20} aria-hidden="true" /></Link></div></section>;
}

export function PolicyOverview() {
  return <div className={styles.page}>
    <section className={styles.hero}><div className={`container ${styles.heroGrid}`}><div><p className={styles.eyebrow}>ACADEMIC POLICY & REGULATORY READINESS / 7.1</p><h1>{content.hero}</h1></div><div className={styles.heroIntro}>{content.intro.map(text => <p key={text}>{text}</p>)}</div></div></section>
    <Navigation current={base} />
    <div className={`container ${styles.editorial}`}>
      <aside className={styles.contents}><p className={styles.eyebrow}>EXPLORE THE FRAMEWORKS</p><nav aria-label="On this page">{publicTopics.map(topic => <a key={topic.number} href={`#policy-${topic.number.replaceAll('.', '-')}`}><span>{topic.number}</span>{topic.title}</a>)}</nav></aside>
      <div>{publicTopics.map((topic, index) => {
        const Icon = icons[index % icons.length];
        return <section key={topic.number} id={`policy-${topic.number.replaceAll('.', '-')}`} className={styles.chapter}><div className={styles.chapterLabel}><span>{topic.number}</span><Icon width={24} height={24} aria-hidden="true" /></div><h2>{topic.title}</h2><Copy paragraphs={topic.paragraphs} /><Link className={styles.textLink} href={topic.path}>Explore {topic.title}<ArrowRightIcon width={16} height={16} aria-hidden="true" /></Link></section>;
      })}</div>
    </div><Closing />
  </div>;
}

export function PolicyDetail({ index }: { index: number }) {
  const topic = content.topics[index];
  const next = publicTopics[(index + 1) % publicTopics.length];
  const Icon = icons[index % icons.length];
  return <div className={styles.page} data-variant={index % 3}>
    <section className={styles.topicHero}><div className="container"><Link href={base} className={styles.back}>Policy & Quality Readiness</Link><div className={styles.topicHeroGrid}><div><p className={styles.eyebrow}>ACADEMIC POLICY & REGULATORY READINESS / {topic.number}</p><h1>{topic.title}</h1></div><div className={styles.topicMark} aria-hidden="true"><Icon width={64} height={64} /><span>{topic.number}</span></div></div></div></section>
    <Navigation current={base} />
    <div className={`container ${styles.detailBody}`}><aside className={styles.topicRail}><span>{topic.number}</span><p>{topic.title}</p><nav aria-label="Related policy topics">{publicTopics.filter(item => item.number !== topic.number).map(item => <Link key={item.number} href={item.path}>{item.title}</Link>)}</nav></aside><article className={styles.detailCopy}><Copy paragraphs={topic.paragraphs} /></article></div>
    <nav className={`container ${styles.next}`} aria-label="Next policy topic"><span>CONTINUE EXPLORING</span><Link href={next.path}>{next.title}<ArrowRightIcon width={20} height={20} aria-hidden="true" /></Link></nav><Closing />
  </div>;
}

export function PolicyMapping() {
  const path = `${base}/policy-product-mapping`;
  return <div className={styles.page}><section className={styles.mappingHero}><div className="container"><p className={styles.eyebrow}>ACADEMIC POLICY & REGULATORY READINESS / 7.2</p><h1>{mappingTitle}</h1><div className={styles.mappingStrip}>{mappingHeaders.map((header, index) => <span key={header}><b>0{index + 1}</b>{header}</span>)}</div></div></section><Navigation current={path} /><div className={`container ${styles.mappingBody}`}><p className={styles.tableHint}>Policy-to-product reference</p><div className={styles.tableScroll} role="region" aria-label="Policy to product mapping table, scroll horizontally on smaller screens" tabIndex={0}><table className={styles.table}><caption>7.2 {mappingTitle}</caption><thead><tr>{mappingHeaders.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{content.mapping.rows.map(row => <tr key={row[0]}><th scope="row">{row[0]}</th>{row.slice(1).map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody></table></div></div><Closing /></div>;
}

export function PolicyUpdates({ hub = false }: { hub?: boolean }) {
  return <div className={styles.page}><section className={styles.updatesHero}><div className="container"><p className={styles.eyebrow}>ACADEMIC POLICY & REGULATORY READINESS / 7.3</p><h1>{hub ? "Higher-Education Policy Hub" : "Featured policy updates"}</h1></div></section><Navigation current={`${base}/policy-updates`} /><div className={`container ${styles.updatesBody}`}><PolicyUpdatesCarousel /><div className={styles.topicIndex}>{publicTopics.map(topic => <Link href={topic.path} key={topic.number}><span>{topic.number}</span><h2>{topic.title}</h2><ArrowUpRightIcon width={20} height={20} aria-hidden="true" /></Link>)}</div></div><Closing /></div>;
}
