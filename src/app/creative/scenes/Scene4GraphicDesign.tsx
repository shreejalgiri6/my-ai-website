"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import styles from "../playhead.module.scss";

const KEYFRAME_COPY = [
  "Design is editing before there is footage yet.",
  "Every logo is a keyframe: one shape holding as much intent as it can.",
  "Identity systems built in Illustrator and Figma, then taken all the way to print-ready output in InDesign.",
  "Brand systems, poster series, title sequences and motion graphics built for other people's timelines.",
];

const KEYFRAME_POSITIONS = [0.05, 0.32, 0.6, 0.88];

export default function Scene4GraphicDesign() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      if (reduceMotion) {
        setActive(1);
        gsap.set(".scene4-wheel", { rotation: 90 });
        return;
      }

      const pathId = isMobile ? "#easeCurveMobile" : "#easeCurve";
      const pinDistance = isMobile ? 150 : 210;

      ScrollTrigger.getById("scene4")?.kill();
      const tl = gsap.timeline({
        scrollTrigger: {
          id: "scene4",
          trigger: sectionRef.current,
          pin: true,
          start: "top top",
          end: `+=${pinDistance}%`,
          scrub: 1,
        },
      });

      tl.to(".scene4-dot", {
        motionPath: { path: pathId, align: pathId, alignOrigin: [0.5, 0.5] },
        ease: "none",
      });

      tl.to(".scene4-wheel", { rotation: 180, ease: "none" }, 0);

      KEYFRAME_POSITIONS.forEach((pos, i) => {
        ScrollTrigger.getById(`scene4-kf${i}`)?.kill();
        ScrollTrigger.create({
          id: `scene4-kf${i}`,
          trigger: sectionRef.current,
          start: `top+=${pos * pinDistance}% top`,
          end: `top+=${(pos + 0.22) * pinDistance}% top`,
          onToggle: (self) => {
            if (self.isActive) setActive(i);
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="scene4" ref={sectionRef} className={`${styles.scene} min-h-screen`}>
      <div className={styles.stage}>
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal">
          V2 / Graphic Design
        </span>

        <div className="mt-8 grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-center">
          <svg viewBox="0 0 480 200" className={styles.easeCurveSvg} aria-hidden="true">
            <path
              id="easeCurve"
              className={styles.easeCurvePath}
              d="M20,180 C160,180 160,20 460,20"
            />
            <path
              id="easeCurveMobile"
              className={styles.easeCurvePath}
              d="M20,180 C20,100 20,100 20,20"
              opacity="0"
            />
            {KEYFRAME_POSITIONS.map((t, i) => (
              <circle
                key={i}
                cx={20 + t * 440}
                cy={180 - t * 160}
                r={4}
                fill="var(--line)"
                stroke="var(--foreground-soft)"
              />
            ))}
            <circle className={`scene4-dot ${styles.easeDot}`} cx={20} cy={180} r={7} />
          </svg>

          <svg viewBox="0 0 100 100" className={`scene4-wheel ${styles.colorWheel}`} aria-hidden="true">
            <circle cx="50" cy="50" r="44" fill="none" stroke="var(--line)" strokeWidth="2" />
            <path d="M50,50 L50,6 A44,44 0 0,1 88,72 Z" fill="var(--circuit-bright)" opacity="0.85" />
            <path d="M50,50 L88,72 A44,44 0 0,1 12,72 Z" fill="var(--signal-bright)" opacity="0.85" />
          </svg>
        </div>

        <div className="mt-10 min-h-[4rem]">
          <p className="max-w-xl text-xl text-foreground sm:text-2xl">
            {KEYFRAME_COPY[active]}
          </p>
        </div>

        <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-foreground-soft">
          Illustrator · InDesign · Figma · Brand Systems · Print &amp; Packaging
        </p>
      </div>
    </section>
  );
}
