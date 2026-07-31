"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../playhead.module.scss";

export default function Scene3Razor() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      const blade = sectionRef.current?.querySelector(
        ".scene3-blade"
      ) as SVGPathElement | null;
      const bladeLength = blade?.getTotalLength() ?? 0;

      if (blade) {
        gsap.set(blade, {
          strokeDasharray: bladeLength,
          strokeDashoffset: reduceMotion ? 0 : bladeLength,
        });
      }

      if (reduceMotion) {
        gsap.set(".scene3-top", { clipPath: "polygon(0 0, 100% 0, 100% 48%, 0 52%)" });
        gsap.set(".scene3-bottom", { clipPath: "polygon(0 52%, 100% 48%, 100% 100%, 0 100%)" });
        return;
      }

      ScrollTrigger.getById("scene3")?.kill();
      gsap
        .timeline({
          scrollTrigger: {
            id: "scene3",
            trigger: sectionRef.current,
            pin: true,
            start: "top top",
            end: isMobile ? "+=60%" : "+=90%",
            scrub: 0.5,
          },
        })
        .to(blade, { strokeDashoffset: 0, ease: "none" })
        .to(
          ".scene3-top",
          {
            clipPath: "polygon(0 0, 100% 0, 100% 20%, 0 5%)",
            x: -30,
            y: -30,
            ease: "none",
          },
          ">-0.1"
        )
        .to(
          ".scene3-bottom",
          {
            clipPath: "polygon(0 95%, 100% 80%, 100% 100%, 0 100%)",
            x: 30,
            y: 30,
            ease: "none",
          },
          "<"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="scene3" ref={sectionRef} className={`${styles.scene} min-h-[60vh]`}>
      <div className={styles.razorStage}>
        <div className={`scene3-top ${styles.splitPanel} ${styles.splitTop} bg-surface`}>
          <span className="font-mono text-6xl font-bold text-foreground sm:text-8xl">
            CUT.
          </span>
        </div>
        <div className={`scene3-bottom ${styles.splitPanel} ${styles.splitBottom} bg-background`}>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-foreground-soft">
            Razor tool, blade down
          </span>
        </div>
        <svg className={styles.bladeSvg} viewBox="0 0 800 400" preserveAspectRatio="none" aria-hidden="true">
          <path
            className="scene3-blade"
            d="M40,360 L760,40"
            fill="none"
            stroke="var(--signal-bright)"
            strokeWidth="3"
          />
        </svg>
      </div>
    </section>
  );
}
