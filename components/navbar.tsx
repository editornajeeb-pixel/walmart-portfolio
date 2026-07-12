"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Moon, Sun, Menu, X, Download } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#dashboard", label: "Overview" },
  { href: "#journey", label: "Career" },
  { href: "#leadership", label: "Leadership" },
  { href: "#impact", label: "Impact" },
  { href: "#ai", label: "AI & Innovation" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const { scrollY } = useScroll();

  React.useEffect(() => setMounted(true), []);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2 font-display text-base font-semibold">
          <span className="text-primary dark:text-foreground">Syed Najeeb</span>
          <span className="text-accent">Ahmed</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/resume/Syed-Najeeb-Ahmed-Resume.pdf"
            download
            className="hidden items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-card transition hover:border-secondary hover:text-secondary sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden />
            Resume
          </a>
          {mounted && (
            <button
              aria-label={resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-surface text-foreground transition hover:border-secondary"
            >
              {resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )}
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid h-9 w-9 place-items-center rounded-full border border-border bg-surface text-foreground lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <motion.nav
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="border-t border-border bg-background lg:hidden"
          aria-label="Mobile"
        >
          <div className="container flex flex-col gap-1 py-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 text-sm font-medium text-foreground hover:bg-surface-2"
              >
                {l.label}
              </a>
            ))}
          </div>
        </motion.nav>
      )}
    </header>
  );
}
