"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { motion } from "framer-motion";
import { ChevronDown, Users, PauseCircle } from "lucide-react";
import { roles } from "@/lib/data";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

export function CareerJourney() {
  return (
    <section id="journey" className="py-24 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Career Journey"
          title="From engineering drawings to operations leadership"
          description="A decade-spanning path across architecture, technical support, and team management — expand any role for the full story."
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <div
            aria-hidden
            className="absolute bottom-0 left-[15px] top-0 w-px bg-border sm:left-[19px]"
          />
          <Accordion.Root type="single" collapsible defaultValue={roles[0].company + roles[0].title}>
            <ol className="flex flex-col gap-4">
              {roles.map((role, i) => {
                const value = role.company + role.title;
                return (
                  <motion.li
                    key={value}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: i * 0.04 }}
                    className="relative pl-10 sm:pl-12"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "absolute left-0 top-4 grid h-8 w-8 place-items-center rounded-full border-2 sm:h-10 sm:w-10",
                        role.isBreak
                          ? "border-warning/50 bg-surface text-warning"
                          : "border-secondary bg-surface text-secondary"
                      )}
                    >
                      {role.isBreak ? (
                        <PauseCircle className="h-4 w-4" />
                      ) : (
                        <Users className="h-4 w-4" />
                      )}
                    </span>

                    <Accordion.Item
                      value={value}
                      className="overflow-hidden rounded-lg border border-border bg-surface shadow-card"
                    >
                      <Accordion.Header>
                        <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
                          <span className="flex flex-col">
                            <span className="font-display text-base font-semibold text-foreground sm:text-lg">
                              {role.title}
                            </span>
                            <span className="mt-0.5 text-sm text-muted-foreground">
                              {role.company} · {role.duration}
                              {role.team ? ` · ${role.team}` : ""}
                            </span>
                          </span>
                          <ChevronDown
                            className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-data-[state=open]:rotate-180"
                            aria-hidden
                          />
                        </Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Content className="overflow-hidden px-5 pb-5 text-sm leading-relaxed text-muted-foreground data-[state=open]:animate-fade-up">
                        <ul className="flex flex-col gap-2 border-t border-border pt-4">
                          {role.responsibilities.map((r) => (
                            <li key={r} className="flex gap-2.5">
                              <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-secondary" />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </Accordion.Content>
                    </Accordion.Item>
                  </motion.li>
                );
              })}
            </ol>
          </Accordion.Root>
        </div>
      </div>
    </section>
  );
}
