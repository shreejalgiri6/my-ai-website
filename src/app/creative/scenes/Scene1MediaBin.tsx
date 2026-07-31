"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import styles from "../playhead.module.scss";

const CLIPS = [
  {
    key: "video",
    file: "VIDEO_EDIT.mov",
    desc: "Clips from six years of freelance and agency cutting.",
    lane: styles.clipVideo,
  },
  {
    key: "design",
    file: "GRAPHIC_DESIGN.ai",
    desc: "Identity systems, posters, motion graphics for other people's timelines.",
    lane: styles.clipDesign,
  },
  {
    key: "robotics",
    file: "ROBOTICS_MECHATRONICS.step",
    desc: "Servos, sensors, small machines that behave.",
    lane: styles.clipRobotics,
  },
];

export default function Scene1MediaBin() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
    ScrollTrigger.getById("scene1")?.kill();
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      if (reduceMotion) {
        gsap.set(".scene1-icon, .scene1-icon-mobile", { opacity: 1 });
        gsap.set(".scene1-clip", { opacity: 1, scale: 1, width: "70%" });
        return;
      }

      if (isMobile) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              end: "bottom 60%",
              scrub: 0.5,
            },
          })
          .fromTo(
            ".scene1-icon-mobile",
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, stagger: 0.2, ease: "none" }
          )
          .to(
            ".scene1-clip",
            { opacity: 1, scale: 1, width: "70%", stagger: 0.2, ease: "none" },
            "<"
          );
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          id: "scene1",
          trigger: sectionRef.current,
          pin: true,
          start: "top top",
          end: "+=130%",
          scrub: 1,
        },
      });

      CLIPS.forEach((clip, i) => {
        const label = i === 0 ? 0.2 : i === 1 ? 0.55 : 0.85;
        tl.to(
          `.scene1-icon-${clip.key}`,
          {
            motionPath: {
              path: `#dropPath-${clip.key}`,
              align: `#dropPath-${clip.key}`,
              alignOrigin: [0.5, 0.5],
            },
            ease: "back.out(1.4)",
            duration: 0.15,
          },
          label
        ).to(
          `.scene1-clip-${clip.key}`,
          { opacity: 1, scale: 1, width: "70%", ease: "none", duration: 0.1 },
          label + 0.1
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="bin" ref={sectionRef} className={`${styles.scene} min-h-screen`}>
      <div className={styles.stage}>
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal">
          Media Bin / 3 clips
        </span>

        <svg
          viewBox="0 0 800 260"
          className="mt-6 hidden w-full md:block"
          aria-hidden="true"
        >
          <path
            id="dropPath-video"
            d="M120,40 C120,120 260,150 260,150"
            fill="none"
            stroke="transparent"
          />
          <path
            id="dropPath-design"
            d="M400,40 C400,120 400,180 400,180"
            fill="none"
            stroke="transparent"
          />
          <path
            id="dropPath-robotics"
            d="M680,40 C680,120 540,210 540,210"
            fill="none"
            stroke="transparent"
          />

          {["video", "design", "robotics"].map((key, i) => (
            <g
              key={key}
              className={`scene1-icon scene1-icon-${key}`}
              transform={`translate(${120 + i * 280}, 40)`}
            >
              <rect
                x={-28}
                y={-18}
                width={56}
                height={36}
                rx={6}
                className={styles.monitorBezel}
              />
              <circle cx={0} cy={0} r={4} fill="var(--circuit-bright)" />
            </g>
          ))}
        </svg>

        <div className={styles.binGrid}>
          {CLIPS.map((clip) => (
            <div key={clip.key} className="scene1-icon-mobile">
              <p className="font-mono text-sm text-foreground">{clip.file}</p>
              <p className="mt-1 text-sm text-foreground-soft">{clip.desc}</p>
            </div>
          ))}
        </div>

        <div className={styles.tracks}>
          {CLIPS.map((clip) => (
            <div key={clip.key} className={styles.trackLane}>
              <div
                className={`scene1-clip scene1-clip-${clip.key} ${styles.clipBlock} ${clip.lane}`}
              />
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-lg text-foreground-soft">
          Three different file types. I have never treated them as separate
          departments. They all get cut, graded and assembled the same way:
          find the rhythm, then commit to a cut.
        </p>
      </div>
    </section>
  );
}
