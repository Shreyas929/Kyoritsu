"use client"

import { Globe, Mail } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

export function SiteFooter() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="text-center md:text-left">
            <p className="text-sm font-bold text-foreground">NITTE University</p>
            <p className="text-sm font-bold text-foreground">
              Kyoritsu Electric Co., Ltd.
            </p>
            <p className="mt-1 text-sm font-semibold text-primary">
              {t.nav.coe}
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              {t.footer.tagline}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:border-accent/50 hover:bg-secondary"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <a
              href="https://nitte.edu.in"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Website"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:border-accent/50 hover:bg-secondary"
            >
              <Globe className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="mailto:coe@nitte.edu.in"
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:border-accent/50 hover:bg-secondary"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-border/60 pt-6 text-center">
          <p className="text-xs text-muted-foreground">{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
