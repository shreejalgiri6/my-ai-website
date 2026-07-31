"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../playhead.module.scss";

const CUTS = [
  "Cut 01: Pace is a decision, not an accident.",
  "Cut 02: If a transition calls attention to itself, it has to earn that attention.",
  "Cut 03: The unglamorous parts, proxies, offline edits, timecode logs, are where good editing actually happens.",
];

const FRAME_COUNT = 7;

export default function Scene2VideoEdit() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const canvas = canvasRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      function resizeCanvas() {
        if (!canvas) return;
        const rect = canvas.parentElement!.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = 90 * dpr;
      }
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);

      function drawWave(progress: number) {
        if (!canvas) return;
        const c = canvas.getContext("2d");
        if (!c) return;
        const w = canvas.width;
        const h = canvas.height;
        c.clearRect(0, 0, w, h);
        c.strokeStyle = "rgba(8, 145, 178, 0.6)";
        c.lineWidth = 2 * dpr;
        c.beginPath();
        const bars = 64;
        for (let i = 0; i < bars; i++) {
          const x = (i / bars) * w;
          const n = Math.sin(progress * 40 + i * 0.6) * Math.cos(i * 0.3);
          const barH = (Math.abs(n) * 0.4 + 0.08) * h;
          c.moveTo(x, h / 2 - barH / 2);
          c.lineTo(x, h / 2 + barH / 2);
        }
        c.stroke();

        c.strokeStyle = "rgba(22, 163, 74, 0.9)";
        c.lineWidth = 2 * dpr;
        c.beginPath();
        c.moveTo(progress * w, 0);
        c.lineTo(progress * w, h);
        c.stroke();
      }

      drawWave(0);

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      if (reduceMotion) {
        gsap.set(".scene2-cut", { opacity: (i) => (i === 0 ? 1 : 0) });
        drawWave(0.5);
      } else {
        ScrollTrigger.getById("scene2")?.kill();
        const tl = gsap.timeline({
          scrollTrigger: {
            id: "scene2",
            trigger: sectionRef.current,
            pin: true,
            start: "top top",
            end: isMobile ? "+=130%" : "+=190%",
            scrub: 1,
            onUpdate: (self) => drawWave(self.progress),
          },
        });

        tl.to(".scene2-filmstrip", {
          xPercent: isMobile ? -30 : -60,
          ease: "none",
        });

        tl.to(".scene2-cut-0", { opacity: 1, duration: 0.05 }, 0.02)
          .to(".scene2-cut-0", { opacity: 0, duration: 0.05 }, 0.32)
          .to(".scene2-cut-1", { opacity: 1, duration: 0.05 }, 0.36)
          .to(".scene2-cut-1", { opacity: 0, duration: 0.05 }, 0.64)
          .to(".scene2-cut-2", { opacity: 1, duration: 0.05 }, 0.68);
      }

      return () => window.removeEventListener("resize", resizeCanvas);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="scene2" ref={sectionRef} className={`${styles.scene} min-h-screen`}>
      <div className={styles.stage}>
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-circuit">
          V1 / Video Edit
        </span>

        <div className={styles.filmstripViewport}>
          <div className={`scene2-filmstrip ${styles.filmstrip}`}>
            {Array.from({ length: FRAME_COUNT }).map((_, i) => (
              <div key={i} className={styles.frame}>
                <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
                  <path
                    d="M4 4 H12 M4 4 V12 M36 4 H28 M36 4 V12 M4 36 H12 M4 36 V28 M36 36 H28 M36 36 V28"
                    stroke="var(--foreground-soft)"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </div>
            ))}
          </div>
        </div>

        <canvas ref={canvasRef} className={styles.waveCanvas} aria-hidden="true" />

        <div className={styles.cutCardStack}>
          {CUTS.map((cut, i) => (
            <p key={i} className={`scene2-cut scene2-cut-${i} ${styles.cutCard}`}>
              {cut}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
