"use client";

import { useState, type CSSProperties } from "react";
import styles from "./compliance-explorer.module.css";

const areas = [
  { title: "GDPR and FERPA", description: "Ensuring the protection and privacy of institutional data.", color: "var(--brand-cyan)", x: 190, y: 40, path: "M 65 127 L 125 40 H 190", arc: "M -10.0000 95.0000 A 105 105 0 0 1 51.7175 115.0532" },
  { title: "Financial Regulations", description: "Adhering to financial reporting and auditing standards.", color: "var(--brand-indigo)", x: 230, y: 120, path: "M 90 168 L 145 120 H 230", arc: "M 51.7175 115.0532 A 105 105 0 0 1 89.8609 167.5532" },
  { title: "NBA, NAAC and NIRF", description: "Meet accreditation standards for higher education institutions.", color: "var(--brand-blue)", x: 270, y: 200, path: "M 95 200 H 270", arc: "M 89.8609 167.5532 A 105 105 0 0 1 89.8609 232.4468" },
  { title: "Labor Laws", description: "Comply with employment regulations and staff policies.", color: "var(--brand-indigo)", x: 230, y: 280, path: "M 90 232 L 145 280 H 230", arc: "M 89.8609 232.4468 A 105 105 0 0 1 51.7175 284.9468" },
  { title: "ONOD, AICTE, UGC, ABC, MCA and ISO", description: "Comply with all major statutory and regulatory standards.", color: "var(--brand-cyan)", x: 190, y: 360, path: "M 65 273 L 125 360 H 190", arc: "M 51.7175 284.9468 A 105 105 0 0 1 -10.0000 305.0000" },
];

export function ComplianceExplorer() {
  const [selected, setSelected] = useState<number | null>(null);

  return <section id="compliance" className={styles.section} aria-labelledby="compliance-title">
    <div className={styles.content}>
      <header className={styles.heading}><p>Clocktos ERP</p><h2 id="compliance-title">Ensures Regulatory Compliance</h2></header>
      <div className={styles.diagram}>
        <svg className={styles.lines} viewBox="0 0 360 400" preserveAspectRatio="xMinYMid meet" aria-hidden="true">
          <circle cx="-10" cy="200" r="105" className={styles.disc} />
          {areas.map((area, index) => <g key={area.title} style={{ color: area.color }} className={selected === index ? styles.activeLine : undefined}>
            <path d={area.path} className={styles.branch} /><path d={area.path} pathLength="1" className={styles.signal} />
            <path d={area.arc} className={styles.arc} />
          </g>)}
        </svg>
        <div className={styles.options} role="group" aria-label="Regulatory compliance areas">
          {areas.map((area, index) => <button key={area.title} type="button" aria-pressed={selected === index} onClick={() => setSelected(selected === index ? null : index)} className={`${styles.option} ${selected === index ? styles.selected : ""}`} style={{ "--accent": area.color, "--x": `${area.x}px`, "--y": `${area.y}px` } as CSSProperties}>
            <span className={styles.number}>0{index + 1}</span><span className={styles.copy}><strong>{area.title}</strong><span>{area.description}</span></span>
          </button>)}
        </div>
      </div>
    </div>
  </section>;
}
