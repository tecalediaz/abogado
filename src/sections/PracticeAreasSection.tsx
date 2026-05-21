import {
  Cpu,
  GitMerge,
  Landmark,
  Layers,
  Scale,
  ShieldCheck,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react'
import { useRef, useState } from 'react'
import type { ComponentType } from 'react'

import { Badge } from '../components/ui/badge'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '../components/ui/sheet'
import { SectionHeading } from '../components/shared/SectionHeading'
import { PRACTICE_AREAS } from '../constants/practiceAreas'
import { useBatchReveal } from '../hooks/useBatchReveal'
import type { PracticeArea } from '../types'

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  merge: GitMerge,
  gavel: Scale,
  'trending-up': TrendingUp,
  'shield-check': ShieldCheck,
  landmark: Landmark,
  cpu: Cpu,
  zap: Zap,
  users: Users,
}

export function PracticeAreasSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<PracticeArea | null>(null)
  useBatchReveal(sectionRef)

  const openArea = (area: PracticeArea) => {
    setActive(area)
    setOpen(true)
  }

  return (
    <section
      ref={sectionRef}
      id="areas"
      className="relative border-t border-faint bg-carbon/40 py-24 sm:py-32"
      aria-labelledby="areas-heading"
    >
      <div className="container-vc">
        <SectionHeading
          titleId="areas-heading"
          title="Áreas legales con profundidad transaccional."
          description="Seleccione una práctica para revisar el alcance típico de nuestro trabajo. Cada equipo combina especialistas locales con coordinación centralizada."
          icon={Layers}
        />

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {PRACTICE_AREAS.map((area) => {
            const Icon = ICONS[area.icon] ?? Scale
            return (
              <li key={area.id} data-reveal>
                <button
                  type="button"
                  data-cursor="magnetic"
                  onClick={() => openArea(area)}
                  className="group flex h-full w-full flex-col rounded-xl border border-faint bg-pearl/80 p-6 text-left shadow-[0_0_0_1px_rgba(201,169,98,0)] transition-all duration-500 hover:-translate-y-1 hover:border-gold/25 hover:shadow-[0_20px_60px_rgba(28,36,51,0.12)]"
                >
                  <Icon className="h-5 w-5 text-gold transition-transform duration-500 group-hover:scale-110" />
                  <h3 className="mt-5 font-display text-xl text-ivory group-hover:text-gold">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">
                    {area.shortDescription}
                  </p>
                  <span className="mt-6 text-[10px] font-semibold uppercase tracking-[0.25em] text-gold/80">
                    Explorar
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="overflow-y-auto">
          {active ? (
            <>
              <SheetHeader className="text-left">
                <Badge variant="gold" className="mb-3 w-fit">
                  Área
                </Badge>
                <SheetTitle>{active.title}</SheetTitle>
                <SheetDescription className="text-base leading-relaxed">
                  {active.shortDescription}
                </SheetDescription>
              </SheetHeader>
              <p className="mt-8 text-sm leading-relaxed text-slate">
                {active.longDescription}
              </p>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </section>
  )
}
