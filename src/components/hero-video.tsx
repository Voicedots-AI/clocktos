"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./hero.module.css";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const syncPlayback = () => {
      if (!video) return;
      if (motion.matches || connection?.saveData) video.pause();
      else void video.play().catch(() => setPlaying(false));
    };
    syncPlayback();
    motion.addEventListener("change", syncPlayback);
    return () => motion.removeEventListener("change", syncPlayback);
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  return <>
    <video
      ref={videoRef}
      className={styles.video}
      src="/media/campus-life.mp4"
      poster="/media/campus-life-poster.webp"
      preload="none"
      muted
      loop
      playsInline
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onError={() => { setFailed(true); setPlaying(false); }}
    />
    {!failed && <button type="button" className={styles.videoControl} onClick={togglePlayback} aria-label={playing ? "Pause background video" : "Play background video"}>
      <span aria-hidden="true">{playing ? "Ⅱ" : "▷"}</span>
      {playing ? "Pause video" : "Play video"}
    </button>}
  </>;
}
