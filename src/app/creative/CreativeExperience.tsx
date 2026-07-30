"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./creative.module.scss";

const PANELS = [
  {
    tag: "Video",
    title: "Cut for retention",
    detail:
      "Pacing built around the first three seconds. Every trim earns its place or it goes.",
    accent: "var(--circuit-bright)",
  },
  {
    tag: "Design",
    title: "Systems over screens",
    detail:
      "Type, color, and spacing decided once, then reused everywhere so nothing feels improvised.",
    accent: "var(--signal-bright)",
  },
  {
    tag: "Motion",
    title: "Motivated movement",
    detail:
      "Animation that explains hierarchy or state, not decoration bolted on afterward.",
    accent: "var(--circuit-bright)",
  },
  {
    tag: "Robotics",
    title: "Sense, decide, move",
    detail:
      "Small closed-loop builds: a sensor reading turned into a physical, motorized response.",
    accent: "var(--signal-bright)",
  },
];

const HEADLINE = "Creative work, built like a system.";

function ScrubHeadline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.2"],
  });

  const words = HEADLINE.split(" ");

  return (
    <div ref={ref} className="mx-auto max-w-4xl px-6 py-40 text-center">
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal">
        The creative page
      </span>
      <h1 className="mt-6 flex flex-wrap justify-center gap-x-3 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
        {words.map((word, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          return (
            <Word
              key={word + i}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
            />
          );
        })}
      </h1>
    </div>
  );
}

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const y = useTransform(progress, range, [16, 0]);
  return (
    <motion.span style={{ opacity, y }} className="inline-block text-foreground">
      {word}
    </motion.span>
  );
}

export default function CreativeExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;

      const scrollLength = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -scrollLength(),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${scrollLength()}`,
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressFillRef.current) {
              progressFillRef.current.style.width = `${self.progress * 100}%`;
            }
          },
        },
      });

      const panels = gsap.utils.toArray<HTMLElement>(
        track.querySelectorAll(`.${styles.panel}`)
      );
      panels.forEach((panel) => {
        gsap.fromTo(
          panel,
          { opacity: 0.35, scale: 0.92 },
          {
            opacity: 1,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left 85%",
              end: "left 35%",
              scrub: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <ScrubHeadline />

      <div ref={containerRef} className="relative h-screen overflow-hidden">
        <div className={styles.progressTrack}>
          <div ref={progressFillRef} className={styles.progressFill} />
        </div>

        <div className="flex h-full items-center pl-6 sm:pl-16">
          <div ref={trackRef} className={styles.track}>
            {PANELS.map((panel, i) => (
              <div
                key={panel.title}
                className={styles.panel}
                style={{ ["--accent" as string]: panel.accent }}
              >
                <span className={styles.index}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-signal">
                  {panel.tag}
                </span>
                <h3 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
                  {panel.title}
                </h3>
                <p className="mt-3 max-w-sm text-foreground-soft">
                  {panel.detail}
                </p>
              </div>
            ))}
            <div
              className={styles.panel}
              style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <a
                href="/contact"
                data-cursor-hover
                className="rounded-full bg-foreground px-8 py-4 text-base font-medium text-background"
              >
                Start a project
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
