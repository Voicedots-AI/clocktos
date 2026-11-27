import Link from "next/link";
import { AcademicCapIcon, ArrowUpRightIcon, BeakerIcon, BuildingLibraryIcon, BuildingOffice2Icon } from "@heroicons/react/24/outline";
import content from "@/content/institutions.json";
import styles from "./institutions-overview.module.css";

const icons = [BuildingLibraryIcon, AcademicCapIcon, BeakerIcon, BuildingOffice2Icon];
const summaries = [
  "Connect central oversight with campus-level responsibilities across academics, administration and institutional reporting.",
  "Bring institution-approved curricula, examinations, IQAC activity and student lifecycle workflows together.",
  "Support distinct programme structures, specialised resources and institution-specific reporting requirements.",
  "Connect admissions, classrooms, campus services and parent communication across your school or education group.",
];
const focus = [
  ["Multi-campus coordination", "Academic regulations", "Governance"],
  ["Curricula & credits", "Examinations", "Quality assurance"],
  ["Programme-specific workflows", "Resources", "Reporting"],
  ["Student records", "Fees & transport", "Parent communication"],
];

export function InstitutionsOverview() {
  return <div className={styles.page}>
    <header className={styles.hero}><div className={`container ${styles.heroGrid}`}>
      <div><p className={styles.eyebrow}>CLOCKTOS / INSTITUTIONS</p><h1>Different institutions.<br /><span>One connected foundation.</span></h1></div>
      <div className={styles.intro}><p>Every institution has its own academic structure, responsibilities and priorities. Explore how Clocktos fits yours.</p><a href="#institution-types" className={styles.explore}>Find your institution type<ArrowUpRightIcon width={16} height={16} aria-hidden="true" /></a></div>
    </div></header>
    <section id="institution-types" className={`container ${styles.directory}`} aria-labelledby="institutions-directory-title">
      <div className={styles.directoryHeading}><h2 id="institutions-directory-title">Built around your institution.</h2><span>04 INSTITUTION TYPES</span></div>
      {content.pages.map((page, index) => { const Icon = icons[index]; return <Link key={page.path} href={page.path} className={styles.row}>
        <span className={styles.number} aria-hidden="true">0{index + 1}</span>
        <div className={styles.identity}><span className={styles.icon}><Icon width={24} height={24} aria-hidden="true" /></span><h3>{page.title}</h3></div>
        <div className={styles.copy}><p>{summaries[index]}</p><ul aria-label="Key areas">{focus[index].map(item => <li key={item}>{item}</li>)}</ul></div>
        <span className={styles.arrow}><ArrowUpRightIcon width={20} height={20} aria-hidden="true" /></span>
      </Link>; })}
    </section>
    <section className={`container ${styles.conversation}`}><div><p className={styles.eyebrow}>YOUR CAMPUS. YOUR CONTEXT.</p><h2>Let’s start with your priorities.</h2><p>Discuss your institutional structure, current systems and the workflows you want to connect.</p></div><Link href="/request-demo">Book a 45-minute live demo<ArrowUpRightIcon className="ui-icon" width={16} height={16} aria-hidden="true" /></Link></section>
  </div>;
}
