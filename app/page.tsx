import { Navbar } from "@/components/landing/navbar"
import { HeroSection } from "@/components/landing/hero-section"
import { StatsSection } from "@/components/landing/stats-section"
import { AuthoritySection } from "@/components/landing/authority-section"
import { ServicesSection } from "@/components/landing/services-section"
import { NichesSection } from "@/components/landing/niches-section"
import { LeadMagnetSection } from "@/components/landing/lead-magnet-section"
import { CtaSection } from "@/components/landing/cta-section"
import { Footer } from "@/components/landing/footer"
import Nosotros from "@/components/landing/nosotros"

export default function Page() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <Nosotros />

      <AuthoritySection />
      <ServicesSection />
      <NichesSection />
      <CtaSection />
      <Footer/>
    </main>
  )
}
