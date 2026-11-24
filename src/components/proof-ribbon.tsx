import styles from "./proof-ribbon.module.css";

// Profile p.1: installations, modules and reports; pp.5–6: 38 capability areas.
const figures = [
  { value: "600+", label: "Institutional installations" },
  { value: "N/A", label: "Users" },
  { value: "21", label: "Core ERP modules" },
  { value: "900", label: "Reports" },
  { value: "38", label: "Capability areas" },
];

export function ProofRibbon() {
  return <section id="clocktos-at-a-glance" className={styles.section} aria-label="Clocktos experience and ERP at a glance">
    <div className={`container ${styles.inner}`}>
      <div className={styles.heritage}>
        <p className={styles.eyebrow}>A LASTING COMMITMENT TO EDUCATION</p>
        <p className={styles.since}>Since <strong>1997</strong></p>
        <p className={styles.caption}>Decades of software experience.<br />Built into every campus journey.</p>
      </div>
      <dl className={styles.figures}>
        {figures.map(figure => <div key={figure.label}><dt>{figure.label}</dt><dd>{figure.value}</dd></div>)}
      </dl>
    </div>
    <div className={`container ${styles.source}`}>Institutional installations and product figures as reported in the Clocktos company profile.</div>
  </section>;
}
