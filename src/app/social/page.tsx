import type { Metadata } from "next";
import { ArrowUpRight, Link2, Mail } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Social",
  description:
    "Every place you can find Shreejal Giri (Shreejalgiri) online: GitHub, LinkedIn, X, Instagram, email, and the main portfolio.",
  alternates: { canonical: "https://shreejalgiri.com.np/social" },
};

const LINKS = [
  {
    label: "Portfolio",
    value: "shreejalgiri.com.np",
    href: "https://shreejalgiri.com.np",
    icon: Link2,
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/shreejalgiri6",
    href: "https://github.com/shreejalgiri6",
    icon: Link2,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/shreejal-giri",
    href: "https://www.linkedin.com/in/shreejal-giri-309b02390/",
    icon: Link2,
    external: true,
  },
  {
    label: "X",
    value: "x.com/shreejal66",
    href: "https://x.com/shreejal66",
    icon: Link2,
    external: true,
  },
  {
    label: "Instagram",
    value: "instagram.com/shreejalgiri",
    href: "https://www.instagram.com/shreejalgiri/",
    icon: Link2,
    external: true,
  },
  {
    label: "Email",
    value: "info@shreejalgiri.com.np",
    href: "mailto:info@shreejalgiri.com.np",
    icon: Mail,
    external: false,
  },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://shreejalgiri.com.np",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Social",
      item: "https://shreejalgiri.com.np/social",
    },
  ],
};

export default function SocialPage() {
  return (
    <main className="flex-1 px-6 py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal">
            Find me elsewhere
          </span>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Shreejal Giri, everywhere.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-foreground-soft">
            One place for every link: the portfolio, the code, and the
            people behind the work.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-14 divide-y divide-line border-y border-line">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-cursor-hover
                rel={link.external ? "me noopener noreferrer" : undefined}
                target={link.external ? "_blank" : undefined}
                className="group flex items-center justify-between gap-6 py-6 transition-colors"
              >
                <span className="flex items-center gap-4">
                  <link.icon
                    className="h-5 w-5 text-circuit"
                    strokeWidth={1.75}
                  />
                  <span>
                    <span className="block text-xs uppercase tracking-[0.2em] text-foreground-soft">
                      {link.label}
                    </span>
                    <span className="mt-1 block text-lg font-medium text-foreground transition-colors group-hover:text-circuit">
                      {link.value}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-foreground-soft transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-circuit" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </main>
  );
}
