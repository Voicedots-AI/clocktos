import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import customers from "@/content/customers.json";
import styles from "./customer-showcase.module.css";

export function CustomerShowcase() {
  return (
    <section id="customers" className={styles.section} aria-labelledby="customers-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}><span aria-hidden="true" /> Our customer community</p>
        <h2 id="customers-title">Great institutions.<br />One connected<br /><span>community.</span></h2>
        <p className={styles.description}>Supporting the people who make education happen. Across classrooms, campuses, and everything in between.</p>
        <div className={styles.institutions}>
          <p><strong>Colleges &amp; universities</strong><span>Connected academics and administration</span></p>
          <p><strong>Schools &amp; education groups</strong><span>A shared foundation for every campus</span></p>
        </div>
        <Link href="/trust/customer-stories" className={styles.link}>Discover our customer community <span aria-hidden="true"><ArrowUpRightIcon className="ui-icon" aria-hidden="true" /></span></Link>
        <label className={styles.pause}>
          <input type="checkbox" aria-controls="customer-logo-wall" />
          <span>Pause logo animation</span>
        </label>
      </div>
      <div id="customer-logo-wall" className={styles.wall} aria-label="Clocktos customer institutions">
        {[0, 1, 2, 3].map(column => (
          <div key={column} className={styles.column}>
            <div className={styles.track}>
              {[false, true].map(duplicate => (
                <ul key={String(duplicate)} className={duplicate ? styles.duplicate : styles.logos} aria-hidden={duplicate || undefined}>
                  {customers.slice(column * 4, column * 4 + 4).map(customer => (
                    <li key={customer.logo} className={styles.card}>
                      <Image src={customer.logo} alt={duplicate ? "" : customer.name} width={160} height={110} unoptimized />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
