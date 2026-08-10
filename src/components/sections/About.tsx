"use client";

import Reveal from "@/components/ui/Reveal";
import LiveStatus from "@/components/ui/LiveStatus";

const TERMINAL_LINES = [
  { prompt: "whoami", output: "Shreejal Giri" },
  {
    prompt: "cat focus.txt",
    output: "video editing · graphic design · motion design · robotics",
  },
  {
    prompt: "echo $LOCATION",
    output: "Nepal",
  },
  {
    prompt: "echo $APPROACH",
    output: "design like a creative, build like an engineer",
  },
];

export default function About() {
  return (
    <section id="about" className="border-b border-line px-6 py-28 sm:py-36">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
        <Reveal>
          <LiveStatus />
          <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Part storyteller,
            <br />
            part engineer.
          </h2>
          <p className="mt-6 max-w-md text-foreground-soft">
            I&apos;m Shreejal Giri, a video editor, graphic designer, and
            motion designer working out of Nepal. I move between the
            timeline and the breadboard, cutting footage and shaping
            visuals in one window, then wiring up small mechanical ideas
            in the next. Robotics and mechatronics taught me to think in
            systems; design taught me to think in feeling. This site sits
            at that intersection.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_1px_0_0_rgba(0,0,0,0.02)]">
            <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-amber/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-signal/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-circuit/60" />
              <span className="ml-3 font-mono text-xs text-foreground-soft">
                about.sh
              </span>
            </div>
            <div className="space-y-4 px-5 py-6 font-mono text-sm">
              {TERMINAL_LINES.map((line) => (
                <div key={line.prompt}>
                  <div className="flex items-center gap-2 text-foreground-soft">
                    <span className="text-signal-bright">➜</span>
                    <span>{line.prompt}</span>
                  </div>
                  <div className="mt-1 pl-5 text-foreground">{line.output}</div>
                </div>
              ))}
              <div className="flex items-center gap-2 text-foreground-soft">
                <span className="text-signal-bright">➜</span>
                <span className="inline-block h-4 w-2 animate-pulse bg-circuit-bright" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
