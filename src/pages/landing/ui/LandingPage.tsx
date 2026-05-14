import { Navbar } from '@/widgets/navbar/ui/Navbar'
import { LandingFooter } from '@/widgets/landing-footer/ui/LandingFooter'

import { AboutSection } from './sections/AboutSection'
import { BenefitsSection } from './sections/BenefitsSection'
import { CtaSection } from './sections/CtaSection'
import { HeroSection } from './sections/HeroSection'
import { HowSection } from './sections/HowSection'
import { ServicesSection } from './sections/ServicesSection'
import { FaqSection } from './sections/FaqSection'
import { TestimonialsSection } from './sections/TestimonialsSection'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <div className="bg-[var(--surface-muted)]">
          <ServicesSection />
        </div>
        <BenefitsSection />
        <HowSection />
        <div className="bg-[var(--surface-muted)]">
          <TestimonialsSection />
        </div>
        <FaqSection />
        <CtaSection />
      </main>
      <LandingFooter />
    </div>
  )
}
