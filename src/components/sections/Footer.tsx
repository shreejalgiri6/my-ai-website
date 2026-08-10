"use client";

import { usePathname } from "next/navigation";
import { SITE_URL, SITE_EMAIL, SOCIAL_LINKS } from "@/lib/site";

const SOCIALS = [
  { label: "GitHub", href: SOCIAL_LINKS.github, me: true },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, me: true },
  { label: "X", href: SOCIAL_LINKS.x, me: true },
  { label: "Instagram", href: SOCIAL_LINKS.instagram, me: true },
  { label: "Email", href: `mailto:${SITE_EMAIL}`, me: false },
  { label: "Social", href: "/social", me: false },
];

export default function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  if (pathname === "/creative") return null;

  return (
    <footer className="px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-sm text-foreground">
            shreejalgiri<span className="text-signal-bright">.dev</span>
          </p>
          <p className="mt-2 max-w-xs text-sm text-foreground-soft">
            Video editing · Graphic design · Motion design · Robotics &amp;
            mechatronics
          </p>
          <a
            href={SITE_URL}
            className="mt-3 inline-block font-mono text-xs text-circuit hover:text-circuit-bright"
          >
            shreejalgiri.com.np
          </a>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              data-cursor-hover
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={
                social.href.startsWith("http")
                  ? social.me
                    ? "me noopener noreferrer"
                    : "noopener noreferrer"
                  : undefined
              }
              className="text-sm text-foreground-soft transition-colors hover:text-foreground"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-6xl text-xs text-foreground-soft">
        © {year} Shreejal Giri. All rights reserved.
      </p>
    </footer>
  );
}
