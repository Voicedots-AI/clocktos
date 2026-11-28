"use client";
import { useEffect, useRef } from "react";
import styles from "./hero.module.css";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const syncPlayback = () => {
      if (!video) return;
      if (!desktop.matches || motion.matches || connection?.saveData) {
        video.pause();
        if (video.hasAttribute("src")) { video.removeAttribute("src"); video.load(); }
      } else {
        if (!video.hasAttribute("src")) video.src = "/media/campus-life-enhanced.mp4";
        void video.play().catch(() => undefined);
      }
    };
    syncPlayback();
    motion.addEventListener("change", syncPlayback);
    desktop.addEventListener("change", syncPlayback);
    return () => { motion.removeEventListener("change", syncPlayback); desktop.removeEventListener("change", syncPlayback); };
  }, []);

  return <video
      ref={videoRef}
      className={styles.video}
      poster="/media/campus-life-enhanced-poster.webp"
      preload="none"
      muted
      loop
      playsInline
      aria-hidden="true"
    />
}
