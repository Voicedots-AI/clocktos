import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, AcademicCapIcon, ShieldCheckIcon, DocumentChartBarIcon } from "@heroicons/react/24/outline";
import content from "@/content/policy.json";
import { PolicyUpdatesCarousel } from "./policy-updates-carousel";
import styles from "./policy-pages.module.css";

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
  return <>{paragraphs.map((paragraph, index) => {
    const label = ["Clocktos workflow relevance:", "Publish-safe language:", "Important:"].find(prefix => paragraph.startsWith(prefix));
    return <div key={index} className={label === "Clocktos workflow relevance:" ? styles.workflow : label ? styles.sourceNote : styles.prose}>{label ? <><h3>{label}</h3><p>{paragraph.slice(label.length).trim()}</p></> : <p>{paragraph}</p>}</div>;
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
      <aside className={styles.contents}><p className={styles.eyebrow}>EXPLORE THE FRAMEWORKS</p><nav aria-label="On this page">{content.topics.map(topic => <a key={topic.number} href={`#policy-${topic.number.replaceAll('.', '-')}`}><span>{topic.number}</span>{topic.title}</a>)}</nav><small>Source copy: November 2026 blueprint, pages 16–19.</small></aside>
      <div>{content.topics.map((topic, index) => {
        const Icon = icons[index % icons.length];
        return <section key={topic.number} id={`policy-${topic.number.replaceAll('.', '-')}`} className={styles.chapter}><div className={styles.chapterLabel}><span>{topic.number}</span><Icon width={24} height={24} aria-hidden="true" /></div><h2>{topic.title}</h2><Copy paragraphs={topic.paragraphs} /><Link className={styles.textLink} href={topic.path}>Explore {topic.title}<ArrowRightIcon width={16} height={16} aria-hidden="true" /></Link></section>;
      })}</div>
    </div><Closing />
  </div>;
}

export function PolicyDetail({ index }: { index: number }) {
  const topic = content.topics[index];
  const next = content.topics[(index + 1) % content.topics.length];
  const Icon = icons[index % icons.length];
  return <div className={styles.page} data-variant={index % 3}>
    <section className={styles.topicHero}><div className="container"><Link href={base} className={styles.back}>Policy & Quality Readiness</Link><div className={styles.topicHeroGrid}><div><p className={styles.eyebrow}>ACADEMIC POLICY & REGULATORY READINESS / {topic.number}</p><h1>{topic.title}</h1></div><div className={styles.topicMark} aria-hidden="true"><Icon width={64} height={64} /><span>{topic.number}</span></div></div></div></section>
    <Navigation current={base} />
    <div className={`container ${styles.detailBody}`}><aside className={styles.topicRail}><span>{topic.number}</span><p>{topic.title}</p><small>Blueprint source copy<br />November 2026</small><nav aria-label="Related policy topics">{content.topics.filter(item => item.number !== topic.number).map(item => <Link key={item.number} href={item.path}>{item.title}</Link>)}</nav></aside><article className={styles.detailCopy}><Copy paragraphs={topic.paragraphs} />{index === 8 && <dl className={styles.record}>{["Policy", "Last reviewed", "Official source", "Operational implication", "Clocktos feature group", "Last product verification"].map(field => <div key={field}><dt>{field}</dt><dd>{field === "Policy" ? content.title : "Not recorded"}</dd></div>)}</dl>}</article></div>
    <nav className={`container ${styles.next}`} aria-label="Next policy topic"><span>CONTINUE EXPLORING</span><Link href={next.path}>{next.title}<ArrowRightIcon width={20} height={20} aria-hidden="true" /></Link></nav><Closing />
  </div>;
}

export function PolicyMapping() {
  const path = `${base}/policy-product-mapping`;
  return <div className={styles.page}><section className={styles.mappingHero}><div className="container"><p className={styles.eyebrow}>ACADEMIC POLICY & REGULATORY READINESS / 7.2</p><h1>{content.mapping.title}</h1><div className={styles.mappingStrip}>{content.mapping.headers.map((header, index) => <span key={header}><b>0{index + 1}</b>{header}</span>)}</div></div></section><Navigation current={path} /><div className={`container ${styles.mappingBody}`}><p className={styles.tableHint}>Policy-to-product reference · Blueprint, November 2026</p><div className={styles.tableScroll} role="region" aria-label="Policy to product mapping table, scroll horizontally on smaller screens" tabIndex={0}><table className={styles.table}><caption>7.2 {content.mapping.title}</caption><thead><tr>{content.mapping.headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{content.mapping.rows.map(row => <tr key={row[0]}><th scope="row">{row[0]}</th>{row.slice(1).map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody></table></div></div><Closing /></div>;
}

export function PolicyUpdates({ hub = false }: { hub?: boolean }) {
  return <div className={styles.page}><section className={styles.updatesHero}><div className="container"><p className={styles.eyebrow}>ACADEMIC POLICY & REGULATORY READINESS / 7.3</p><h1>{hub ? "Higher-Education Policy Hub" : content.updates.title}</h1></div></section><Navigation current={`${base}/policy-updates`} /><div className={`container ${styles.updatesBody}`}><PolicyUpdatesCarousel /><div className={styles.topicIndex}>{content.topics.map(topic => <Link href={topic.path} key={topic.number}><span>{topic.number}</span><h2>{topic.title}</h2><ArrowUpRightIcon width={20} height={20} aria-hidden="true" /></Link>)}</div></div><Closing /></div>;
}
