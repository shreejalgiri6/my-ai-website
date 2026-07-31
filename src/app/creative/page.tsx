import type { Metadata } from "next";
import PlayheadExperience from "./PlayheadExperience";

export const metadata: Metadata = {
  title: "Creative",
  description:
    "Playhead: a scroll-driven non-linear-editor experience through Shreejal Giri's work across video editing, graphic design, and robotics, built with GSAP ScrollTrigger.",
  alternates: { canonical: "https://shreejalgiri.com.np/creative" },
};

export default function CreativePage() {
  return (
    <main className="flex-1 bg-background">
      <PlayheadExperience />
    </main>
  );
}
