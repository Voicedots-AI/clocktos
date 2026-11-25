import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import customers from "@/content/customers.json";
import styles from "./customer-showcase.module.css";

export function CustomerShowcase() {
  return (
    <section id="customers" className={styles.section} aria-labelledby="customers-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}><span aria-hidden="true" /> A long-term commitment to educational technology</p>
        <h2 id="customers-title">A technology journey<br /><span>that began in 1997.</span></h2>
        <p className={styles.description}>Clocktos traces its development journey to Chennai in 1997 and its international software activity to Japan from 2001. Its product history includes ERP implementation, mobile services, geo-enabled attendance, academic reporting, AI-assisted analytics and self-driven ERP workflows.</p>
        <div className={styles.actions}>
          <Link href="/company/about" className={styles.link}>Meet Clocktos <ArrowUpRightIcon className="ui-icon" width={16} height={16} aria-hidden="true" /></Link>
          <Link href="/trust/customer-stories" className={styles.link}>See Customer Stories <ArrowUpRightIcon className="ui-icon" width={16} height={16} aria-hidden="true" /></Link>
        </div>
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
