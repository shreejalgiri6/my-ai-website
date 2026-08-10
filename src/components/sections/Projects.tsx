"use client";

import { ArrowUpRight } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import Reveal from "@/components/ui/Reveal";

const PROJECTS = [
  {
    tag: "Video",
    title: "Short-form brand edits",
    desc: "Fast-paced cuts built for retention on social platforms.",
  },
  {
    tag: "Design",
    title: "Visual identity systems",
    desc: "Logo, type, and color systems designed to scale across media.",
  },
  {
    tag: "Robotics",
    title: "Sensor-driven mini builds",
    desc: "Small mechatronic prototypes exploring sense-decide-act loops.",
  },
];

export default function Projects() {
  return (
    <section id="work" className="border-b border-line px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-circuit">
            04 / Work
          </span>
          <h2 className="mt-4 max-w-xl text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Selected directions
          </h2>
          <p className="mt-5 max-w-lg text-foreground-soft">
            Case studies are being finalized. Here&apos;s the shape of what&apos;s
            coming.
          </p>
        </Reveal>

        <RevealGroup className="mt-16 divide-y divide-line border-y border-line">
          {PROJECTS.map((project) => (
            <RevealItem key={project.title}>
              <article
                data-cursor-hover
                aria-label={`${project.title} (${project.tag})`}
                className="group flex flex-col gap-3 py-8 transition-colors sm:flex-row sm:items-center sm:justify-between sm:py-10"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-signal">
                    {project.tag}
                  </span>
                  <h3 className="text-2xl font-medium text-foreground transition-colors group-hover:text-circuit sm:text-3xl">
                    {project.title}
                  </h3>
                </div>
                <div className="flex items-center justify-between gap-6 sm:justify-end">
                  <p className="max-w-xs text-sm text-foreground-soft">
                    {project.desc}
                  </p>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-foreground-soft transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-circuit" />
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
