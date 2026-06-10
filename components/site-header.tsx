"use client"

import { motion } from "framer-motion"
import { Moon, Sun, Languages } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { useTheme } from "@/components/theme-provider"

export function SiteHeader() {
  const { t, lang, toggleLang } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: brand marks */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <span className="font-mono text-sm font-bold tracking-tight">N</span>
          </div>
          <div className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-semibold text-foreground">
              NITTE × Kyoritsu
            </span>
            <span className="text-[11px] font-medium text-muted-foreground">
              CRIOTECH Co., Ltd.
            </span>
          </div>
        </div>

        {/* Center */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 md:block">
          <span className="rounded-full border border-accent/50 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-foreground">
            {t.nav.coe}
          </span>
        </div>

        {/* Right: controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            <Languages className="h-4 w-4" aria-hidden="true" />
            {lang === "en" ? "日本語" : "EN"}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-secondary"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </motion.header>
  )
}
