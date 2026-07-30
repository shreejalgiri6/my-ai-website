"use client";

import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-b border-line px-6 py-28 sm:py-36"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="relative mx-auto max-w-6xl text-center">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-circuit">
            05 / Contact
          </span>
          <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-6xl">
            Have an edit, a design,
            <br /> or a build in mind?
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex justify-center">
            <MagneticButton
              href="mailto:hello@shreejalgiri.com.np"
              className="cursor-pointer"
            >
              <span
                data-cursor-hover
                className="group flex items-center gap-3 rounded-full bg-foreground px-8 py-4 text-base font-medium text-background transition-colors"
              >
                Say hello
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
