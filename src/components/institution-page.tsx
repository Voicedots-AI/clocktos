import Link from "next/link";
import { AcademicCapIcon, ArrowUpRightIcon, BuildingLibraryIcon, BuildingOffice2Icon, CheckIcon, BeakerIcon, BookOpenIcon, UserGroupIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import content from "@/content/institutions.json";
import styles from "./institution-page.module.css";

const icons = [BuildingLibraryIcon, AcademicCapIcon, BeakerIcon, BookOpenIcon];
const schoolAreas = ["Student admissions", "Schedules", "Attendance", "Marks", "Fee management", "Transport", "Parents' alerts", "School events", "Staffing", "Mobile communication"];

function UniversityNetwork() {
  return <div className={styles.network} aria-label="Illustration of connected university campuses">
    <svg viewBox="0 0 500 460" aria-hidden="true"><circle cx="250" cy="230" r="175" /><circle cx="250" cy="230" r="115" /><path d="M250 230L110 100M250 230L390 100M250 230L110 350M250 230L390 350" /></svg>
    <div className={styles.networkCore}><BuildingLibraryIcon width={36} height={36} aria-hidden="true" /><strong>One university</strong><span>Central oversight</span></div>
    {["Campus 01", "Campus 02", "Campus 03", "Campus 04"].map((campus, i) => <div className={styles.campus} key={campus} data-campus={i}><BuildingOffice2Icon width={24} height={24} aria-hidden="true" /><span>{campus}</span></div>)}
    <p className={styles.visualCaption}>Central oversight. Delegated responsibilities.</p>
  </div>;
}

function CollegeLedger() {
  return <div className={styles.ledger} aria-label="Illustration of connected college priorities"><div className={styles.ledgerTop}><AcademicCapIcon width={28} height={28} aria-hidden="true" /><span>THE ACADEMIC FRAMEWORK</span></div>{["Curricula", "Examinations", "IQAC activity", "Student lifecycle"].map((label, i) => <div className={styles.ledgerRow} key={label}><span>0{i+1}</span><strong>{label}</strong><CheckIcon width={20} height={20} aria-hidden="true" /></div>)}<p>Institution-approved. Institution-led.</p></div>;
}

function ProgrammeGrid() {
  const programmes = [[BeakerIcon, "Engineering"], [BuildingOffice2Icon, "Management"], [ShieldCheckIcon, "Health sciences"], [BookOpenIcon, "Arts and science"]] as const;
  return <div className={styles.programmes}><span className={styles.visualEyebrow}>DIFFERENT PROGRAMMES. SHARED FOUNDATION.</span><div>{programmes.map(([Icon, title], i) => <div key={title}><span>0{i+1}</span><Icon width={32} height={32} aria-hidden="true" /><strong>{title}</strong></div>)}</div><footer><span />Clocktos<span>Configurable by design</span></footer></div>;
}

function SchoolScene() {
  return <div className={styles.schoolScene} role="img" aria-label="Illustration of a school connecting classrooms and families"><svg viewBox="0 0 600 420" aria-hidden="true"><circle cx="470" cy="85" r="45" fill="#fff" /><path d="M0 350Q180 280 320 345T600 320V420H0Z" fill="#c8eaf0" /><path d="M220 420L270 315H330L385 420" fill="#fff" /><rect x="140" y="180" width="320" height="160" rx="6" fill="#fff" /><path d="M115 185L300 80L485 185Z" fill="#1a2ea7" /><rect x="260" y="215" width="80" height="125" rx="40" fill="#1a2ea7" />{[175,215,365,405].map(x => <g key={x}><rect x={x} y="215" width="25" height="35" rx="3" fill="#22bcd4" /><rect x={x} y="275" width="25" height="35" rx="3" fill="#d9eef7" /></g>)}<circle cx="300" cy="150" r="20" fill="#fff" /><path d="M300 137V150L310 156" fill="none" stroke="#1a2ea7" strokeWidth="4" strokeLinecap="round" /><path d="M65 340V240M525 340V250" stroke="#1a2ea7" strokeWidth="8" /><circle cx="65" cy="228" r="34" fill="#22bcd4" /><circle cx="525" cy="238" r="30" fill="#22bcd4" /></svg><div className={styles.schoolTag}><UserGroupIcon width={20} height={20} aria-hidden="true" />Classrooms to families</div></div>;
}

export function InstitutionPage({ index }: { index: number }) {
  const page = content.pages[index];
  const Icon = icons[index];
  const Visual = [UniversityNetwork, CollegeLedger, ProgrammeGrid, SchoolScene][index];
  return <div className={styles.page} data-institution={index}>
    <section className={styles.hero} aria-labelledby="institution-title"><div className="container">
      <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/institutions">Institutions</Link><span aria-hidden="true">/</span><span>{page.title}</span></nav>
      <div className={styles.heroGrid}><div className={styles.heroCopy}><p className={styles.eyebrow}>INSTITUTIONS</p><p className={styles.audience}>{page.title}</p><h1 id="institution-title">{page.hero}</h1><Link className={styles.cta} href="/request-demo">{page.cta}<ArrowUpRightIcon width={20} height={20} aria-hidden="true" /></Link></div><Visual /></div>
    </div></section>
    <section className={`${styles.introduction} container`} aria-label="Institution overview"><div className={styles.introMarker}><Icon width={32} height={32} aria-hidden="true" /><span>{page.title}</span></div><p>{page.intro}</p></section>
    <section className={`${styles.priorities} container`} aria-labelledby="institution-priorities"><div className={styles.sectionHeading}><p className={styles.eyebrow}>BUILT AROUND YOUR INSTITUTION</p><h2 id="institution-priorities">{index === 3 ? "A connected school community." : "What matters here"}</h2></div>
      {index === 3 ? <div className={styles.community}><div className={styles.communityCore}><UserGroupIcon width={40} height={40} aria-hidden="true" /><h3>Schools and education groups</h3></div><ul>{schoolAreas.map((item, i) => <li key={item}><span>{String(i+1).padStart(2,"0")}</span>{item}</li>)}</ul></div> : <ol className={styles.priorityList}>{page.items.map((item, i) => <li key={item}><span className={styles.number}>{String(i+1).padStart(2,"0")}</span><h3>{item}</h3><Icon width={24} height={24} aria-hidden="true" /></li>)}</ol>}
    </section>
    <section className={styles.closing}><div className="container"><p className={styles.eyebrow}>YOUR INSTITUTION. YOUR NEXT CHAPTER.</p><h2>{page.cta}</h2><Link href="/request-demo" className={styles.cta}>{page.cta}<ArrowUpRightIcon width={20} height={20} aria-hidden="true" /></Link></div></section>
    <nav className={`${styles.otherInstitutions} container`} aria-label="Explore institution types"><p className={styles.eyebrow}>EXPLORE INSTITUTIONS</p><div>{content.pages.filter(item => item.path !== page.path).map(item => <Link key={item.path} href={item.path}>{item.title}<ArrowUpRightIcon width={20} height={20} aria-hidden="true" /></Link>)}</div></nav>
  </div>;
}
