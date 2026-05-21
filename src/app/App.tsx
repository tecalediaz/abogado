import { SocialBar } from '../components/layout/SocialBar'
import { SiteFooter } from '../components/layout/SiteFooter'
import { SiteHeader } from '../components/layout/SiteHeader'
import { ThemeProvider } from './providers/ThemeProvider'
import { AttorneySection } from '../sections/AttorneySection'
import { CaseResultsSection } from '../sections/CaseResultsSection'
import { ContactSection } from '../sections/ContactSection'
import { FaqSection } from '../sections/FaqSection'
import { HeroSection } from '../sections/HeroSection'
import { PracticeTypesSection } from '../sections/PracticeTypesSection'
import { ProcessSection } from '../sections/ProcessSection'
import { TestimonialsSection } from '../sections/TestimonialsSection'
import { TrustSection } from '../sections/TrustSection'
import { WhyChooseSection } from '../sections/WhyChooseSection'

export function App() {
  return (
    <ThemeProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-vc-primary focus:px-4 focus:py-2 focus:text-vc-on-primary"
      >
        Ir al contenido principal
      </a>
      <SocialBar />
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <TrustSection />
        <CaseResultsSection />
        <WhyChooseSection />
        <ProcessSection />
        <PracticeTypesSection />
        <AttorneySection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </ThemeProvider>
  )
}
