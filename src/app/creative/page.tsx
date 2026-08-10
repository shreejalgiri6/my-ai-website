import type { Metadata } from "next";
import PlayheadExperience from "./PlayheadExperience";
import { SITE_URL } from "@/lib/site";

const TITLE = "Creative";
const FULL_TITLE = "Playhead: A Scroll-Driven Creative Showcase";
const DESCRIPTION =
  "Playhead: a scroll-driven non-linear-editor experience through Shreejal Giri's work across video editing, graphic design, and robotics, built with GSAP ScrollTrigger.";
const PAGE_URL = `${SITE_URL}/creative`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: FULL_TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: FULL_TITLE,
    description: DESCRIPTION,
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Creative", item: PAGE_URL },
  ],
};

export default function CreativePage() {
  return (
    <main className="flex-1 bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PlayheadExperience />
    </main>
  );
}
