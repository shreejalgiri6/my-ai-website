"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "@/components/ui/Reveal";

const STAGES = [
  {
    tag: "01",
    title: "Sense",
    detail: "Reading the world through sensors — light, distance, motion.",
  },
  {
    tag: "02",
    title: "Process",
    detail: "Microcontroller logic decides what the input actually means.",
  },
  {
    tag: "03",
    title: "Actuate",
    detail: "Motors, servos, and mechanisms turn a decision into motion.",
  },
  {
    tag: "04",
    title: "Iterate",
    detail: "Every prototype fails informatively — then it's rebuilt.",
  },
];

export default function Robotics() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.4"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="robotics"
      ref={containerRef}
      className="relative overflow-hidden border-b border-line px-6 py-28 sm:py-36"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal">
            03 / Interest
          </span>
          <h2 className="mt-4 max-w-xl text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Robotics &amp; Mechatronics
          </h2>
          <p className="mt-5 max-w-lg text-foreground-soft">
            The loop I keep coming back to outside of client work — a small,
            closed circuit of sensing, deciding, and moving.
          </p>
        </Reveal>

        <div className="relative mt-20 grid gap-10 md:grid-cols-[auto_1fr] md:gap-16">
          <div className="relative hidden w-14 md:block">
            <svg
              width="56"
              height="100%"
              viewBox="0 0 56 640"
              fill="none"
              className="absolute inset-0 h-full"
              preserveAspectRatio="none"
            >
              <path
                d="M28 0 V640"
                stroke="var(--line)"
                strokeWidth="2"
                strokeDasharray="2 6"
                strokeLinecap="round"
              />
              <motion.path
                d="M28 0 V640"
                stroke="var(--circuit-bright)"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ pathLength }}
              />
            </svg>
          </div>

          <div className="space-y-14">
            {STAGES.map((stage, i) => (
              <Reveal key={stage.tag} delay={i * 0.05}>
                <div className="relative flex items-start gap-6">
                  <span className="relative z-10 hidden h-3 w-3 shrink-0 -translate-x-[calc(3.5rem+7px)] rounded-full border-2 border-circuit-bright bg-background md:block" />
                  <span className="font-mono text-sm text-foreground-soft md:hidden">
                    {stage.tag}
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold text-foreground">
                      {stage.title}
                    </h3>
                    <p className="mt-2 max-w-md text-foreground-soft">
                      {stage.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
