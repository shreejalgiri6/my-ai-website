const SOCIALS = [
  { label: "GitHub", href: "https://github.com/shreejalgiri6" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shreejal-giri-309b02390/",
  },
  { label: "Email", href: "mailto:hello@shreejalgiri.com.np" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-sm text-foreground">
            shreejalgiri<span className="text-signal-bright">.dev</span>
          </p>
          <p className="mt-2 max-w-xs text-sm text-foreground-soft">
            Video editing · Graphic design · Robotics &amp; mechatronics
          </p>
          <a
            href="https://shreejalgiri.com.np"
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
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-sm text-foreground-soft transition-colors hover:text-foreground"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-6xl text-xs text-foreground-soft">
        © {year} Shreejalgiri. All rights reserved.
      </p>
    </footer>
  );
}
