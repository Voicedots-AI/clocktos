import { AcademicCapIcon, BellAlertIcon, UserGroupIcon, AdjustmentsHorizontalIcon, CloudIcon, BuildingOffice2Icon } from "@heroicons/react/24/outline";
import styles from "./why-clocktos.module.css";

const reasons = [
  { title: "Education-native by design.", text: "From curriculum rules and credit patterns to outcome mapping, examinations, staff workload and parent engagement, Clocktos reflects the structure of educational institutions rather than forcing them into generic business software.", icon: AcademicCapIcon },
  { title: "Self-driven oversight.", text: "Black Box Controllers watch configured operational thresholds and exceptions, notify responsible teams and help leaders follow actions through to resolution.", icon: BellAlertIcon },
  { title: "One campus. Multiple perspectives.", text: "A registrar, principal, controller of examinations, faculty member and parent each see information relevant to their role without creating disconnected databases.", icon: UserGroupIcon },
  { title: "Policy-ready foundations.", text: "Configure academic rules, credit pathways, outcome evidence and institutional reports to respond to current university requirements and changing national frameworks.", icon: AdjustmentsHorizontalIcon },
  { title: "Deployment flexibility.", text: "Choose cloud, on-premises or hybrid models according to the institution's infrastructure, policies and service arrangements.", icon: CloudIcon },
  { title: "Implementation with context.", text: "Clocktos draws on a software-development journey beginning in 1997, with documented experience in education ERP, customisation, data onboarding and support.", icon: BuildingOffice2Icon },
];

export function WhyClocktos() {
  return <section id="why-clocktos" className={styles.section} aria-labelledby="why-clocktos-title">
    <div className={`${styles.layout} container`}>
      <div className={styles.intro}><p className={styles.eyebrow}>WHY CLOCKTOS / MORE THAN A RECORD-KEEPING ERP</p><h2 id="why-clocktos-title">Built to make institutional management <span>more intelligent and accountable.</span></h2><div className={styles.signature} aria-hidden="true"><span /><span /><span /><span /><span /><span /></div></div>
      <div className={styles.reasons}>{reasons.map(({ title, text, icon: Icon }, index) => <article key={title} className={styles.reason}><div className={styles.icon}><Icon width={24} height={24} aria-hidden="true" /></div><div className={styles.copy}><h3>{title}</h3><p>{text}</p></div><span className={styles.index} aria-hidden="true">0{index + 1}</span></article>)}</div>
    </div>
  </section>;
}
