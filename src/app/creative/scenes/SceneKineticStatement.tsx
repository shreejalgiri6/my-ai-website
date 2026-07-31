"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

const STATEMENT =
  "Every discipline here runs on the same principle: understand the system before you touch it.";

function Word({
  word,
  progress,
  range,
  reduceMotion,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  reduceMotion: boolean;
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span
      style={reduceMotion ? undefined : { opacity }}
      className="inline-block text-foreground"
    >
      {word}
    </motion.span>
  );
}

export default function SceneKineticStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.15"],
  });

  useEffect(() => {
    const check = () =>
      setReduceMotion(
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    const id = setTimeout(check, 0);
    return () => clearTimeout(id);
  }, []);

  const words = STATEMENT.split(" ");

  return (
    <section
      id="statement"
      ref={ref}
      className="flex min-h-[70vh] items-center border-b border-line px-6 py-24"
    >
      <div className="mx-auto max-w-4xl text-center">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-circuit">
          Between the tracks
        </span>
        <p className="mt-6 flex flex-wrap justify-center gap-x-3 gap-y-1 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word
                key={word + i}
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
                reduceMotion={reduceMotion}
              />
            );
          })}
        </p>
      </div>
    </section>
  );
}
