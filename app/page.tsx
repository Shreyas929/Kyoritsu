import { LanguageProvider } from "@/components/language-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { WelcomeSection } from "@/components/welcome-section"
import { ProjectShowcase } from "@/components/project-showcase"
import { AboutSection } from "@/components/about-section"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-background">
          <SiteHeader />
          <main>
            <Hero />
            <WelcomeSection />
            <ProjectShowcase />
            <AboutSection />
          </main>
          <SiteFooter />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  )
}
