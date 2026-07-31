"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Info, X } from "lucide-react";
import Marquee from "@/components/ui/Marquee";

const SECTION_LINKS = [
  { label: "About", href: "about" },
  { label: "Skills", href: "skills" },
  { label: "Robotics", href: "robotics" },
  { label: "Work", href: "work" },
];

const DISCLOSURE_TEXT =
  "Designed and directed by Shreejal Giri. Built with AI-assisted engineering (Claude Code), used deliberately as a demonstration of applied prompt engineering, not a fully hand-authored codebase.";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  const [disclosureOpen, setDisclosureOpen] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setDisclosureOpen(false), 5000);
    const mountId = setTimeout(() => {
      setHasMounted(true);
      setDisclosureOpen(true);
    }, 0);
    return () => {
      clearTimeout(id);
      clearTimeout(mountId);
    };
  }, []);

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

  if (pathname === "/creative") return null;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <AnimatePresence initial={false}>
        {hasMounted && disclosureOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-b border-line bg-surface/95 backdrop-blur-md"
          >
            <div className="flex items-center gap-3 py-2 pl-6 pr-3">
              <Marquee speed={22} className="flex-1">
                <span className="flex items-center gap-3 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.15em] text-foreground-soft">
                  {DISCLOSURE_TEXT}
                  <span className="h-1 w-1 rounded-full bg-signal-bright" />
                </span>
              </Marquee>
              <button
                type="button"
                onClick={() => setDisclosureOpen(false)}
                data-cursor-hover
                aria-label="Dismiss disclosure"
                className="shrink-0 rounded-full p-1.5 text-foreground-soft transition-colors hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={`transition-all duration-300 ${
          scrolled || disclosureOpen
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

          <div className="flex items-center gap-2">
            <div className="group relative">
              <button
                type="button"
                onClick={() => setDisclosureOpen(true)}
                data-cursor-hover
                aria-label="About the AI-assisted build of this site"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-foreground-soft transition-colors hover:border-circuit-bright hover:text-circuit"
              >
                <Info className="h-4 w-4" />
              </button>
              <div className="pointer-events-none absolute right-0 top-full z-10 mt-2 w-64 rounded-xl border border-line bg-surface p-3 text-xs text-foreground-soft opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                {DISCLOSURE_TEXT}
              </div>
            </div>

            <a
              href="/contact"
              data-cursor-hover
              className="rounded-full border border-line px-4 py-2 text-xs font-medium tracking-wide text-foreground transition-colors hover:border-circuit-bright hover:text-circuit md:text-sm"
            >
              Let&apos;s talk
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
