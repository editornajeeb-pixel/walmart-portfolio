"use client";

import * as React from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { motion, AnimatePresence } from "framer-motion";
import { skills, additionalLearning, professionalStrengths } from "@/lib/data";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

const categories = Object.keys(skills) as (keyof typeof skills)[];

export function Skills() {
  const [active, setActive] = React.useState<keyof typeof skills>(categories[0]);

  return (
    <section id="skills" className="py-24 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="Capabilities across leadership, analytics, and AI"
          description="Grouped by function — select a category to explore."
        />

        <Tabs.Root
          value={active}
          onValueChange={(v) => setActive(v as keyof typeof skills)}
          className="mt-12"
        >
          <Tabs.List
            aria-label="Skill categories"
            className="flex flex-wrap justify-center gap-2"
          >
            {categories.map((cat) => (
              <Tabs.Trigger
                key={cat}
                value={cat}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition",
                  active === cat
                    ? "border-primary bg-primary text-primary-foreground shadow-card"
                    : "border-border bg-surface text-muted-foreground hover:border-secondary hover:text-secondary"
                )}
              >
                {cat}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          <div className="relative mt-8 min-h-[9rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-wrap justify-center gap-2.5"
              >
                {skills[active].map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-border bg-surface px-3.5 py-2 text-sm font-medium text-foreground shadow-card"
                  >
                    {s}
                  </span>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </Tabs.Root>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-surface-2/60 p-6">
            <h3 className="eyebrow text-xs font-semibold uppercase tracking-widest text-secondary">
              Additional Learning
            </h3>
            <ul className="mt-3 flex flex-col gap-1.5 text-sm text-muted-foreground">
              {additionalLearning.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-border bg-surface-2/60 p-6">
            <h3 className="eyebrow text-xs font-semibold uppercase tracking-widest text-secondary">
              Professional Strengths
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {professionalStrengths.join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
