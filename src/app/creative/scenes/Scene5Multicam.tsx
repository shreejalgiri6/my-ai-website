"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../playhead.module.scss";

const MONITORS_DESKTOP_START = [
  { x: 100, y: 100 },
  { x: 300, y: 100 },
  { x: 100, y: 300 },
  { x: 300, y: 300 },
];

const MONITORS_DESKTOP_TARGET = [
  { x: 200, y: 370, rotation: 0 },
  { x: 205, y: 280, rotation: -8 },
  { x: 250, y: 175, rotation: -35 },
  { x: 285, y: 80, rotation: -55 },
];

const MONITORS_MOBILE_START = [
  { x: 200, y: 60 },
  { x: 200, y: 160 },
  { x: 200, y: 260 },
  { x: 200, y: 360 },
];

export default function Scene5Multicam() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const traces = gsap.utils.toArray<SVGPathElement>(".scene5-trace");
      const traceLengths = traces.map((t) => t.getTotalLength());
      traces.forEach((t, i) => {
        gsap.set(t, { strokeDasharray: traceLengths[i], strokeDashoffset: traceLengths[i] });
      });

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      if (reduceMotion) {
        traces.forEach((t) => gsap.set(t, { strokeDashoffset: 0 }));
        MONITORS_DESKTOP_TARGET.forEach((_, i) => {
          gsap.set(`.scene5-monitor-${i}`, { rotation: -20 });
        });
        return;
      }

      const targets = isMobile
        ? MONITORS_MOBILE_START.map((p, i) => ({
            x: p.x,
            y: p.y,
            rotation: [0, -10, -25, -40][i],
          }))
        : MONITORS_DESKTOP_TARGET;

      ScrollTrigger.getById("scene5")?.kill();
      const tl = gsap.timeline({
        scrollTrigger: {
          id: "scene5",
          trigger: sectionRef.current,
          pin: true,
          start: "top top",
          end: "+=140%",
          scrub: 1,
        },
      });

      targets.forEach((target, i) => {
        tl.to(
          `.scene5-monitor-${i}`,
          { x: target.x, y: target.y, rotation: target.rotation, ease: "none" },
          i * 0.12
        ).to(traces[i], { strokeDashoffset: 0, ease: "none" }, i * 0.12);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const starts = MONITORS_DESKTOP_START;

  return (
    <section id="scene5" ref={sectionRef} className={`${styles.scene} min-h-screen`}>
      <div className={styles.stage}>
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-circuit">
          Multicam, reconfigured
        </span>

        <svg viewBox="0 0 400 400" className="mx-auto mt-6 w-full max-w-md" aria-hidden="true">
          {starts.map((pos, i) => (
            <g
              key={i}
              className={`scene5-monitor-${i} ${styles.monitorGroup}`}
              transform={`translate(${pos.x}, ${pos.y})`}
            >
              <path
                className={`scene5-trace ${styles.circuitTrace}`}
                d={`M0,0 h${20 + i * 6} v${-14 - i * 4}`}
              />
              <rect x={-34} y={-24} width={68} height={48} rx={6} className={styles.monitorBezel} />
              <text
                x={0}
                y={5}
                textAnchor="middle"
                fontFamily="var(--font-jetbrains), monospace"
                fontSize="11"
                fill="var(--foreground-soft)"
              >
                {`ANGLE ${i + 1}`}
              </text>
            </g>
          ))}
        </svg>

        <p className="mx-auto mt-10 max-w-lg text-center text-foreground-soft">
          Angle 1. Angle 2. Angle 3. Angle 4. Somewhere around the third
          rebuild of a camera slider, footage and hardware stopped being
          different problems. Both are just questions of what moves, when,
          and how smoothly it gets there.
        </p>
      </div>
    </section>
  );
}
