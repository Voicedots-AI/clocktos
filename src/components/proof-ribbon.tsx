"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./proof-ribbon.module.css";

// Profile p.1: installations, modules and reports; pp.5–6: 38 capability areas.
const figures = [
  { value: "600+", target: 600, suffix: "+", label: "Institutional installations" },
  { value: "N/A", target: null, suffix: "", label: "Users" },
  { value: "21", target: 21, suffix: "", label: "Core ERP modules" },
  { value: "900", target: 900, suffix: "", label: "Reports" },
  { value: "38", target: 38, suffix: "", label: "Capability areas" },
];

export function ProofRibbon() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let frame = 0;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => { cancelAnimationFrame(frame); setProgress(1); };
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      if (motion.matches) { finish(); return; }
      let started: number | null = null;
      const tick = (now: number) => {
        started ??= now;
        const elapsed = Math.min((now - started) / 2200, 1);
        setProgress(1 - (1 - elapsed) ** 3);
        if (elapsed < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: .2 });
    observer.observe(section);
    const onMotionChange = () => { if (motion.matches) { observer.disconnect(); finish(); } };
    motion.addEventListener("change", onMotionChange);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); motion.removeEventListener("change", onMotionChange); };
  }, []);

  return <section ref={sectionRef} id="clocktos-at-a-glance" className={styles.section} aria-label="Clocktos experience and ERP at a glance">
    <div className={`container ${styles.inner}`}>
      <div className={styles.heritage}>
        <p className={styles.eyebrow}>A LASTING COMMITMENT TO EDUCATION</p>
        <p className={styles.since}>Since <strong>1997</strong></p>
        <p className={styles.caption}>Decades of software experience.<br />Built into every campus journey.</p>
      </div>
      <dl className={styles.figures}>
        {figures.map(figure => <div key={figure.label}><dt>{figure.label}</dt><dd><span className={styles.accessibleValue}>{figure.value}</span><span aria-hidden="true">{figure.target === null ? figure.value : `${Math.round(figure.target * progress)}${figure.suffix}`}</span></dd></div>)}
      </dl>
    </div>
    <ul className={`container ${styles.reassurance}`}><li>Cloud, On-Premises and Hybrid Choices</li><li>Multi-Campus Visibility</li><li>Academics to Administration</li></ul>
    <div className={`container ${styles.source}`}>Institutional installations and product figures as reported in the Clocktos company profile.</div>
  </section>;
}
