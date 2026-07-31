"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import styles from "./playhead.module.scss";

const TOTAL_FRAMES = 11106; // 00:07:42:18 at 24fps

const TRACK_SEGMENTS = [
  { key: "video", from: 230 / 1500, to: 420 / 1500, cls: styles.segVideo },
  { key: "design", from: 510 / 1500, to: 720 / 1500, cls: styles.segDesign },
  { key: "robotics", from: 930 / 1500, to: 1120 / 1500, cls: styles.segRobotics },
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

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      if (timecodeRef.current) timecodeRef.current.textContent = "00:00:00:00";
      return;
    }

    // Driven by the real document scroll ratio rather than a ScrollTrigger
    // "bottom bottom" measurement, since #playhead-root itself contains
    // other pinned ScrollTriggers: measuring a wrapper's bottom while its
    // own children are still resolving their pin-spacer heights is a known
    // circular-measurement trap that under-reports total scroll length.
    let raf = 0;

    function update() {
      raf = 0;
      const root = document.getElementById(rootId);
      if (!root) return;
      const maxScroll = Math.max(
        root.scrollHeight + root.offsetTop - window.innerHeight,
        1
      );
      const p = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);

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
    }

    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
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
