"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { caseStudies } from "@/lib/data";
import { SectionHeading } from "./section-heading";

export function BusinessImpact() {
  return (
    <section id="impact" className="py-24 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Business Impact"
          title="Measurable outcomes, not just responsibilities"
          description="Four initiatives, each broken down from the challenge through the documented business outcome."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {caseStudies.map((cs, i) => (
            <motion.article
              key={cs.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col rounded-lg border border-border bg-surface p-7 shadow-card"
            >
              <h3 className="font-display text-lg font-semibold text-foreground">{cs.title}</h3>

              <dl className="mt-5 flex flex-col gap-4 text-sm leading-relaxed">
                <div>
                  <dt className="eyebrow text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                    Challenge
                  </dt>
                  <dd className="mt-1 text-foreground/90">{cs.challenge}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                    Approach
                  </dt>
                  <dd className="mt-1 text-foreground/90">{cs.approach}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                    Actions
                  </dt>
                  <dd className="mt-2">
                    <ul className="flex flex-col gap-1.5">
                      {cs.actions.map((a) => (
                        <li key={a} className="flex gap-2 text-foreground/90">
                          <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-secondary" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex items-start gap-3 rounded-md border border-secondary/25 bg-secondary/5 p-4">
                <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />
                <div>
                  <p className="font-mono text-sm font-semibold text-foreground">{cs.metric}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{cs.outcome}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
