"use client"

import { motion } from "framer-motion"
import { Lightbulb, FlaskConical, Handshake } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function AboutSection() {
  const { t } = useLanguage()

  const pillars = [
    { icon: FlaskConical, en: "Research", ja: "研究" },
    { icon: Lightbulb, en: "Innovation", ja: "イノベーション" },
    { icon: Handshake, en: "Collaboration", ja: "産学連携" },
  ]

  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-border/60 bg-primary text-primary-foreground"
    >
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-accent"
          >
            {t.about.label}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {t.about.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-primary-foreground/80"
          >
            {t.about.desc}
          </motion.p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.div
              key={p.en}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="flex flex-col items-center gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-6 text-center backdrop-blur-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <p.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold">{p.en}</p>
                <p className="text-sm text-primary-foreground/70">{p.ja}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
