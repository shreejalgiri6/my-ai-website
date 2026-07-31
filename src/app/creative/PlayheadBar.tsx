"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./playhead.module.scss";

const TOTAL_FRAMES = 11106; // 00:07:42:18 at 24fps

const TRACK_SEGMENTS = [
  { key: "video", from: 230 / 1390, to: 420 / 1390, cls: styles.segVideo },
  { key: "design", from: 510 / 1390, to: 680 / 1390, cls: styles.segDesign },
  { key: "robotics", from: 820 / 1390, to: 1010 / 1390, cls: styles.segRobotics },
];

function formatTimecode(progress: number) {
  const frames = Math.round(progress * TOTAL_FRAMES);
  const ff = frames % 24;
  const totalSeconds = Math.floor(frames / 24);
  const ss = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const mm = totalMinutes % 60;
  const hh = Math.floor(totalMinutes / 60);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
}

export default function PlayheadBar({
  rootId,
  active,
}: {
  rootId: string;
  active: boolean;
}) {
  const timecodeRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;
    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const root = document.getElementById(rootId);
      if (!root) return;

      const st = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: reduceMotion ? false : 0.2,
        onUpdate: (self) => {
          const p = self.progress;
          if (timecodeRef.current) {
            timecodeRef.current.textContent = formatTimecode(p);
          }
          if (fillRef.current) {
            fillRef.current.style.width = `${p * 100}%`;
          }
          if (dotRef.current) {
            dotRef.current.style.left = `${p * 100}%`;
          }
          if (containerRef.current) {
            containerRef.current.classList.toggle(styles.docked, p >= 0.995);
          }
        },
      });

      if (reduceMotion) {
        st.disable();
        if (timecodeRef.current) timecodeRef.current.textContent = "00:00:00:00";
      }
    });

    return () => ctx.revert();
  }, [rootId, active]);

  return (
    <div ref={containerRef} className={styles.playheadBar}>
      <Link
        href="/"
        data-cursor-hover
        className="shrink-0 text-foreground-soft transition-colors hover:text-foreground"
        aria-label="Back to shreejalgiri.dev"
      >
        ◂ shreejalgiri
      </Link>
      <span ref={timecodeRef} className={styles.timecode}>
        00:00:00:00
      </span>
      <div className={styles.ruler}>
        <div className={styles.rulerSegments}>
          {TRACK_SEGMENTS.map((seg) => (
            <div
              key={seg.key}
              className={seg.cls}
              style={{
                position: "absolute",
                left: `${seg.from * 100}%`,
                width: `${(seg.to - seg.from) * 100}%`,
              }}
            />
          ))}
        </div>
        <div ref={fillRef} className={styles.rulerFill} />
        <div ref={dotRef} className={styles.playheadDot} />
      </div>
      <span className="hidden font-mono text-[10px] uppercase tracking-widest sm:inline">
        Playhead
      </span>
    </div>
  );
}
