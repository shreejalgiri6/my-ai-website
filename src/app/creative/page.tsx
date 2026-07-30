import type { Metadata } from "next";
import CreativeExperience from "./CreativeExperience";

export const metadata: Metadata = {
  title: "Creative",
  description:
    "A scroll-driven showcase of Shreejalgiri's creative range: video editing, graphic design, motion, and robotics builds.",
  alternates: { canonical: "https://shreejalgiri.com.np/creative" },
};

export default function CreativePage() {
  return (
    <main className="flex-1">
      <CreativeExperience />
    </main>
  );
}
