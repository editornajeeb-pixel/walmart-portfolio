"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { profile } from "@/lib/data";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-36 sm:pt-44">
      {/* Subtle animated enterprise grid — not particles */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[length:48px_48px] opacity-[0.35] animate-grid-drift"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[70%] bg-gradient-to-b from-secondary/10 via-transparent to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl dark:bg-secondary/10"
      />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-secondary eyebrow shadow-card">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            {profile.location}
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-6xl">
            {profile.name}
          </h1>

          <p className="mt-5 font-display text-lg font-medium text-secondary sm:text-xl">
            {profile.headline}
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.subhead}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#impact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elevated transition hover:opacity-90"
            >
              View Business Impact
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a
              href="/resume/Syed-Najeeb-Ahmed-Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground shadow-card transition hover:border-secondary hover:text-secondary"
            >
              <Download className="h-4 w-4" aria-hidden />
              Download Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
