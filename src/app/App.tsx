import { lazy, Suspense, useCallback, useLayoutEffect, useState } from 'react'

import { LenisProvider } from './providers/LenisProvider'
import { MotionPreferenceProvider } from './providers/MotionPreferenceProvider'
import { ThemeProvider } from './providers/ThemeProvider'
import { CustomCursor } from '../components/layout/CustomCursor'
import { LoadingScreen } from '../components/layout/LoadingScreen'
import { ScrollProgress } from '../components/layout/ScrollProgress'
import { SiteFooter } from '../components/layout/SiteFooter'
import { SiteHeader } from '../components/layout/SiteHeader'
import { AboutSection } from '../sections/AboutSection' 

import { ContactSection } from '../sections/ContactSection'
import { CtaSection } from '../sections/CtaSection'
import { FaqSection } from '../sections/FaqSection'
import { HeroSection } from '../sections/HeroSection'
import { PhilosophySection } from '../sections/PhilosophySection'
import { PracticeAreasSection } from '../sections/PracticeAreasSection'
import { StatsSection } from '../sections/StatsSection'

const TeamSection = lazy(() =>
  import('../sections/TeamSection').then((m) => ({ default: m.TeamSection })),
)
const CasesSection = lazy(() =>
  import('../sections/CasesSection').then((m) => ({ default: m.CasesSection })),
)
function LazyFallback() {
  return (
    <div className="flex min-h-[14rem] items-center justify-center border-y border-faint bg-carbon/15">
      <div className="h-0.5 w-40 overflow-hidden rounded-full bg-carbon-raised">
        <div className="h-full w-1/3 animate-pulse rounded-full bg-gold/50" />
      </div>
    </div>
  )
}

export function App() {
  const [scrollLocked, setScrollLocked] = useState(true)
  const handleLoaderDone = useCallback(() => {
    setScrollLocked(false)
  }, [])

  useLayoutEffect(() => {
    document.body.style.overflow = scrollLocked ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [scrollLocked])

  return (
    <MotionPreferenceProvider>
      <ThemeProvider>
        <LenisProvider>
          <LoadingScreen onComplete={handleLoaderDone} />
          <a
            href="#main-content"
            className="fixed left-4 top-4 z-[200] -translate-y-20 rounded-md bg-gold px-4 py-2 text-sm font-semibold text-void opacity-0 transition-all duration-200 focus:translate-y-0 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-ivory"
          >
            Ir al contenido principal
          </a>
          <ScrollProgress />
          <CustomCursor />
          <SiteHeader />
          <main id="main-content">
            <HeroSection />
            <AboutSection />
            <PracticeAreasSection />
            <PhilosophySection />
            <Suspense fallback={<LazyFallback />}>
              <TeamSection />
            </Suspense>
            <StatsSection />
            <Suspense fallback={<LazyFallback />}>
              <CasesSection />
            </Suspense>
            <FaqSection />
            <CtaSection />
            <ContactSection />
          </main>
          <SiteFooter />
        </LenisProvider>
      </ThemeProvider>
    </MotionPreferenceProvider>
  )
}
