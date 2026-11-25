"use client";
import { ArrowUpRightIcon, BellAlertIcon, ClockIcon, ClipboardDocumentCheckIcon, DocumentCheckIcon, CheckIcon } from "@heroicons/react/24/outline";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { blackBoxScenarios as scenarios, blackBoxPaths } from "@/lib/black-box-workflow.mjs";
import styles from "./black-box-demo.module.css";

const featureIcons = [BellAlertIcon, ClockIcon, ClipboardDocumentCheckIcon, DocumentCheckIcon];
type Phase = "input" | "processing" | "output" | "complete";

export function BlackBoxDemo() {
  const [selected, setSelected] = useState(0);
  const [sequence, setSequence] = useState(0);
  const [phase, setPhase] = useState<Phase>("input");
  const [paths, setPaths] = useState<ReturnType<typeof blackBoxPaths> | null>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const processorRef = useRef<HTMLDivElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scenario = scenarios[selected];
  const FeatureIcon = featureIcons[selected];

  function selectScenario(index: number) {
    setSelected(index);
    setPhase("input");
    setSequence(value => value + 1);
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timer = setTimeout(() => setPhase("complete"), 0);
      return () => clearTimeout(timer);
    }
    // Restart the complete sequence on every selection, including the same input.
    const timers = [
      setTimeout(() => setPhase("processing"), 1000),
      setTimeout(() => setPhase("output"), 1800),
      setTimeout(() => setPhase("complete"), 2400),
      setTimeout(() => { setPhase("input"); setSequence(value => value + 1); }, 11000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [selected, sequence]);

  useEffect(() => {
    const diagram = diagramRef.current, processor = processorRef.current, output = outputRef.current;
    if (!diagram || !processor || !output) return;
    function measure() {
      if (!diagram || !processor || !output) return;
      const root = diagram.getBoundingClientRect();
      const relative = (element: Element) => {
        const rect = element.getBoundingClientRect();
        return { x: rect.x - root.x, y: rect.y - root.y, width: rect.width, height: rect.height };
      };
      const inputs = inputRefs.current.filter((item): item is HTMLButtonElement => item !== null).map(relative);
      if (inputs.length === scenarios.length) setPaths(blackBoxPaths(inputs, relative(processor), relative(output), root.width, processor.getBoundingClientRect().top >= inputRefs.current[3]!.getBoundingClientRect().bottom));
    }
    const observer = new ResizeObserver(measure);
    [diagram, processor, output, ...inputRefs.current].forEach(element => { if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, []);

  return <section className={styles.section} aria-labelledby="black-box-heading" id="black-box">
    <div className={styles.heading}>
      <div><p className="eyebrow">The Clocktos difference</p><h2 id="black-box-heading">From campus complexity.<br /><span>To clarity in action.</span></h2></div>
      <p>A conventional ERP tells you what has happened. Clocktos Black Box Controllers are designed to monitor institution-defined conditions and bring exceptions to the right people.</p>
    </div>
    <div className={styles.panel}>
      <div ref={diagramRef} className={styles.diagram} data-phase={phase} data-kind={scenario.kind}>
        {paths && <svg className={styles.connections} aria-hidden="true">
          {paths.branches.map((path, index) => <path key={index} d={path} className={index === selected ? styles.activeBranch : styles.idleBranch} />)}
          <path key={`input-${selected}-${sequence}`} d={paths.branches[selected]} pathLength="1" className={styles.incoming} />
          <path d={paths.outgoing} className={styles.outputLine} />
          <path key={`output-${selected}-${sequence}`} d={paths.outgoing} pathLength="1" className={styles.outgoing} />
        </svg>}
        <div className={styles.inputs} role="group" aria-label="Choose a campus workflow">
          <p className={styles.columnLabel}>Choose an input</p>
          <div className={styles.choices}>{scenarios.map((item, index) => <button ref={element => { inputRefs.current[index] = element; }} type="button" key={item.id} onClick={() => selectScenario(index)} aria-pressed={selected === index} aria-controls="black-box-alert" className={styles.input}>{item.label}</button>)}</div>
          <p className={styles.inputDetail}>{scenario.input}</p>
        </div>
        <div ref={processorRef} className={styles.processor}>
          <Image src="/brand/clocktos-logo.png" width={706} height={287} alt="Clocktos" className={styles.logo} />
          <span className={styles.monitoring}>{phase === "processing" ? "Applying configured rules" : "Proactive monitoring"}</span>
          <h3>Black Box<br />Controller</h3><p>{scenario.rule}</p>
        </div>
        <div className={styles.outputs}>
          <p className={styles.columnLabel}>From signal to action</p>
          <div ref={outputRef} id="black-box-alert" className={styles.alert} aria-live="polite" aria-atomic="true" aria-busy={phase !== "complete"}>
            {phase === "complete" ? <div key={`${selected}-${sequence}`} className={styles.result}>
              <div className={styles.alertHeader}><FeatureIcon width={20} height={20} aria-hidden="true" /><span>{scenario.feature}</span></div>
              <h3>{scenario.title}</h3><p>{scenario.detail}</p>
              {scenario.checklist && <ul className={styles.checklist}>{scenario.checklist.map(item => <li key={item}><CheckIcon width={16} height={16} aria-hidden="true" />{item}</li>)}</ul>}
              <dl>{scenario.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            </div> : <div className={styles.waiting}><span className={styles.progress} aria-hidden="true" /><p>{phase === "input" ? "Receiving campus signal" : phase === "processing" ? "Checking the configured rule" : "Routing the next action"}</p><small>{scenario.input}</small></div>}
          </div>
        </div>
      </div>
      <p className={styles.note}>Illustrative workflow. Rules, recipients and actions are configured by your institution.</p>
    </div>
    <div className={styles.bottom}><p>Monitor. Identify. Alert. Assign. Verify.</p><Link href="/platform/self-driven-erp">Discover Self-Driven ERP <ArrowUpRightIcon className="ui-icon" width={16} height={16} aria-hidden="true" /></Link></div>
  </section>;
}
