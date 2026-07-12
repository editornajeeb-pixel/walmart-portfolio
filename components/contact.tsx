"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Download } from "lucide-react";
import { profile } from "@/lib/data";
import { SectionHeading } from "./section-heading";

const items = [
  { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: MapPin, label: "Location", value: profile.location, href: undefined },
  { icon: Linkedin, label: "LinkedIn", value: "Connect", href: profile.linkedin },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk about your team's next chapter"
          description="Open to operations leadership, customer experience, and team management opportunities."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {items.map(({ icon: Icon, label, value, href }) => {
            const content = (
              <div className="flex items-center gap-4 rounded-lg border border-border bg-surface p-5 shadow-card transition hover:border-secondary/50 hover:shadow-elevated">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary/10 text-primary dark:text-secondary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="eyebrow text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                    {label}
                  </p>
                  <p className="truncate text-sm font-medium text-foreground">{value}</p>
                </div>
              </div>
            );
            return href ? (
              <a key={label} href={href} className="block">
                {content}
              </a>
            ) : (
              <div key={label}>{content}</div>
            );
          })}
        </motion.div>

        <div className="mt-10 flex justify-center">
          <a
            href="/resume/Syed-Najeeb-Ahmed-Resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elevated transition hover:opacity-90"
          >
            <Download className="h-4 w-4" aria-hidden />
            Download Resume
          </a>
        </div>

        <blockquote className="mx-auto mt-16 max-w-2xl text-center font-display text-lg italic leading-relaxed text-foreground/80">
          "{profile.brandStatement}"
        </blockquote>
      </div>
    </section>
  );
}
