"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import styles from "./implementation-plan.module.css";

const stages = [
  { title: "Discover & Plan", work: ["Review campus structures & workflows", "Map modules, roles & integrations", "Agree scope & acceptance criteria"], deliverables: ["Institution-specific implementation scope", "Agreed workflow owners & requirements", "Documented acceptance criteria"] },
  { title: "Configure & Validate", work: ["Reconcile historical records & master data", "Configure roles, approvals & alerts", "Migrate and validate datasets"], deliverables: ["Signed-off implementation blueprint", "Approved system configuration & roles", "Validated test environments & data"] },
  { title: "Launch & Improve", work: ["Train institutional teams by role", "Launch in agreed stages", "Review adoption & support improvements"], deliverables: ["Role-based training & rollout plan", "Agreed support & escalation process", "Adoption reviews & improvement priorities"] },
];

export function ImplementationPlan() {
  const [selected, setSelected] = useState(0);
  const current = stages[selected];
  return <section id="implementation-plan" className={styles.section} aria-labelledby="implementation-title">
    <div className="container">
      <header className={styles.heading}>
        <p className={styles.eyebrow}>A CLEAR PATH FROM DISCOVERY TO DAY-TO-DAY USE</p>
        <h2 id="implementation-title">A transformation programme <span>shaped around your institution.</span></h2>
        <p className={styles.intro}>Our approach starts with understanding your organisation, academic structure and workflows. We then map data, configure roles and processes, verify reports, train teams and support adoption so technology becomes part of how the institution operates.</p>
      </header>
      <ol className={styles.delivery} aria-label="Six-stage delivery">{["Discover", "Configure", "Migrate", "Validate", "Train", "Go Live & Improve"].map(step => <li key={step}>{step}</li>)}</ol>
      <div className={styles.flow}>
        <ol className={styles.stages}>{stages.map((stage, index) => <li key={stage.title}>
          <button type="button" className={styles.stage} aria-pressed={selected === index} aria-controls="implementation-details" onClick={() => setSelected(index)}><span className={styles.arrowFill} aria-hidden="true" /><span className={styles.number}>{String(index + 1).padStart(2, "0")}</span><span className={styles.stageTitle}>{stage.title}</span></button>
        </li>)}</ol>
      </div>
      <div id="implementation-details" className={styles.details} style={{ "--selected": selected } as CSSProperties} aria-live="polite" aria-atomic="true">
        {[{ title: "What We Do", items: current.work }, { title: "Institution Deliverable", items: current.deliverables }].map(column => <div key={column.title}><h3>{column.title}</h3><ul>{column.items.map(item => <li key={item}><CheckCircleIcon width={20} height={20} aria-hidden="true" /><span>{item}</span></li>)}</ul></div>)}
      </div>
      <footer className={styles.footer}>
        <p>Ask us about the 45-day implementation approach described in Clocktos materials for appropriately scoped deployments; final timelines are agreed after discovery.</p>
        <Link href="/trust/implementation-support">Discuss Your Implementation<ArrowRightIcon className="ui-icon" width={16} height={16} aria-hidden="true" /></Link>
      </footer>
    </div>
  </section>;
}
