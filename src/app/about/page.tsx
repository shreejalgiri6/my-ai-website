import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import LiveStatus from "@/components/ui/LiveStatus";

export const metadata: Metadata = {
  title: "About",
  description:
    "More on Shreejal Giri: a video editor and graphic designer with a hands-on interest in robotics and mechatronics, based in Nepal.",
  alternates: { canonical: "https://shreejalgiri.com.np/about" },
};

export default function AboutPage() {
  return (
    <main className="flex-1 px-6 py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <LiveStatus />
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            The long version.
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-foreground-soft">
            <p>
              I&apos;m Shreejal, a video editor and graphic designer based in
              Nepal. Most of my working hours go into timelines and layouts:
              cutting footage into something that actually holds attention,
              and building visual systems that feel considered rather than
              decorative.
            </p>
            <p>
              Outside client work, I spend a lot of time with robotics and
              mechatronics. Not professionally, just because I like knowing
              how the physical layer works underneath the software layer.
              Sensors, microcontrollers, small motors, the usual loop of
              wiring something up, watching it fail, and figuring out why.
            </p>
            <p>
              That habit bleeds into how I approach design work too. I tend
              to think in systems first: what are the constraints, what needs
              to communicate, and only then what it should look like. The
              polish comes last, not first.
            </p>
            <p>
              This site itself is an example of that. No stock photography,
              no template sections. Everything on it, including the
              particle field behind the hero and the scroll-linked
              animations throughout, is hand-built.
            </p>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
