"use client";

import { motion } from "framer-motion";
import Reveal, { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import Marquee from "@/components/ui/Marquee";
import { Clapperboard, Palette, Cpu } from "lucide-react";

const SKILL_GROUPS = [
  {
    icon: Clapperboard,
    title: "Video Editing",
    blurb: "Pacing, color, and sound-design driven edits",
    skills: [
      { name: "Timeline editing & pacing", level: 90 },
      { name: "Color grading", level: 80 },
      { name: "Sound design & mixing", level: 75 },
      { name: "Motion graphics", level: 70 },
    ],
  },
  {
    icon: Palette,
    title: "Graphic Design",
    blurb: "Systems-first visual design, from identity to print-ready output",
    skills: [
      { name: "Brand & identity design", level: 85 },
      { name: "Layout & typography", level: 88 },
      { name: "Illustration & icon systems", level: 72 },
      { name: "UI visual design", level: 78 },
      { name: "Print & packaging design", level: 70 },
    ],
  },
  {
    icon: Cpu,
    title: "Robotics & Mechatronics",
    blurb: "Where hardware meets logic",
    skills: [
      { name: "Circuit fundamentals", level: 70 },
      { name: "Sensors & actuators", level: 68 },
      { name: "Microcontroller programming", level: 65 },
      { name: "Mechanical assembly", level: 72 },
    ],
  },
];

const TAGS = [
  "Premiere Pro",
  "After Effects",
  "DaVinci Resolve",
  "Photoshop",
  "Illustrator",
  "InDesign",
  "Figma",
  "Brand Systems",
  "Arduino",
  "Servo Control",
  "Sensor Networks",
  "Color Theory",
  "Motion Design",
  "Circuit Design",
];

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-circuit">
            02 / Skills
          </span>
          <h2 className="mt-4 max-w-lg text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Creative tools, technical instincts.
          </h2>
        </Reveal>

        <RevealGroup className="mt-16 grid gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <RevealItem key={group.title}>
              <div className="group h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-circuit-bright/60">
                <group.icon className="h-6 w-6 text-circuit" strokeWidth={1.75} />
                <h3 className="mt-4 text-xl font-semibold text-foreground">
                  {group.title}
                </h3>
                <p className="mt-1 text-sm text-foreground-soft">
                  {group.blurb}
                </p>

                <div className="mt-6 space-y-4">
                  {group.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className="text-foreground-soft">
                          {skill.name}
                        </span>
                        <span className="font-mono text-foreground-soft">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-circuit to-signal-bright"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <div className="mt-16 border-y border-line py-6">
        <Marquee speed={26}>
          {TAGS.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-3 font-mono text-sm text-foreground-soft"
            >
              {tag}
              <span className="h-1 w-1 rounded-full bg-signal-bright" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
