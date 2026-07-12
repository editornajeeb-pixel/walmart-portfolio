"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";
import { SectionHeading } from "./section-heading";

export function Education() {
  return (
    <section id="education" className="border-t border-border bg-surface-2/40 py-24 sm:py-28">
      <div className="container">
        <SectionHeading eyebrow="Education" title="Foundation" />

        <div className="mx-auto mt-12 flex max-w-2xl flex-col gap-4">
          {education.map((ed, i) => (
            <motion.div
              key={ed.institution}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex items-start gap-4 rounded-lg border border-border bg-surface p-5 shadow-card"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary dark:text-secondary">
                <GraduationCap className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-display text-base font-semibold text-foreground">{ed.credential}</p>
                <p className="text-sm text-muted-foreground">{ed.institution}</p>
                <p className="mt-1 font-mono text-xs text-secondary">{ed.period}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
