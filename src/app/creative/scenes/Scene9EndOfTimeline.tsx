"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../playhead.module.scss";

export default function Scene9EndOfTimeline() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const loop = sectionRef.current?.querySelector(
        ".scene9-loop"
      ) as SVGPathElement | null;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!loop) return;
      const len = loop.getTotalLength();
      gsap.set(loop, {
        strokeDasharray: len,
        strokeDashoffset: reduceMotion ? 0 : len,
      });

      if (reduceMotion) return;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 70%",
        once: true,
        onEnter: () => {
          gsap.to(loop, { strokeDashoffset: 0, duration: 0.6, ease: "power2.out" });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="scene9"
      ref={sectionRef}
      className="flex min-h-[70vh] flex-col justify-center border-b border-line px-6 py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <svg viewBox="0 0 40 40" className={`scene9-loop-wrap ${styles.loopSvg} mx-auto`} aria-hidden="true">
          <path
            className={`scene9-loop ${styles.loopPath}`}
            d="M8,14 A12,12 0 1 1 8,26 M8,26 L8,18 M8,26 L16,26"
          />
        </svg>

        <p className="mt-6 font-mono text-xs uppercase tracking-[0.3em] text-signal">
          End of timeline
        </p>
        <p className="mt-4 font-mono text-sm text-foreground-soft">
          Runtime 00:07:42:18
        </p>
        <h2 className="mt-6 text-3xl font-semibold text-foreground sm:text-4xl">
          Loop, or scroll back up to scrub through again.
        </h2>
        <p className="mt-6 text-foreground-soft">
          Based in Nepal. Working with people wherever the render can reach.
        </p>
        <a
          href="/contact"
          data-cursor-hover
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-4 text-base font-medium text-background"
        >
          Get in touch
        </a>
      </div>
    </section>
  );
}
