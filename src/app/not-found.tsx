"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import styles from "./not-found.module.scss";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-32 text-center">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-mono text-xs uppercase tracking-[0.3em] text-signal"
      >
        Error 404
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`${styles.glitch} relative mt-6 select-none font-mono text-8xl font-bold tracking-tight text-foreground sm:text-9xl`}
      >
        <span aria-hidden className="absolute -left-[2px] top-0 text-circuit-bright/40 [clip-path:inset(0_0_55%_0)]">
          404
        </span>
        <span aria-hidden className="absolute -right-[2px] top-0 text-signal-bright/40 [clip-path:inset(45%_0_0_0)]">
          404
        </span>
        404
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-6 max-w-sm text-foreground-soft"
      >
        This route doesn&apos;t resolve. Wrong wire, dead end, or the page just
        never made it off the breadboard.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-10"
      >
        <Link
          href="/"
          data-cursor-hover
          className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          Back to safety
        </Link>
      </motion.div>
    </main>
  );
}
