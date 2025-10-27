import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"

import { ProjectsSection } from "@/components/projects-section"
import { TechStackSection } from "@/components/tech-stack-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"
import { PWAInstallPrompt } from "@/components/pwa-install-prompt"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      
      <ProjectsSection />
      <TechStackSection />
      <ContactSection />
      <PWAInstallPrompt />
    </main>
  )
}
