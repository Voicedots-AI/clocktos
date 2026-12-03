"use client";

import { useState } from "react";
import Link from "next/link";
import { AcademicCapIcon, UserGroupIcon, BookOpenIcon, CalendarDaysIcon, ClipboardDocumentCheckIcon, ChartBarIcon, QuestionMarkCircleIcon, ComputerDesktopIcon, DocumentCheckIcon, ChatBubbleLeftRightIcon, MegaphoneIcon, BanknotesIcon, UserCircleIcon, ShoppingBagIcon, TruckIcon, HomeModernIcon, BellIcon, IdentificationIcon, EnvelopeIcon, TicketIcon, DocumentTextIcon, BriefcaseIcon, StarIcon, HeartIcon, BeakerIcon, BuildingOffice2Icon, ShieldCheckIcon, ChartPieIcon, CpuChipIcon, ArrowsRightLeftIcon, MagnifyingGlassIcon, ArrowUpRightIcon, ArrowRightIcon, XMarkIcon } from "@heroicons/react/24/outline";
import data from "@/content/capabilities.json";
import styles from "./capability-atlas.module.css";

const icons = [UserGroupIcon, BookOpenIcon, AcademicCapIcon, CalendarDaysIcon, ClipboardDocumentCheckIcon, ChartBarIcon, QuestionMarkCircleIcon, ComputerDesktopIcon, DocumentCheckIcon, AcademicCapIcon, ChatBubbleLeftRightIcon, MegaphoneIcon, BookOpenIcon, BanknotesIcon, UserCircleIcon, CalendarDaysIcon, ShoppingBagIcon, TruckIcon, HomeModernIcon, BellIcon, IdentificationIcon, EnvelopeIcon, TicketIcon, DocumentTextIcon, BriefcaseIcon, UserGroupIcon, StarIcon, HeartIcon, UserGroupIcon, ChatBubbleLeftRightIcon, ClipboardDocumentCheckIcon, BeakerIcon, BuildingOffice2Icon, HeartIcon, ShieldCheckIcon, ChartPieIcon, CpuChipIcon, ArrowsRightLeftIcon];
const totalCapabilities = data.groups.reduce((total, group) => total + group.items.length, 0);
const groupIcons = [AcademicCapIcon, BuildingOffice2Icon, UserGroupIcon, CpuChipIcon];

export function CapabilityAtlas() {
  const [selected, setSelected] = useState("all");
  const [query, setQuery] = useState("");
  const matches = data.groups.map(group => ({ ...group, items: group.items.filter(item => (selected === "all" || selected === group.id) && `${item.title} ${item.description}`.toLowerCase().includes(query.trim().toLowerCase())) }));
  const count = matches.reduce((total, group) => total + group.items.length, 0);
  const reset = () => { setSelected("all"); setQuery(""); };

  return <div className={styles.page}>
    <section className={styles.hero}>
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/platform">Platform</Link><span>/</span><span>Capabilities</span></nav>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}><p className={styles.eyebrow}>THE CLOCKTOS CAPABILITY ATLAS</p><h1>Complete Product<br />Capability Directory<span>{totalCapabilities} Areas</span></h1><p className={styles.heroDescription}>Capabilities across the connected Clocktos platform.</p><a href="#capability-directory" className={styles.explore}>Explore the directory<ArrowRightIcon className="ui-icon" aria-hidden="true" /></a></div>
          <div className={styles.constellation} aria-hidden="true"><div className={styles.gridLines} /><span className={styles.bigNumber}>{totalCapabilities}</span>{groupIcons.map((Icon, i) => <div key={i} className={styles.satellite} data-position={i}><Icon width={28} height={28} /><span>9.{i + 1}</span></div>)}</div>
        </div>
        <div className={styles.chapters}>{data.groups.map((group, index) => {
          const Icon = groupIcons[index];
          return <a key={group.id} href="#capability-directory" onClick={() => { setSelected(group.id); setQuery(""); }} className={styles.chapter}><div><Icon width={24} height={24} aria-hidden="true" /><span>{group.id}</span></div><h2>{group.title}</h2><span className={styles.chapterCount}>{group.items.length} capabilities <ArrowUpRightIcon className="ui-icon" aria-hidden="true" /></span></a>;
        })}</div>
      </div>
    </section>
    <section id="capability-directory" className={styles.directory} aria-labelledby="directory-title">
      <div className={`${styles.toolbar} container`}><h2 id="directory-title">Explore the capabilities</h2><div className={styles.search}><MagnifyingGlassIcon width={20} height={20} aria-hidden="true" /><label className="sr-only" htmlFor="capability-search">Search capabilities</label><input id="capability-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search attendance, finance, library…" />{query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><XMarkIcon width={20} height={20} aria-hidden="true" /></button>}</div></div>
      <div className={`${styles.workspace} container`}>
        <aside className={styles.filters} aria-label="Capability categories"><p>THE DIRECTORY</p><button type="button" aria-pressed={selected === "all"} onClick={() => setSelected("all")}>All capabilities<span>{totalCapabilities}</span></button>{data.groups.map((group, i) => <button key={group.id} type="button" aria-pressed={selected === group.id} onClick={() => setSelected(group.id)}><span className={styles.filterIndex}>0{i + 1}</span><span>{group.title}</span><span className={styles.filterCount}>{group.items.length}</span></button>)}<div className={styles.resultCount} role="status" aria-live="polite">{count} of {totalCapabilities} capabilities</div></aside>
        <div className={styles.results}>
          {count === 0 && <div className={styles.empty}><MagnifyingGlassIcon width={32} height={32} aria-hidden="true" /><h3>No capabilities found</h3><p>Try another search or explore all capabilities.</p><button type="button" onClick={reset}>Reset directory</button></div>}
          {matches.filter(group => group.items.length).map(group => <section key={group.id} className={styles.group} aria-labelledby={`group-${group.id}`}><header className={styles.groupHeading}><span>{group.id}</span><h2 id={`group-${group.id}`}>{group.title}</h2></header><div className={styles.cards}>{group.items.map(item => {
            const Icon = icons[item.id - 1];
            return <article id={`capability-${item.id}`} key={item.id} className={styles.card}><div className={styles.cardTop}><span className={styles.icon}><Icon width={24} height={24} aria-hidden="true" /></span><a href={`#capability-${item.id}`} aria-label={`Link to ${item.title}`} className={styles.permalink}>{String(item.id).padStart(2, "0")}<ArrowUpRightIcon className="ui-icon" aria-hidden="true" /></a></div><h3>{item.title}</h3><p>{item.description}</p><div className={styles.cardLine} aria-hidden="true"><span /><span /><span /></div></article>;
          })}</div></section>)}
        </div>
      </div>
    </section>
    <p className={`${styles.notes} container`}>Capabilities depend on the institution’s licensed modules and configuration.</p>
    <section className={styles.close}><div className="container"><p>ONE CONNECTED CLOCKTOS PLATFORM</p><h2>Connect what matters.<br />Govern what happens next.</h2><Link href="/request-demo">Book a live demo<ArrowUpRightIcon className="ui-icon" aria-hidden="true" /></Link></div></section>
  </div>;
}
