"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../playhead.module.scss";

const FIELDS = [
  { label: "Project", value: "SHREEJAL_GIRI_REEL_2026" },
  { label: "Resolution", value: "1920x1080" },
  { label: "Frame rate", value: "24fps" },
  { label: "Color", value: "cyan/green push" },
];

const WORD = "SHREEJAL GIRI";

export default function Scene0NewProject() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        gsap.set(`.${styles.settingsField}`, { clipPath: "inset(0 0% 0 0)" });
        gsap.set(".scene0-letter", { opacity: 1, y: 0 });
      } else {
        // Plays once immediately on load, independent of scroll, so the
        // visitor's name is never hidden behind a "scroll to reveal" gate.
        gsap
          .timeline({ delay: 0.1 })
          .fromTo(
            `.${styles.settingsField}`,
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", stagger: 0.06, duration: 0.4, ease: "power2.out" }
          )
          .fromTo(
            ".scene0-letter",
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, stagger: 0.02, duration: 0.4, ease: "power2.out" },
            ">-0.2"
          );
      }

      if (!reduceMotion) {
        const isMobile = window.matchMedia("(max-width: 767px)").matches;
        ScrollTrigger.getById("scene0")?.kill();
        ScrollTrigger.create({
          id: "scene0",
          trigger: sectionRef.current,
          pin: true,
          start: "top top",
          end: isMobile ? "+=40%" : "+=60%",
          scrub: 0.3,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="scene0"
      ref={sectionRef}
      className={`${styles.scene} min-h-screen`}
    >
      <div className={styles.stage}>
        <div className={styles.settingsPanel}>
          {FIELDS.map((field) => (
            <div key={field.label} className={styles.settingsField}>
              <div className="text-[10px] uppercase tracking-widest text-foreground-soft/70">
                {field.label}
              </div>
              <div>{field.value}</div>
            </div>
          ))}
        </div>

        <h1 className="mt-8 flex flex-wrap gap-x-3 sm:gap-x-5 text-6xl font-semibold leading-none tracking-tight text-foreground sm:text-8xl">
          {WORD.split(" ").map((word, w) => (
            <span key={w} className="inline-flex">
              {word.split("").map((char, i) => (
                <span key={i} className="scene0-letter inline-block">
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <p className="mt-8 max-w-lg text-lg text-foreground-soft">
          Video editor. Graphic designer. Occasional robot builder.
        </p>
        <p className="mt-2 max-w-lg text-foreground-soft">
          This page runs like one of my timelines. Scroll is your transport
          control. Scrub down to play, scrub up to rewind.
        </p>
      </div>
    </section>
  );
}
