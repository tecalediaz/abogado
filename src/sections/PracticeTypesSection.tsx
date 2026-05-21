import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion'
import { PRACTICE_AREAS } from '../constants/practiceAreas'

export function PracticeTypesSection() {
  return (
    <section id="areas" className="py-16 sm:py-20">
      <div className="container-bb">
        <p className="section-eyebrow">Servicios</p>
        <h2 className="section-title mt-3">
          Tipos de reclamos comerciales que atendemos
        </h2>
        <p className="mt-4 max-w-3xl text-sm text-vc-muted">
          Empresas, distribuidores, socios y comerciantes de Córdoba y zona: un
          solo eje — resolver el conflicto de negocios con estrategia clara.
        </p>

        <Accordion type="single" collapsible className="mt-10 w-full">
          {PRACTICE_AREAS.map((area) => (
            <AccordionItem key={area.id} value={area.id}>
              <AccordionTrigger className="font-serif text-left text-lg text-vc-heading hover:text-vc-accent-muted">
                {area.title}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-vc-muted">
                <p>{area.shortDescription}</p>
                <p className="mt-3">{area.longDescription}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <a href="#contacto" className="btn-primary mt-10 inline-block no-underline">
          Consulta gratuita
        </a>
      </div>
    </section>
  )
}
