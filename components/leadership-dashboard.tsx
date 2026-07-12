"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useCountUp } from "@/lib/use-count-up";
import { metrics } from "@/lib/data";
import { SectionHeading } from "./section-heading";
import { Activity } from "lucide-react";

function MetricCard({
  metric,
  index,
}: {
  metric: (typeof metrics)[number];
  index: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const value = useCountUp(metric.value, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden rounded-lg border border-border bg-surface p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-elevated"
    >
      <div
        aria-hidden
        className="absolute right-0 top-0 h-16 w-16 -translate-y-6 translate-x-6 rounded-full bg-secondary/10 transition group-hover:bg-accent/15"
      />
      <div className="flex items-center justify-between">
        <span className="eyebrow text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          {metric.label}
        </span>
        <Activity className="h-3.5 w-3.5 text-secondary/70" aria-hidden />
      </div>
      <p className="tabular mt-3 font-mono text-4xl font-semibold text-foreground">
        {metric.prefix}
        {value}
        {metric.suffix}
      </p>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{metric.detail}</p>
    </motion.div>
  );
}

export function LeadershipDashboard() {
  return (
    <section id="dashboard" className="border-t border-border bg-surface-2/40 py-24 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Leadership Dashboard"
          title="Operational impact, at a glance"
          description="Every figure below is drawn directly from documented roles and initiatives — no projections, no estimates beyond what was recorded."
        />
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((m, i) => (
            <MetricCard key={m.label} metric={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
