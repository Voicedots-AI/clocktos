"use client";
import { ArrowDownIcon, ArrowPathIcon, ArrowRightIcon, ArrowUpRightIcon, BellIcon, CheckIcon } from "@heroicons/react/24/outline";

import { useState } from "react";
import Link from "next/link";
import styles from "./black-box-demo.module.css";

const scenarios = [
  { label: "Attendance & timetables", short: "Attendance", input: "Attendance below configured threshold", rule: "Check attendance rules", recipient: "Faculty mentor", reminder: "Review attendance exception", detail: "An attendance exception needs your attention. Review the record and arrange a student follow-up.", task: "Student follow-up", record: "Follow-up and resolution recorded" },
  { label: "Exams & assessments", short: "Exams", input: "Assessment marks awaiting submission", rule: "Check assessment deadlines", recipient: "Examination coordinator", reminder: "Assessment submission reminder", detail: "Marks are pending for an upcoming review. Remind the responsible faculty to complete their submission.", task: "Pending marks submission", record: "Submission and review recorded" },
  { label: "Finance & fees", short: "Finance", input: "Fee payment pending past the due date", rule: "Check configured fee due dates", recipient: "Accounts team", reminder: "Fee follow-up reminder", detail: "A payment remains pending. Review the account and send the appropriate follow-up.", task: "Account follow-up", record: "Payment follow-up recorded" },
  { label: "Admissions & campus", short: "Admissions", input: "Application documents awaiting review", rule: "Check application requirements", recipient: "Admissions team", reminder: "Application review reminder", detail: "An application has documents awaiting review. Notify the assigned admissions officer to follow up.", task: "Document review", record: "Review outcome recorded" },
];

export function BlackBoxDemo() {
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [replay, setReplay] = useState(0);
  const scenario = scenarios[selected];

  function selectScenario(index: number) {
    setSelected(index);
    setReplay(value => value + 1);
  }

  return <section className={styles.section} aria-labelledby="black-box-heading" id="black-box">
    <div className={styles.heading}>
      <div><p className="eyebrow">The Clocktos difference</p><h2 id="black-box-heading">From campus complexity.<br /><span>To clarity in action.</span></h2></div>
      <p>Your campus generates signals. Black Box Controllers connect configured rules to timely reminders and accountable follow-through.</p>
    </div>
    <div className={styles.panel} data-paused={paused}>
      <div className={styles.toolbar}><span><i aria-hidden="true" /> Interactive workflow</span><div><button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? "Resume animation" : "Pause animation"}</button><button type="button" onClick={() => setReplay(value => value + 1)}>Replay <span aria-hidden="true"><ArrowPathIcon className="ui-icon" aria-hidden="true" /></span></button></div></div>
      <div className={styles.diagram}>
        <svg key={`flow-${selected}-${replay}`} className={styles.connections} viewBox="0 0 1000 440" preserveAspectRatio="none" aria-hidden="true">
          {scenarios.map((item, index) => <path key={item.short} className={styles.idlePath} d={`M 225 ${110 + index * 70} H 300 Q 330 ${110 + index * 70} 330 220 H 410`} />)}
          <path className={styles.activePath} d={`M 225 ${110 + selected * 70} H 300 Q 330 ${110 + selected * 70} 330 220 H 410`} />
          <path className={styles.incoming} pathLength="1" d={`M 225 ${110 + selected * 70} H 300 Q 330 ${110 + selected * 70} 330 220 H 410`} />
          <path className={styles.idlePath} d="M 590 220 H 710" />
          <path className={styles.outgoing} pathLength="1" d="M 590 220 H 710" />
        </svg>
        <div className={styles.inputs} role="group" aria-label="Choose a campus workflow">
          <p className={styles.columnLabel}>01 / Campus signals</p>
          {scenarios.map((item, index) => <button type="button" key={item.short} onClick={() => selectScenario(index)} aria-pressed={selected === index} className={styles.input}><span className={styles.inputNumber}>0{index + 1}</span><span>{item.label}</span><span className={styles.inputArrow} aria-hidden="true"><ArrowRightIcon className="ui-icon" aria-hidden="true" /></span></button>)}
        </div>
        <div key={`processor-${selected}-${replay}`} className={styles.processor}>
          <ArrowDownIcon className={styles.flowBefore} aria-hidden="true" /><ArrowDownIcon className={styles.flowAfter} aria-hidden="true" /><div className={styles.halo} aria-hidden="true" />
          <div className={styles.chip}>
            <svg viewBox="0 0 200 200" aria-hidden="true" className={styles.circuit}>{[24,48,72,128,152,176].map((x, index) => <g key={x}><path d={`M ${x} 0 V ${25 + index * 3} L 100 80 M ${x} 200 V ${175 - index * 3} L 100 120`} /><circle cx={x} cy={25 + index * 3} r="2" /></g>)}</svg>
            <span className={styles.chipBrand}>CLOCKTOS</span><strong>Black Box</strong><span className={styles.chipSubtitle}>CONTROLLERS</span><span className={styles.chipStatus}><i /> Rules to action</span>
          </div>
          <p className={styles.rule}>{scenario.rule}</p>
        </div>
        <div key={`output-${selected}-${replay}`} className={styles.outputs}>
          <p className={styles.columnLabel}>02 / Clarity & action</p>
          <div className={styles.reminder}>
            <div className={styles.reminderTop}><span className={styles.bell} aria-hidden="true"><BellIcon className="ui-icon" aria-hidden="true" /></span><span>SMART REMINDER<small>To: {scenario.recipient}</small></span><i aria-hidden="true" /></div>
            <h3>{scenario.reminder}</h3><p>{scenario.detail}</p>
          </div>
          <div className={styles.task}><span aria-hidden="true"><ArrowUpRightIcon className="ui-icon" aria-hidden="true" /></span><div><strong>Clear ownership</strong><p>{scenario.task} · {scenario.recipient}</p></div></div>
          <div className={styles.record}><span aria-hidden="true"><CheckIcon className="ui-icon" aria-hidden="true" /></span><div><strong>Traceable follow-through</strong><p>{scenario.record}</p></div></div>
        </div>
      </div>
      <div className={styles.caption}><div><span className={styles.signalDot} aria-hidden="true" /><p aria-live="polite"><strong>{scenario.short} scenario</strong><span>{scenario.input}</span></p></div><span className={styles.example}>Illustrative workflow · configured by your institution</span></div>
    </div>
    <div className={styles.bottom}><p>Select a campus signal to see how it becomes an action.<br />Your teams stay in control of decisions and closure.</p><Link href="/platform/self-driven-erp">Explore Black Box Controllers <span aria-hidden="true"><ArrowUpRightIcon className="ui-icon" aria-hidden="true" /></span></Link></div>
  </section>;
}
