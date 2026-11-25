import { ArrowRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { HeroVideo } from "./hero-video";
import styles from "./hero.module.css";

export function Hero() {
  return <section className={styles.hero} aria-labelledby="hero-title">
    <HeroVideo />
    <div className={`${styles.inner} container`}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}><span aria-hidden="true" /> CLOCKTOS EDUCATION ERP | SELF-DRIVEN INSTITUTIONAL INTELLIGENCE</p>
        <h1 id="hero-title">One Institution.<br />One Intelligent<br /><span>Ecosystem.</span></h1>
        <p className={styles.tagline}>From Admission to Alumni.<br />From Data to Decisions.</p>
        <p className={styles.description}>Transform the way your institution operates with Clocktos — an AI-powered, self-driven Education ERP connecting academics, examinations, student lifecycle, accreditation evidence, finance, people, campus services and leadership intelligence in one unified environment.</p>
        <p className={styles.context}>Built around the realities of higher education. Designed to scale across campuses. Configurable for the policies, processes and priorities that make each institution unique.</p>
        <div className={styles.actions}>
          <Link href="/request-demo" className={styles.primary}>Book a 45-minute live demo <span aria-hidden="true"><ArrowUpRightIcon className="ui-icon" aria-hidden="true" /></span></Link>
          <Link href="/platform" className={styles.secondary}>Explore the platform <span aria-hidden="true"><ArrowRightIcon className="ui-icon" aria-hidden="true" /></span></Link>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>See connected workflows, institution-specific use cases and executive dashboards — not merely a feature slideshow.</p>
        <div className={styles.audiences}><span>Universities</span><span>Colleges</span><span>Schools &amp; education groups</span></div>
      </div>
    </div>
  </section>;
}
