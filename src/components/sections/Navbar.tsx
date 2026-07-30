"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const SECTION_LINKS = [
  { label: "About", href: "about" },
  { label: "Skills", href: "skills" },
  { label: "Robotics", href: "robotics" },
  { label: "Work", href: "work" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (!isHome) return () => window.removeEventListener("scroll", onScroll);

    const sections = SECTION_LINKS.map((l) =>
      document.getElementById(l.href)
    ).filter(Boolean) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [isHome]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-line"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a
          href={isHome ? "#top" : "/"}
          className="font-mono text-sm font-medium tracking-tight text-foreground"
          data-cursor-hover
        >
          shreejalgiri<span className="text-signal-bright">.dev</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {SECTION_LINKS.map((link) => (
            <li key={link.href} className="relative">
              <a
                href={isHome ? `#${link.href}` : `/#${link.href}`}
                data-cursor-hover
                className={`relative block px-4 py-2 text-sm transition-colors ${
                  isHome && active === link.href
                    ? "text-foreground"
                    : "text-foreground-soft hover:text-foreground"
                }`}
              >
                {link.label}
                {isHome && active === link.href && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full bg-circuit-bright"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </a>
            </li>
          ))}
          <li className="relative">
            <a
              href="/creative"
              data-cursor-hover
              className={`relative block px-4 py-2 text-sm transition-colors ${
                pathname === "/creative"
                  ? "text-foreground"
                  : "text-foreground-soft hover:text-foreground"
              }`}
            >
              Creative
            </a>
          </li>
        </ul>

        <a
          href="/contact"
          data-cursor-hover
          className="rounded-full border border-line px-4 py-2 text-xs font-medium tracking-wide text-foreground transition-colors hover:border-circuit-bright hover:text-circuit md:text-sm"
        >
          Let&apos;s talk
        </a>
      </nav>
    </header>
  );
}
