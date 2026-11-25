import { UserGroupIcon, ArrowsRightLeftIcon, BellAlertIcon, Squares2X2Icon } from "@heroicons/react/24/outline";
import styles from "./institutional-transformation.module.css";

const features = [
  { title: "One connected student lifecycle", icon: UserGroupIcon },
  { title: "Cross-department information flow", icon: ArrowsRightLeftIcon },
  { title: "Configurable approvals and alerts", icon: BellAlertIcon },
  { title: "Institution-wide, role-based dashboards", icon: Squares2X2Icon },
];

export function InstitutionalTransformation() {
  return <section id="institutional-transformation" className={styles.section} aria-labelledby="transformation-title">
    <div className="container">
      <div className={styles.eyebrow}><span className={styles.rule} aria-hidden="true" /><p>EDUCATION IS COMPLEX. CAMPUS OPERATIONS SHOULD NOT BE FRAGMENTED.</p></div>
      <h2 id="transformation-title">Every campus has data.<br /><span>Leading institutions need<br className={styles.desktopBreak} /> connected intelligence.</span></h2>
      <div className={styles.story}>
        <p className={styles.fragmented}>Student information lives in one system. Examinations in another. Financial records in spreadsheets. Regulatory evidence is reconstructed at the last moment. Tasks depend on repeated calls and manual follow-up.</p>
        <div className={styles.connected}><p>Clocktos brings these moving parts together so institutional teams can work from connected records, configured workflows, timely alerts and decision-ready views. Faculty focus more on teaching. Administrators spend less time locating information. Leadership gains the operational clarity to act earlier.</p></div>
      </div>
      <ul className={styles.features} aria-label="Feature highlights">{features.map(({ title, icon: Icon }, i) => <li key={title}><div className={styles.featureTop}><Icon width={24} height={24} aria-hidden="true" /><span aria-hidden="true">0{i + 1}</span></div><h3>{title}</h3></li>)}</ul>
    </div>
  </section>;
}
