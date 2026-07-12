"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { aiInnovation } from "@/lib/data";
import { SectionHeading } from "./section-heading";

export function AiInnovation() {
  return (
    <section id="ai" className="border-t border-border bg-surface-2/40 py-24 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="AI & Innovation"
          title="Responsible AI as an operations force multiplier"
          description={aiInnovation.intro}
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aiInnovation.focusAreas.map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="rounded-lg border border-border bg-surface p-5 shadow-card"
            >
              <h3 className="font-display text-sm font-semibold text-foreground">{area.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{area.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-10 flex max-w-2xl items-start gap-3 rounded-lg border border-warning/30 bg-warning/5 p-5"
        >
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden />
          <p className="text-sm leading-relaxed text-foreground/90">{aiInnovation.compliance}</p>
        </motion.div>
      </div>
    </section>
  );
}
