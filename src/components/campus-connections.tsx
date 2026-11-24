"use client";
import { ArrowRightEndOnRectangleIcon, ArrowUpRightIcon, BanknotesIcon, BookOpenIcon, ClipboardDocumentCheckIcon, ShieldCheckIcon, StarIcon, UserGroupIcon } from "@heroicons/react/24/outline";

import { useState, type CSSProperties } from "react";
import styles from "./campus-connections.module.css";

const areas = [
  { name: "Admissions", icon: ArrowRightEndOnRectangleIcon, x: 25, y: 15, related: [1, 3, 6], title: "A new beginning. A connected journey.", description: "Explore how an enrolment can connect the teams that welcome a student to campus.", steps: ["Enrolment confirmed", "Student record established", "Fees and academic allocation aligned"] },
  { name: "Academics", icon: BookOpenIcon, x: 72, y: 15, related: [2, 4, 5], title: "Learning, with everyone in the loop.", description: "Bring the academic journey into view, from course planning to student progress.", steps: ["Course plan updated", "Faculty and schedules aligned", "Student progress brought into view"] },
  { name: "Examinations", icon: ClipboardDocumentCheckIcon, x: 87, y: 45, related: [1, 5, 6], title: "Every assessment tells a bigger story.", description: "See how assessment information can support academic decisions and student guidance.", steps: ["Assessment recorded", "Academic outcomes reviewed", "Support and reporting informed"] },
  { name: "Finance", icon: BanknotesIcon, x: 72, y: 78, related: [0, 5, 6], title: "Financial clarity across the campus.", description: "Connect the financial side of student life with the teams responsible for it.", steps: ["Fee information updated", "Student account aligned", "Institutional reporting informed"] },
  { name: "Faculty", icon: UserGroupIcon, x: 28, y: 85, related: [1, 2, 6], title: "People connected to their purpose.", description: "Explore the relationship between faculty planning, teaching and academic oversight.", steps: ["Teaching allocation planned", "Academic schedules aligned", "Workload visible for review"] },
  { name: "Student success", icon: StarIcon, x: 12, y: 59, related: [0, 1, 2], title: "A fuller picture of every student.", description: "Bring together moments from the student journey to help teams identify the next step.", steps: ["Progress brought together", "Support needs identified", "Next steps coordinated"] },
  { name: "Governance", icon: ShieldCheckIcon, x: 9, y: 32, related: [1, 3, 4], title: "Shared context. Clearer decisions.", description: "Explore how connected institutional information can support oversight and reporting.", steps: ["Institutional information aligned", "Evidence available for review", "Decisions made with shared context"] },
];

export function CampusConnections() {
  const [selected, setSelected] = useState(0);
  const area = areas[selected];
  return <section className={styles.section} aria-labelledby="campus-connections-title">
    <div className={styles.heading}><div><p className={styles.eyebrow}>THE CONNECTED CAMPUS</p><h2 id="campus-connections-title">One campus.<br /><span>Countless connections.</span></h2></div><p>Every team plays a part. Explore how a shared foundation can bring your institution together.</p></div>
    <div className={styles.experience}>
      <div className={styles.map}>
        <div className={styles.mapLabel}><span className={styles.dot} /> CLOCKTOS ECOSYSTEM <span>01 — 07</span></div>
        <div className={styles.diagram}>
          <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <ellipse cx="50" cy="48" rx="35" ry="34" className={styles.orbit} />
            <ellipse cx="50" cy="48" rx="23" ry="23" className={styles.orbit} />
            {areas.map((item, index) => <path key={item.name} d={`M ${item.x} ${item.y} Q 50 ${item.y} 50 48`} className={index === selected || area.related.includes(index) ? styles.connected : styles.idle} />)}
            <path key={selected} d={`M ${area.x} ${area.y} Q 50 ${area.y} 50 48`} className={styles.signal} />
          </svg>
          <div className={styles.core}><span className={styles.coreMark}>c<span>·</span></span><strong>Clocktos</strong><small>One shared foundation</small></div>
          {areas.map((item, index) => <button key={item.name} type="button" className={`${styles.node} ${index === selected ? styles.selected : area.related.includes(index) ? styles.related : ""}`} style={{ "--x": `${item.x}%`, "--y": `${item.y}%` } as CSSProperties} aria-pressed={index === selected} aria-controls="campus-connection-detail" onPointerEnter={event => { if (event.pointerType === "mouse") setSelected(index); }} onFocus={() => setSelected(index)} onClick={() => setSelected(index)}><span className={styles.symbol} aria-hidden="true"><item.icon className="ui-icon" /></span><span>{item.name}</span>{index === selected && <span className={styles.selectedDot} aria-hidden="true" />}</button>)}
        </div>
        <p className={styles.hint}>Select an area to follow its connections <span aria-hidden="true"><ArrowUpRightIcon className="ui-icon" aria-hidden="true" /></span></p>
      </div>
      <div id="campus-connection-detail" className={styles.detail} aria-live="polite" aria-atomic="true">
        <div key={selected} className={styles.detailContent}><p className={styles.detailLabel}>EXPLORING / {area.name}</p><h3>{area.title}</h3><p className={styles.description}>{area.description}</p><ol className={styles.steps}>{area.steps.map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}</ol><div className={styles.connections}><span>CONNECTED WITH</span><p>{area.related.map(index => areas[index].name).join(" · ")}</p></div></div>
        <p className={styles.caption}>Illustrative workflows · Explore the possibilities</p>
      </div>
    </div>
  </section>;
}
