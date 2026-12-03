import { ArrowRightIcon, ArrowUpRightIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { HeroVideo } from "./hero-video";
import styles from "./hero.module.css";

export function Hero() {
  return <section className={styles.hero} aria-labelledby="hero-title">
    <HeroVideo />
    <svg className={styles.geometry} viewBox="0 0 420 800" preserveAspectRatio="xMinYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="hero-scientific-grid" width="70" height="70" patternUnits="userSpaceOnUse"><path d="M70 0H0V70" fill="none" stroke="var(--brochure-paper)" strokeWidth=".6" opacity=".24" /></pattern>
        <pattern id="hero-brochure-dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.5" fill="var(--brochure-indigo)" /></pattern>
      </defs>
      <rect width="420" height="800" fill="url(#hero-scientific-grid)" />
      <g className={styles.tiles}>
        <path d="M0 0H140V140H0Z" fill="var(--brochure-cyan)" opacity=".38" />
        <path d="M140 0H280V140H140Z" fill="var(--brochure-violet)" opacity=".7" />
        <path d="M160 0L190 54L220 0L250 54L280 0Z" fill="var(--brochure-purple)" />
        <path d="M192 57L220 8L248 57L220 106Z" fill="var(--brochure-paper)" opacity=".7" />
        <circle cx="350" cy="70" r="28" fill="var(--brochure-paper)" opacity=".3" />
        <path d="M0 140H140V280H0Z" fill="var(--brochure-cyan)" opacity=".25" />
        <path d="M140 140H280V210H140Z" fill="var(--brochure-cyan)" opacity=".6" />
        <path d="M210 210H350V280H210Z" fill="var(--brochure-purple)" opacity=".65" />
        <path d="M0 420H140L0 560Z" fill="var(--brochure-cyan)" opacity=".45" />
        <path d="M140 560L210 420L280 560Z" fill="var(--brochure-violet)" opacity=".55" />
        <path d="M0 700H140V800H0Z" fill="url(#hero-brochure-dots)" />
        <path d="M280 560H420V700H280Z" fill="url(#hero-brochure-dots)" />
      </g>
      <g className={styles.roundels} fill="none" stroke="var(--brochure-cyan)">
        <circle cx="0" cy="350" r="115" strokeWidth="28" opacity=".35" />
        <circle cx="0" cy="350" r="78" strokeWidth="1" opacity=".6" />
        <circle cx="280" cy="350" r="55" strokeWidth="1" opacity=".6" />
        <path d="M225 350H335M280 295V405M241 311L319 389M241 389L319 311" strokeWidth=".6" opacity=".4" />
        <circle cx="140" cy="665" r="70" stroke="var(--brochure-indigo)" strokeWidth="24" opacity=".35" />
        <circle cx="140" cy="665" r="91" strokeWidth=".7" opacity=".5" />
      </g>
      <g fill="var(--brochure-cyan)"><circle cx="140" cy="280" r="3" /><circle cx="280" cy="420" r="3" /><circle cx="350" cy="560" r="3" /></g>
    </svg>
    <div className={`${styles.inner} container`}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}><span aria-hidden="true" /> India&apos;s Most Trusted</p>
        <h1 id="hero-title"><span className={styles.headlineLine}>Entry To Exit</span><span className={styles.headlineLine}>AI-Driven ERP</span></h1>
        <p className={styles.tagline}>Exclusively For Educational Institutions</p>
        <ul className={styles.features}>
          {["Started in 1997", "Focus on Research, Development and Implementation of Educational ERP", "Product Inspro Plus Version 7.9 (19th Version)", "21 Extensive Modules with 900 reports", "Installed on more than 600 Educational Institutions", "Started Office in Tokyo in 2001 & working with Mobile Companies also"].map(point => <li key={point}><CheckCircleIcon width={20} height={20} aria-hidden="true" /><span>{point}</span></li>)}
        </ul>
        <div className={styles.actions}>
          <Link href="/request-demo" className={styles.primary}>Book a 45-minute live demo <span aria-hidden="true"><ArrowUpRightIcon className="ui-icon" aria-hidden="true" /></span></Link>
          <Link href="/platform" className={styles.secondary}>Explore the platform <span aria-hidden="true"><ArrowRightIcon className="ui-icon" aria-hidden="true" /></span></Link>
        </div>
        <p className={styles.reassurance}>See connected workflows, institution-specific use cases and executive dashboards — not merely a feature slideshow.</p>
      </div>
      <div className={styles.bottom}>
        <p>Built around the realities of higher education. Designed to scale across campuses. Configurable for the policies, processes and priorities that make each institution unique.</p>
        <div className={styles.audiences}><span>Universities</span><span>Colleges</span><span>Schools &amp; education groups</span></div>
      </div>
    </div>
  </section>;
}
