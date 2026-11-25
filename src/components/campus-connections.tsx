"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightEndOnRectangleIcon, ArrowUpRightIcon, BanknotesIcon, BookOpenIcon, BuildingOffice2Icon, BriefcaseIcon, BeakerIcon, ClipboardDocumentCheckIcon, PauseIcon, PlayIcon, ShieldCheckIcon, StarIcon, UserGroupIcon } from "@heroicons/react/24/outline";
import { useId, useState, type CSSProperties } from "react";
import { campusAreas, campusPillars, nodePosition, spokePath, relatedAreas } from "@/lib/campus-map.mjs";
import styles from "./campus-connections.module.css";

const icons = [ShieldCheckIcon, ArrowRightEndOnRectangleIcon, BookOpenIcon, ClipboardDocumentCheckIcon, BanknotesIcon, BuildingOffice2Icon, StarIcon, BriefcaseIcon, BeakerIcon, UserGroupIcon];

export function CampusConnections() {
  const [selected, setSelected] = useState(1);
  const [wave, setWave] = useState(0);
  const [paused, setPaused] = useState(false);
  const id = useId();
  const area = campusAreas[selected];
  const pillar = campusPillars.find(item => item.id === area.pillar)!;
  const related = relatedAreas(area.id);
  const neighbours = campusAreas.filter(item => related.includes(item.id));
  const detailId = `${id}-detail`;

  function activate(index: number) {
    setSelected(index);
    setWave(value => value + 1);
  }

  return <section id="campus-connections" className={styles.section} aria-labelledby={`${id}-title`}>
    <div className={styles.heading}><div><p className={styles.eyebrow}>ONE PLATFORM. THE COMPLETE INSTITUTION.</p><h2 id={`${id}-title`}>Connect what matters.<br /><span>Govern what happens next.</span></h2></div><p>Six pillars. One connected campus. Choose a pillar or explore an area to follow one workflow through Clocktos.</p></div>
    <div className={styles.pillars} role="group" aria-label="Six connected pillars">
      {campusPillars.map((item, index) => <button key={item.id} type="button" aria-pressed={item.id === pillar.id} aria-controls={`${id}-experience`} onClick={() => activate(campusAreas.findIndex(area => area.id === item.defaultArea))}><span className={styles.pillarNumber}>0{index + 1}</span><span>{item.name}</span></button>)}
    </div>
    <div className={styles.pillarSummary}><p className={styles.eyebrow}>{pillar.name}</p><p>{pillar.description}</p></div>
    <div id={`${id}-experience`} className={styles.experience} data-paused={paused}>
      <div className={styles.map}>
        <div className={styles.mapLabel}><span className={styles.dot} aria-hidden="true" />CLOCKTOS ECOSYSTEM <span>10 CONNECTED AREAS</span></div>
        <div className={styles.mapScroll} role="region" aria-label="Circular campus relationship map. Scroll horizontally on small screens." tabIndex={0}>
          <div className={styles.diagram}>
            <svg className={styles.lines} viewBox="0 0 800 800" aria-hidden="true">
              {campusAreas.map((item, index) => <path key={item.id} d={spokePath(index)} className={styles.idle} />)}
              <g key={`${selected}-${wave}`}>
                <path d={spokePath(selected, true)} className={styles.connected} />
                <path d={spokePath(selected, true)} pathLength="1" className={`${styles.signal} ${styles.inputSignal}`} />
                {neighbours.map(item => { const target = campusAreas.indexOf(item); return <g key={item.id}><path d={spokePath(target)} className={styles.connected} /><path d={spokePath(target)} pathLength="1" className={`${styles.signal} ${styles.outputSignal}`} /></g>; })}
              </g>
            </svg>
            <div className={styles.core}><Image src="/brand/clocktos-logo.png" width={706} height={287} alt="Clocktos" className={styles.coreLogo} /><small>One shared foundation</small></div>
            {campusAreas.map((item, index) => { const position = nodePosition(index); const Icon = icons[index]; return <button key={item.id} type="button" className={`${styles.node} ${item.pillar === pillar.id ? styles.pillarNode : ""} ${index === selected ? styles.selected : related.includes(item.id) ? styles.related : ""}`} style={{ "--x": `${position.x / 8}%`, "--y": `${position.y / 8}%` } as CSSProperties} aria-label={item.name} aria-pressed={index === selected} aria-controls={detailId} onPointerEnter={event => { if (event.pointerType === "mouse") activate(index); }} onFocus={() => activate(index)} onClick={() => activate(index)}><span className={styles.symbol} aria-hidden="true"><Icon width={20} height={20} /></span><span>{item.name}</span><span className={styles.nodeDot} aria-hidden="true" /></button>; })}
          </div>
        </div>
        <div className={styles.mapControls}><p className={styles.hint}>Input to Clocktos. Output to connected teams.<span className={styles.mobileHint}>Swipe to explore the whole circle.</span></p><button type="button" className={styles.pause} aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? <PlayIcon width={16} height={16} aria-hidden="true" /> : <PauseIcon width={16} height={16} aria-hidden="true" />}{paused ? "Resume motion" : "Pause motion"}</button></div>
      </div>
      <div id={detailId} className={styles.detail} aria-live="polite" aria-atomic="true">
        <div key={selected} className={styles.detailContent}><p className={styles.detailLabel}>ILLUSTRATIVE WORKFLOW / {area.name}</p><h3>{area.title}</h3><p className={styles.description}>{area.description}</p><ol className={styles.steps}>{area.steps.map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}</ol><div className={styles.connections}><span>{neighbours.length} RELEVANT OUTPUTS THROUGH CLOCKTOS</span><ul>{neighbours.map(item => <li key={item.id}>{item.name}</li>)}</ul></div></div>
        <p className={styles.caption}>Illustrative relationships · Institution-configured workflows <ArrowUpRightIcon width={16} height={16} aria-hidden="true" /></p>
      </div>
    </div>
    <div className={styles.sectionAction}><Link href="/solutions">View All Solutions <ArrowUpRightIcon className="ui-icon" width={16} height={16} aria-hidden="true" /></Link></div>
  </section>;
}
