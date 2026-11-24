"use client";

import { useState, type CSSProperties } from "react";
import styles from "./compliance-explorer.module.css";

const areas = [
  { title: "GDPR and FERPA", description: "Ensuring the protection and privacy of institutional data.", color: "var(--brand-cyan)", x: 133, y: 33, path: "M 47 99 L 97 33 H 152", arc: "M -3 77 A 88 88 0 0 1 49 94" },
  { title: "Financial Regulations", description: "Adhering to financial reporting and auditing standards.", color: "var(--brand-indigo)", x: 177, y: 99, path: "M 76 119 L 111 99 H 196", arc: "M 49 94 A 88 88 0 0 1 81 137" },
  { title: "NBA, NAAC and NIRF", description: "Meet accreditation standards for higher education institutions.", color: "var(--brand-blue)", x: 221, y: 165, path: "M 85 165 H 240", arc: "M 81 137 A 88 88 0 0 1 81 193" },
  { title: "Labor Laws", description: "Comply with employment regulations and staff policies.", color: "var(--brand-indigo)", x: 177, y: 231, path: "M 76 211 L 111 231 H 196", arc: "M 81 193 A 88 88 0 0 1 49 236" },
  { title: "ONOD, AICTE, UGC, ABC, MCA and ISO", description: "Comply with all major statutory and regulatory standards.", color: "var(--brand-cyan)", x: 133, y: 297, path: "M 47 231 L 97 297 H 152", arc: "M 49 236 A 88 88 0 0 1 -3 253" },
];

export function ComplianceExplorer() {
  const [selected, setSelected] = useState<number | null>(null);

  return <section className={styles.section} aria-labelledby="compliance-title">
    <div className={styles.content}>
      <header className={styles.heading}><p>Clocktos ERP</p><h2 id="compliance-title">Ensures Regulatory Compliance</h2></header>
      <div className={styles.diagram}>
        <svg className={styles.lines} viewBox="0 0 260 330" preserveAspectRatio="none" aria-hidden="true">
          <circle cx="-3" cy="165" r="88" fill="white" />
          {areas.map((area, index) => <g key={area.title} style={{ color: area.color }} className={selected === index ? styles.activeLine : undefined}>
            <path d={area.path} className={styles.branch} />
            <path d={area.arc} className={styles.arc} />
          </g>)}
        </svg>
        <div className={styles.options} role="group" aria-label="Regulatory compliance areas">
          {areas.map((area, index) => <button key={area.title} type="button" aria-pressed={selected === index} onClick={() => setSelected(selected === index ? null : index)} className={`${styles.option} ${selected === index ? styles.selected : ""}`} style={{ "--accent": area.color, "--indent": `${area.x}px`, "--position": area.x / 260, "--row": index } as CSSProperties}>
            <span className={styles.number}>0{index + 1}</span><span className={styles.copy}><strong>{area.title}</strong><span>{area.description}</span></span>
          </button>)}
        </div>
      </div>
    </div>
  </section>;
}
