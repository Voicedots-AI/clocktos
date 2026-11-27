import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, AcademicCapIcon, UserGroupIcon, ClipboardDocumentCheckIcon, ShieldCheckIcon, BanknotesIcon, BuildingOffice2Icon, SparklesIcon } from "@heroicons/react/24/outline";
import content from "@/content/solutions.json";
import styles from "./solution-page.module.css";

const icons = [UserGroupIcon, AcademicCapIcon, ClipboardDocumentCheckIcon, ShieldCheckIcon, BanknotesIcon, BuildingOffice2Icon, SparklesIcon];
export function SolutionPage({ index }: { index: number }) {
  const page = content.pages[index];
  const Icon = icons[index];
  const sections = page.blocks.filter(block => block.kind === "section");
  const next = content.pages[(index + 1) % content.pages.length];
  return <div className={styles.page} data-variant={index}>
    <section className={styles.hero} aria-labelledby="solution-title">
      <div className="container">
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/solutions">Solutions</Link><span aria-hidden="true">/</span><span>{page.title}</span></nav>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}><p className={styles.eyebrow}>{page.title}</p><h1 id="solution-title">{page.hero}</h1><p className={styles.intro}>{page.intro}</p><Link href="/request-demo" className={styles.primary}>{page.cta}<ArrowUpRightIcon className="ui-icon" aria-hidden="true" /></Link></div>
          <div className={styles.visual} aria-hidden="true">
            <div className={styles.orbit} /><div className={styles.orbitInner} />
            <div className={styles.visualCore}><Icon width={48} height={48} /><span>Clocktos</span></div>
            <div className={styles.visualLabels}>{(sections.length ? sections.map(section => section.title) : page.blocks[0].items?.slice(0, 3).map(item => item.split(':')[0]))?.slice(0, 3).map((title, i) => <div key={title}><span>{String(i + 1).padStart(2, '0')}</span><p>{title}</p></div>)}</div>
          </div>
        </div>
      </div>
    </section>
    <div className={`${styles.content} container`}>
      <aside className={styles.contents} aria-label="On this page"><span className={styles.sectionNumber}>{page.number}</span><h2>{page.title}</h2><nav>{page.blocks.map((block, i) => block.label === "Callout" ? null : <a key={i} href={`#solution-block-${i}`}><span>{String(i + 1).padStart(2, '0')}</span>{block.title || (block.kind === "cards" ? page.title : block.label === "Demo storyboard" ? "Example examination workflow" : block.label)}</a>)}</nav></aside>
      <div className={styles.blocks}>
        {page.blocks.map((block, i) => <section id={`solution-block-${i}`} key={i} className={`${styles.block} ${block.kind === "section" ? styles.editorial : block.kind === "cards" ? styles.cardSection : block.kind === "list" ? styles.listSection : styles.note}`}>
          {block.kind === "section" ? <><span className={styles.blockNumber} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h2>{block.title}</h2><p>{block.text}</p></> : block.kind === "cards" ? <><div className={styles.cards}>{block.items?.map((item, j) => {
            const split = item.indexOf(':');
            return <article key={item}><div className={styles.cardTop}><Icon width={24} height={24} aria-hidden="true" /><span aria-hidden="true">{String(j + 1).padStart(2, '0')}</span></div>{split >= 0 ? <><h3>{item.slice(0, split + 1)}</h3><p>{item.slice(split + 1).trim()}</p></> : <p>{item}</p>}</article>;
          })}</div></> : block.kind === "list" ? <><h2>{block.label === "Demo storyboard" ? "Example examination workflow" : block.label}</h2><ul className={styles.capabilities}>{block.items?.map(item => <li key={item}><ArrowRightIcon className="ui-icon" aria-hidden="true" />{item}</li>)}</ul></> : <>{block.label !== "Callout" && <h2>{block.label === "Demo storyboard" ? "Example examination workflow" : block.label}</h2>}<p>{block.text}</p></>}
        </section>)}
      </div>
    </div>
    <section className={styles.close}><div className="container"><Icon width={32} height={32} aria-hidden="true" /><h2>{page.cta}</h2><Link href="/request-demo" className={styles.primary}>{page.cta}<ArrowUpRightIcon className="ui-icon" aria-hidden="true" /></Link></div></section>
    <nav className={`${styles.related} container`} aria-label="More solutions"><Link href="/solutions">Solutions<ArrowRightIcon className="ui-icon" aria-hidden="true" /></Link><Link href={next.path}>{next.title}<ArrowUpRightIcon className="ui-icon" aria-hidden="true" /></Link></nav>
  </div>;
}

export function SolutionsOverview() {
  return <div className={styles.overview}>
    <section className={`${styles.overviewHero} container`}><p className={styles.eyebrow}>ONE PLATFORM. THE COMPLETE INSTITUTION.</p><h1>Connect what matters.<br /><span>Govern what happens next.</span></h1></section>
    <div className={`${styles.overviewGrid} container`}>{content.pages.map((page, i) => {
      const Icon = icons[i];
      return <Link key={page.path} href={page.path} className={styles.overviewCard}><div><Icon width={28} height={28} aria-hidden="true" /><span>{page.number}</span></div><h2>{page.title}</h2><p>{page.hero}</p><ArrowUpRightIcon className={styles.overviewArrow} width={24} height={24} aria-hidden="true" /></Link>;
    })}</div>
  </div>;
}
