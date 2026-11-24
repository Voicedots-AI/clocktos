import { ArrowRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { HeroVideo } from "./hero-video";
import styles from "./hero.module.css";

export function Hero() {
  return <section className={styles.hero} aria-labelledby="hero-title">
    <HeroVideo />
    <div className={`${styles.inner} container`}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}><span aria-hidden="true" /> Clocktos Education ERP</p>
        <h1 id="hero-title">One Institution.<br />One Intelligent<br /><span>Ecosystem.</span></h1>
        <p className={styles.tagline}>From Admission to Alumni.<br />From Data to Decisions.</p>
        <p className={styles.description}>Connect academics, administration, and campus life with one intelligent Education ERP. Give every team the clarity to move your institution forward.</p>
        <div className={styles.actions}>
          <Link href="/request-demo" className={styles.primary}>Book a 45-minute live demo <span aria-hidden="true"><ArrowUpRightIcon className="ui-icon" aria-hidden="true" /></span></Link>
          <Link href="/platform" className={styles.secondary}>Explore the platform <span aria-hidden="true"><ArrowRightIcon className="ui-icon" aria-hidden="true" /></span></Link>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>Built for the people<br /><strong>who make education happen.</strong></p>
        <div className={styles.audiences}><span>Universities</span><span>Colleges</span><span>Schools &amp; education groups</span></div>
      </div>
    </div>
  </section>;
}
