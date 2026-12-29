"use client";

import { ArrowRight, Award, Briefcase, Code2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { LinkButton } from "@/components/ui/button";

const highlights = [
  { label: "Personal Project Experience", icon: Briefcase },
  { label: "650+ DSA Problems Solved", icon: Code2 },
  { label: "GATE 2026 (CSE)", icon: Award },
];

export function Hero() {
  return (
    <section className="relative mx-auto flex w-full max-w-6xl flex-col-reverse gap-12 px-4 py-14 lg:flex-row lg:items-center lg:py-20">
      {/* Subtle ambient glow behind hero copy */}
      <div className="pointer-events-none absolute -top-10 left-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative flex-1 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-surface/80 px-3.5 py-1.5 text-sm text-muted shadow-sm backdrop-blur"
        >
          <Sparkles className="h-4 w-4 text-accent" />
          B.Tech CSE · IIIT Una · Full Stack &amp; AI Developer
        </motion.div>

        <div className="space-y-4">
          <motion.h1
            className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <span className="block text-foreground">Code with purpose.</span>
            <span className="bg-gradient-to-r from-accent via-accent-2 to-accent bg-clip-text text-transparent">
              Build with impact.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            Creating software that solves real-world problems.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="flex flex-wrap items-center gap-3"
        >
          <LinkButton href="#projects">
            View projects <ArrowRight className="h-4 w-4" />
          </LinkButton>
          <LinkButton
            href="/Aman_Roniwal_Full_Stack_Web_Developer.pdf"
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download Resume
          </LinkButton>
          <LinkButton
            href="#contact"
            variant="ghost"
            className="px-2 text-muted hover:text-foreground"
          >
            Let’s talk
          </LinkButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="flex flex-wrap items-center gap-3 pt-1"
        >
          {highlights.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-surface/75 px-4 py-2.5 backdrop-blur transition hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md hover:shadow-accent/10"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Icon className="h-4 w-4" />
              </span>
              <p className="text-sm font-semibold text-foreground sm:text-base">
                {label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="relative flex w-full max-w-md justify-center lg:max-w-lg">
        <div className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-accent/25 via-accent-2/20 to-transparent blur-3xl" />
        <motion.div
          className="relative aspect-square w-full max-w-sm overflow-hidden rounded-[28px] border border-border/80 bg-surface/80 shadow-2xl shadow-accent/20"
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-accent-2/25 blur-3xl" />
          <Image
            src="/globe.png"
            alt="Aman Roniwal"
            fill
            className="object-cover"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_35%)]" />
          <div className="absolute inset-x-4 bottom-4 flex items-center gap-2 rounded-full border border-border/60 bg-background/75 px-3.5 py-2 text-xs font-medium text-foreground backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to Internships &amp; Collaborations
          </div>
        </motion.div>
      </div>
    </section>
  );
}
