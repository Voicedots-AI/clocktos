"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import styles from "./compliance-explorer.module.css";

const overview = "/solutions/higher-education-policy-readiness";
const areas = [
  { title: "NEP 2020 + UGC 2025", description: "Flexible UG/PG pathways, academic programme rules and student progression." },
  { title: "NCrF + ABC / APAAR", description: "Credit-aware records and approved data mapping. External exchange requires authorised access." },
  { title: "OBE + NBA 2026", description: "Course and programme outcomes, assessment evidence and attainment review." },
  { title: "NAAC + IQAC", description: "Institutional evidence, feedback and documented quality-improvement activities." },
  { title: "NIRF + AISHE", description: "Structured, attributable data for institution-led reporting and validation." },
  { title: "DPDP Privacy Readiness", description: "Data-governance processes, subject to legal and implementation assessment." },
].map((area, index) => {
  const point = (angle: number) => ({ x: -10 + 105 * Math.cos(angle), y: 240 + 105 * Math.sin(angle) });
  const start = point(-Math.PI / 2 + index * Math.PI / 6);
  const end = point(-Math.PI / 2 + (index + 1) * Math.PI / 6);
  const middle = point(-Math.PI / 2 + (index + .5) * Math.PI / 6);
  const x = [164, 196, 228, 228, 196, 164][index], y = 40 + index * 80;
  return { ...area, x,
    color: ["var(--brand-cyan)", "var(--brand-indigo)", "var(--brand-blue)"][index % 3],
    path: `M ${middle.x} ${middle.y} L ${x - 36} ${y} H ${x + 18}`,
    arc: `M ${start.x} ${start.y} A 105 105 0 0 1 ${end.x} ${end.y}` };
});

export function ComplianceExplorer() {
  const [selected, setSelected] = useState<number | null>(null);

  return <section id="compliance" className={styles.section} aria-labelledby="compliance-title">
    <header className={styles.heading}><p>POLICY-READY ACADEMIC INNOVATION</p><h2 id="compliance-title">Academic Policy &amp; Regulatory Readiness</h2></header>
    <div className={styles.diagram}>
      <svg className={styles.lines} viewBox="0 0 360 480" preserveAspectRatio="xMinYMid meet" aria-hidden="true">
        <circle cx="-10" cy="240" r="105" className={styles.disc} />
        {areas.map((area, index) => <g key={area.title} style={{ color: area.color }} className={selected === index ? styles.activeLine : undefined}>
          <path d={area.path} className={styles.branch} />
          <path d={area.arc} className={styles.arc} />
        </g>)}
      </svg>
      <ol className={styles.options} onMouseLeave={() => setSelected(null)}>
        {areas.map((area, index) => <li key={area.title} onMouseEnter={() => setSelected(index)} onMouseLeave={() => setSelected(null)} className={styles.option} style={{ "--accent": area.color, "--x": `${area.x}px`, "--row": index } as CSSProperties}>
          <span className={styles.number} aria-hidden="true">0{index + 1}</span><div className={styles.copy}><h3>{area.title}</h3><p>{area.description}</p></div>
        </li>)}
      </ol>
    </div>
    <div className={styles.more}><Link href={overview}>For more details</Link></div>
  </section>;
}
