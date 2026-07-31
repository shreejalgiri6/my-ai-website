"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../playhead.module.scss";

const TILES = [
  { file: "REEL_2025.mov", desc: "Short-form edit reel, 0:52" },
  { file: "NAMASTE_BRANDING.ai", desc: "Visual identity system, 2024" },
  { file: "SLIDER_MK3.step", desc: "Camera slider build log" },
  { file: "TITLE_SEQUENCES.mp4", desc: "Kinetic type and lower thirds" },
  { file: "ARM_V2.step", desc: "Robotics prototype, ongoing" },
];

export default function Scene8Exports() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const tiles = gsap.utils.toArray<HTMLElement>(".scene8-tile");

      if (reduceMotion) {
        gsap.set(tiles, { opacity: 1, x: 0, scale: 1 });
        return;
      }

      const border = sectionRef.current?.querySelector(
        ".scene8-border"
      ) as SVGRectElement | null;
      if (border) {
        const len = border.getTotalLength();
        gsap.set(border, { strokeDasharray: len, strokeDashoffset: len });
      }

      ScrollTrigger.getAll()
        .filter((st) => tiles.includes(st.trigger as HTMLElement))
        .forEach((st) => st.kill());

      ScrollTrigger.batch(tiles, {
        start: "top 88%",
        onEnter: (batch) => {
          batch.forEach((el, i) => {
            const variant = tiles.indexOf(el as HTMLElement) % 3;
            if (variant === 0) {
              gsap.to(el, { opacity: 1, x: 0, duration: 0.5, delay: i * 0.08, ease: "power2.out" });
            } else if (variant === 1) {
              gsap.to(el, { opacity: 1, scale: 1, duration: 0.5, delay: i * 0.08, ease: "back.out(1.4)" });
            } else {
              gsap.to(el, { opacity: 1, x: 0, scale: 1, duration: 0.5, delay: i * 0.08, ease: "power2.out" });
            }
          });
          if (border) {
            gsap.to(border, { strokeDashoffset: 0, duration: 0.8, ease: "power2.out" });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="scene8" ref={sectionRef} className={`${styles.scene} py-24`}>
      <div className={styles.stage}>
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-circuit">
          Exports / 5 items
        </span>
        <p className="mt-3 max-w-lg text-foreground-soft">
          Want something cut, designed, or built. Press play.
        </p>

        <div className={`mt-8 ${styles.exportGrid}`}>
          {TILES.map((tile, i) => (
            <div
              key={tile.file}
              className={`scene8-tile ${styles.exportTile}`}
              style={
                i === 0
                  ? { opacity: 0, transform: "translateX(-40px)" }
                  : i === 1
                    ? { opacity: 0, transform: "scale(0.9)" }
                    : { opacity: 0, transform: "translateX(-40px) scale(0.96)" }
              }
            >
              {i === 0 && (
                <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
                  <rect
                    className="scene8-border"
                    x={1}
                    y={1}
                    width="calc(100% - 2px)"
                    height="calc(100% - 2px)"
                    rx={14}
                    fill="none"
                    stroke="var(--circuit-bright)"
                    strokeWidth={1.5}
                  />
                </svg>
              )}
              <div className="relative flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-signal-bright" />
                <p className="font-mono text-sm text-foreground">{tile.file}</p>
              </div>
              <p className="relative mt-2 text-sm text-foreground-soft">{tile.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
