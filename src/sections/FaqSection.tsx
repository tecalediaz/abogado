import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion'
import { FAQ_ITEMS } from '../constants/faq'

export function FaqSection() {
  return (
    <section className="border-t border-vc-border bg-vc-bg-alt py-16 sm:py-20">
      <div className="container-bb">
        <h2 className="section-title">Preguntas frecuentes</h2>

        <Accordion type="single" collapsible className="mt-10 w-full">
          {FAQ_ITEMS.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="text-left font-semibold text-vc-heading hover:text-vc-accent-muted">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-vc-muted">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
