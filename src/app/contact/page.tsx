import type { Metadata } from "next";
import { ArrowUpRight, Link2, Mail } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import CircuitField from "@/components/ui/CircuitField";
import { SITE_URL, SITE_EMAIL, SOCIAL_LINKS } from "@/lib/site";

const TITLE = "Contact";
const FULL_TITLE = "Contact Shreejal Giri";
const DESCRIPTION =
  "Get in touch with Shreejal Giri, a video editor, graphic designer, and motion designer in Nepal, for video editing, graphic design, or robotics collaboration.";
const PAGE_URL = `${SITE_URL}/contact`;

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

const CHANNELS = [
  {
    label: "Email",
    value: SITE_EMAIL,
    href: `mailto:${SITE_EMAIL}`,
    icon: Mail,
    me: false,
  },
  {
    label: "GitHub",
    value: "github.com/shreejalgiri6",
    href: SOCIAL_LINKS.github,
    icon: Link2,
    me: true,
  },
  {
    label: "LinkedIn",
    value: "shreejal-giri",
    href: SOCIAL_LINKS.linkedin,
    icon: Link2,
    me: true,
  },
  {
    label: "X",
    value: "@shreejal66",
    href: SOCIAL_LINKS.x,
    icon: Link2,
    me: true,
  },
  {
    label: "Instagram",
    value: "@shreejalgiri",
    href: SOCIAL_LINKS.instagram,
    icon: Link2,
    me: true,
  },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Contact", item: PAGE_URL },
  ],
};

export default function ContactPage() {
  return (
    <main className="relative flex-1 overflow-hidden px-6 py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="absolute inset-0 opacity-50">
        <CircuitField density={0.5} />
      </div>

      <div className="relative mx-auto max-w-3xl">
        <Reveal>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Let&apos;s build something.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-foreground-soft">
            Open to video editing, graphic design, and robotics
            collaboration. Reach out through whichever channel is easiest.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <nav aria-label="Contact channels" className="mt-14 divide-y divide-line border-y border-line">
            {CHANNELS.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                data-cursor-hover
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  channel.href.startsWith("http")
                    ? channel.me
                      ? "me noopener noreferrer"
                      : "noopener noreferrer"
                    : undefined
                }
                className="group flex items-center justify-between gap-6 py-6 transition-colors"
              >
                <span className="flex items-center gap-4">
                  <channel.icon
                    className="h-5 w-5 text-circuit"
                    strokeWidth={1.75}
                  />
                  <span>
                    <span className="block text-xs uppercase tracking-[0.2em] text-foreground-soft">
                      {channel.label}
                    </span>
                    <span className="mt-1 block text-lg font-medium text-foreground transition-colors group-hover:text-circuit">
                      {channel.value}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-foreground-soft transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-circuit" />
              </a>
            ))}
          </nav>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-14 flex justify-start">
            <MagneticButton href={`mailto:${SITE_EMAIL}`} className="cursor-pointer">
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
    </main>
  );
}
