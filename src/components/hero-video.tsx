"use client";
import { useEffect, useRef } from "react";
import styles from "./hero.module.css";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const syncPlayback = () => {
      if (!video) return;
      if (motion.matches || connection?.saveData) video.pause();
      else void video.play().catch(() => undefined);
    };
    syncPlayback();
    motion.addEventListener("change", syncPlayback);
    return () => motion.removeEventListener("change", syncPlayback);
  }, []);

  return <video
      ref={videoRef}
      className={styles.video}
      src="/media/campus-life-enhanced.mp4"
      poster="/media/campus-life-enhanced-poster.webp"
      preload="none"
      muted
      loop
      playsInline
      aria-hidden="true"
    />
}
