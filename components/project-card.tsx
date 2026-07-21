"use client"

import { motion } from "framer-motion"
import { Zap, Terminal, Shield, ArrowUpRight, type LucideIcon } from "lucide-react"
import { Zap, Terminal, Shield, Cable } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import type { Project, ProjectStatus } from "@/lib/projects"

const iconMap: Record<Project["icon"], LucideIcon> = {
  zap: Zap,
  terminal: Terminal,
  shield: Shield,
}

const statusStyles: Record<
  ProjectStatus,
  { dot: string; badge: string; pulse: boolean }
> = {
  running: {
    dot: "bg-emerald-500",
    badge:
      "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30",
    pulse: true,
  },
  sleeping: {
    dot: "bg-slate-400",
    badge:
      "bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-400/30",
    pulse: false,
  },
  maintenance: {
    dot: "bg-amber-500",
    badge:
      "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30",
    pulse: false,
  },
}

export function ProjectCard({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  const { t } = useLanguage()
  const Icon = iconMap[project.icon]
  const status = statusStyles[project.status]

  const openApp = () => {
    window.open(project.url, "_blank", "noopener,noreferrer")
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.025, y: -4 }}
      onClick={openApp}
      role="link"
      tabIndex={0}
      aria-label={`${t.openApp}: ${project.titleEn}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          openApp()
        }
      }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/70 p-6 shadow-sm backdrop-blur-md transition-shadow duration-300 hover:border-accent/50 hover:shadow-2xl hover:shadow-primary/15"
    >
      {/* Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/0 blur-3xl transition-colors duration-500 group-hover:bg-accent/20"
      />

      <div className="relative flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${status.badge}`}
        >
          <span className="relative flex h-2 w-2">
            {status.pulse && (
              <span
                className={`absolute inline-flex h-full w-full animate-ping rounded-full ${status.dot} opacity-75`}
              />
            )}
            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${status.dot}`}
            />
          </span>
          {t.status[project.status]}
        </span>
      </div>

      <h3 className="relative mt-5 text-lg font-bold text-foreground">
        {project.titleEn}
      </h3>
      <p className="relative mt-1 text-sm font-medium text-primary">
        {project.titleJa}
      </p>

      <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
        {project.descEn}
      </p>
      <p className="relative mt-1.5 text-sm leading-relaxed text-muted-foreground/80">
        {project.descJa}
      </p>

      <div className="relative mt-6 flex-1" />

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          openApp()
        }}
        className="relative inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-all group-hover:shadow-lg group-hover:shadow-primary/30"
      >
        {t.openApp}
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </button>
    </motion.article>
  )
}
