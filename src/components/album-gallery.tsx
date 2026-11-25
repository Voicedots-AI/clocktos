"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, ArrowsPointingOutIcon, XMarkIcon } from "@heroicons/react/24/outline";
import album from "@/content/album.json";
import styles from "./album-gallery.module.css";

const categories = ["All moments", "Recognition", "Institutional moments", "Events"];

export function AlbumGallery({ standalone = false }: { standalone?: boolean }) {
  const [category, setCategory] = useState(categories[0]);
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  const viewerTitleId = useId();
  const photos = category === categories[0] ? album.images : album.images.filter(photo => photo.category === category);
  const photo = selected === null ? null : photos[selected];

  useEffect(() => {
    if (selected !== null && !dialog.current?.open) dialog.current?.showModal();
    if (selected === null && dialog.current?.open) dialog.current.close();
  }, [selected]);

  function move(direction: number) {
    setSelected(index => index === null ? null : (index + direction + photos.length) % photos.length);
  }

  return <section id="clocktos-album" className={`${styles.section} ${standalone ? styles.standalone : ""}`} aria-labelledby={headingId}>
    <div className="container">
      {standalone && <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link><span>/</span><span>Album</span></nav>}
      <header className={styles.heading}><div><p className={styles.eyebrow}>THE CLOCKTOS ALBUM</p>{standalone ? <h1 id={headingId}>A journey made<br />of people.</h1> : <h2 id={headingId}>A journey made<br /><span>of people.</span></h2>}</div><div className={styles.introduction}><p>Recognition, conversations and shared moments from the Clocktos journey.</p><span>{String(album.images.length).padStart(2, "0")} MOMENTS IN OUR COLLECTION</span></div></header>
      <div className={styles.toolbar}><div className={styles.filters} role="group" aria-label="Filter album photographs">{categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => { setCategory(item); setSelected(null); }}>{item}</button>)}</div><p aria-live="polite" aria-atomic="true">{photos.length} photographs</p></div>
      <div className={`${styles.grid} ${category === categories[0] ? styles.all : ""}`}>
        {photos.map((item, index) => <button type="button" key={item.id} className={`${styles.photo} ${category === categories[0] && index === 0 ? styles.featured : ""}`} aria-label={`View photograph ${index + 1}: ${item.title}`} onClick={() => setSelected(index)}><Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes={standalone ? "(max-width: 45rem) 50vw, 33vw" : "(max-width: 45rem) 50vw, 25vw"} unoptimized /><span className={styles.overlay}><span><small>{item.category}</small><strong>{item.title}</strong></span><ArrowsPointingOutIcon width={20} height={20} aria-hidden="true" /></span><span className={styles.photoNumber} aria-hidden="true">{String(album.images.indexOf(item) + 1).padStart(2, "0")}</span></button>)}
      </div>
      <footer className={styles.footer}><p>Moments collected. Relationships remembered.</p>{!standalone && <Link href="/gallery">Explore the full album<ArrowUpRightIcon width={16} height={16} aria-hidden="true" /></Link>}</footer>
    </div>
    <dialog ref={dialog} className={styles.dialog} aria-labelledby={viewerTitleId} onClose={() => setSelected(null)} onClick={event => { if (event.target === event.currentTarget) setSelected(null); }} onKeyDown={event => { if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); } if (event.key === "ArrowRight") { event.preventDefault(); move(1); } }}>
      {photo && <div className={styles.viewer}><div className={styles.viewerBar}><p>THE CLOCKTOS ALBUM</p><button type="button" aria-label="Close photograph viewer" onClick={() => setSelected(null)}><XMarkIcon width={24} height={24} aria-hidden="true" /></button></div><div className={styles.viewerImage}><Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} unoptimized /></div><div className={styles.viewerBottom}><div aria-live="polite" aria-atomic="true"><p>{photo.category}</p><h2 id={viewerTitleId}>{photo.title}</h2><span>{(selected ?? 0) + 1} / {photos.length}</span></div><div className={styles.viewerControls}><button type="button" aria-label="Previous photograph" onClick={() => move(-1)}><ArrowLeftIcon width={20} height={20} aria-hidden="true" /></button><button type="button" aria-label="Next photograph" onClick={() => move(1)}><ArrowRightIcon width={20} height={20} aria-hidden="true" /></button></div></div></div>}
    </dialog>
  </section>;
}
