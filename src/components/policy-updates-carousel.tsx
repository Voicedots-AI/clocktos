"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import content from "@/content/policy.json";
import styles from "./policy-pages.module.css";

const topicIndices = [0, 2, 4, 7];
const updates = content.updates.items.map(item => item.replace(/^Featured update \d+ — /, ""));

export function PolicyUpdatesCarousel() {
  const [selected, setSelected] = useState(0);
  return <section className={styles.carousel} aria-label="Featured policy updates">
    <div className={styles.carouselTop}><p>POLICY IN FOCUS</p><div><button type="button" aria-label="Previous policy update" onClick={() => setSelected((selected + 3) % 4)}><ArrowLeftIcon width={20} height={20} aria-hidden="true" /></button><span>{selected + 1} / 4</span><button type="button" aria-label="Next policy update" onClick={() => setSelected((selected + 1) % 4)}><ArrowRightIcon width={20} height={20} aria-hidden="true" /></button></div></div>
    <div className={styles.featureCopy} aria-live="polite" aria-atomic="true"><h2>{updates[selected]}</h2><Link href={content.topics[topicIndices[selected]].path}>{content.topics[topicIndices[selected]].title}<ArrowUpRightIcon width={20} height={20} aria-hidden="true" /></Link></div>
    <div className={styles.updateChoices} role="group" aria-label="Choose a policy update">{updates.map((item, index) => <button key={item} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item}</button>)}</div>
  </section>;
}
