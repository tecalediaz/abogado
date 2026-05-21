import { HelpCircle } from 'lucide-react'
import { useRef } from 'react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion'
import { SectionHeading } from '../components/shared/SectionHeading'
import { FAQ_ITEMS } from '../constants/faq'
import { useBatchReveal } from '../hooks/useBatchReveal'

export function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useBatchReveal(sectionRef)

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative border-t border-faint bg-carbon/25 py-24 sm:py-32"
      aria-labelledby="faq-heading"
    >
      <div className="container-vc max-w-3xl">
        <SectionHeading
          titleId="faq-heading"
          eyebrow="FAQ"
          title="Preguntas frecuentes de clientes corporativos."
          icon={HelpCircle}
        />

        <Accordion
          type="single"
          collapsible
          className="mt-12 w-full"
          data-reveal
        >
          {FAQ_ITEMS.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="text-left text-base text-ivory hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
