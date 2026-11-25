import type { CSSProperties } from "react";
import Link from "next/link";
import { FlagIcon, BuildingOffice2Icon, RocketLaunchIcon, CpuChipIcon, AcademicCapIcon, MapPinIcon, ClipboardDocumentCheckIcon, ArrowPathIcon, SparklesIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import journey from "@/content/journey.json";
import styles from "./journey-roadmap.module.css";

const icons = [FlagIcon, BuildingOffice2Icon, RocketLaunchIcon, CpuChipIcon, AcademicCapIcon, MapPinIcon, ClipboardDocumentCheckIcon, ArrowPathIcon, SparklesIcon];
const colors = ["var(--brand-cyan)", "var(--brand-indigo)", "var(--brand-blue)"];
const road = "M -40 380 C 20 380 40 395 60 395 C 120 395 60 535 160 535 C 250 535 205 220 285 220 C 330 220 335 330 365 330 C 390 330 370 480 440 480 C 520 480 495 175 575 175 C 650 175 620 390 705 390 C 780 390 775 260 850 260 C 930 260 920 465 1020 465 C 1080 465 1120 400 1160 400";

export function JourneyRoadmap() {
  return <section id="clocktos-journey" className={styles.section} aria-labelledby="journey-title">
    <header className={styles.heading}><div><p>THE CLOCKTOS JOURNEY / SINCE 1997</p><h2 id="journey-title">Journey to<br /><span>Educational Transformation.</span></h2></div><p>Decades of education experience.<br />One connected vision for your institution.</p></header>
    <div className={styles.diagram}>
      <svg className={styles.road} viewBox="0 0 1160 690" preserveAspectRatio="none" aria-hidden="true"><path d={road} className={styles.roadBase} /><path d={road} className={styles.roadCentre} />{journey.milestones.map((milestone, index) => <g key={milestone.year} style={{ color: colors[index % colors.length] }}><path d={`M ${milestone.x} ${milestone.y} L ${milestone.cardX + 70} ${milestone.anchor}`} className={styles.connector} /><circle cx={milestone.x} cy={milestone.y} r="19" fill="white" /><circle cx={milestone.x} cy={milestone.y} r="12" fill="currentColor" /><text x={milestone.x} y={milestone.y + 4} textAnchor="middle" className={styles.nodeNumber}>{index + 1}</text></g>)}</svg>
      <ol className={styles.milestones}>{journey.milestones.map((milestone, index) => {
        const Icon = icons[index];
        return <li key={milestone.year} className={index === 8 ? styles.current : ""} style={{ "--left": `${milestone.cardX / 1160 * 100}%`, "--top": `${milestone.cardY}px`, "--accent": colors[index % colors.length] } as CSSProperties}><div className={styles.icon}><Icon width={24} height={24} aria-hidden="true" /></div><div><span className={styles.year}>{milestone.year}</span><h3>{milestone.title}</h3><p>{milestone.text}</p></div></li>;
      })}</ol>
    </div>
    <footer className={styles.footer}><p>Your institution’s next chapter starts with a connected foundation.</p><Link href="/request-demo">See Clocktos in action<ArrowUpRightIcon width={16} height={16} aria-hidden="true" /></Link></footer>
  </section>;
}
