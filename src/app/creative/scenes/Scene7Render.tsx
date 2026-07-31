"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../playhead.module.scss";

export default function Scene7Render() {
  const sectionRef = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        gsap.set(".scene7-band", { scaleX: 1 });
        gsap.set(".scene7-master", { opacity: 1 });
        if (counterRef.current) counterRef.current.textContent = "100%";
        return;
      }

      ScrollTrigger.getById("scene7")?.kill();
      const tl = gsap.timeline({
        scrollTrigger: {
          id: "scene7",
          trigger: sectionRef.current,
          pin: true,
          start: "top top",
          end: "+=130%",
          scrub: 1,
          onUpdate: (self) => {
            if (counterRef.current) {
              counterRef.current.textContent = `${Math.round(self.progress * 100)}%`;
            }
          },
        },
      });

      tl.to(".scene7-band", { scaleX: 1, stagger: 0.15, ease: "none" }).to(
        ".scene7-master",
        { opacity: 1, ease: "none" },
        ">-0.1"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="scene7" ref={sectionRef} className={`${styles.scene} min-h-[70vh]`}>
      <div className={styles.stage}>
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-circuit">
          Rendering the master file
        </span>

        <div className="mt-4 flex items-baseline gap-3">
          <span className="font-mono text-xs text-foreground-soft">
            Merging V1, V2, A2 ...
          </span>
          <span ref={counterRef} className="font-mono text-sm text-foreground">
            0%
          </span>
        </div>

        <div className={styles.bands}>
          <div className={styles.band}>
            <div className={`scene7-band ${styles.bandFillVideo}`} />
          </div>
          <div className={styles.band}>
            <div className={`scene7-band ${styles.bandFillDesign}`} />
          </div>
          <div className={styles.band}>
            <div className={`scene7-band ${styles.bandFillRobotics}`} />
          </div>
          <div className={styles.band} style={{ height: 22 }}>
            <div className={`scene7-master ${styles.bandFillMaster}`} />
          </div>
        </div>

        <p className="mt-8 max-w-lg text-foreground-soft">
          These were never three separate skill sets. They are three tracks
          in the same sequence, video, design and small working machines,
          all cut to the same internal clock.
        </p>
      </div>
    </section>
  );
}
