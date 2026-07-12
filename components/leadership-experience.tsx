"use client";

import { motion } from "framer-motion";
import { leadershipPillars, leadershipExposure, profile } from "@/lib/data";
import { SectionHeading } from "./section-heading";

export function LeadershipExperience() {
  return (
    <section id="leadership" className="border-t border-border bg-surface-2/40 py-24 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Leadership Experience"
          title="Leading through clarity, coaching, and accountability"
          description={profile.philosophy}
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {leadershipPillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="rounded-lg border border-border bg-surface p-5 shadow-card transition hover:-translate-y-0.5 hover:border-secondary/50 hover:shadow-elevated"
            >
              <span className="font-mono text-xs font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-display text-base font-semibold text-foreground">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {leadershipExposure.map((exp, i) => (
            <motion.div
              key={exp.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-lg border border-border bg-surface p-6 shadow-card"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-base font-semibold text-foreground">{exp.name}</h3>
                <span className="whitespace-nowrap font-mono text-xs text-muted-foreground">{exp.duration}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {exp.focus.map((f) => (
                  <span
                    key={f}
                    className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
