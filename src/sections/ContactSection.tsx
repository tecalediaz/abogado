import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, MapPin, Phone } from 'lucide-react'
import { useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod'

import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Textarea } from '../components/ui/textarea'
import { SectionHeading } from '../components/shared/SectionHeading'
import { OFFICES } from '../constants/offices'
import { SITE } from '../constants/site'
import { useBatchReveal } from '../hooks/useBatchReveal'

const contactSchema = z
  .object({
    name: z.string().min(2, 'Indique su nombre completo.'),
    email: z.string().email('Correo electrónico no válido.'),
    company: z.string().min(2, 'Indique empresa u organización.'),
    subject: z.string().min(3, 'Asunto demasiado corto.'),
    message: z
      .string()
      .min(30, 'Describa brevemente su necesidad (mín. 30 caracteres).'),
    privacy: z.boolean(),
  })
  .refine((data) => data.privacy === true, {
    message: 'Debe aceptar la política de confidencialidad.',
    path: ['privacy'],
  })

type ContactForm = z.infer<typeof contactSchema>

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [submitted, setSubmitted] = useState(false)
  useBatchReveal(sectionRef)

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      privacy: false,
    },
  })

  const onSubmit = () => {
    setSubmitted(true)
    reset()
    window.setTimeout(() => setSubmitted(false), 6000)
  }

  return (
    <section
      ref={sectionRef}
      id="contacto"
      className="relative border-t border-faint py-24 sm:py-32"
      aria-labelledby="contacto-heading"
    >
      <div className="container-vc">
        <SectionHeading
          titleId="contacto-heading"
          eyebrow="Contacto"
          title="Canales directos y cifrados para primer contacto."
          description="Para asuntos urgentes marque la línea global. El formulario web está monitorizado por nuestro equipo de intake; no utilizar para emergencias judiciales inmediatas."
          icon={Mail}
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              Línea global
            </p>
            <a
              href={`tel:${SITE.phoneGlobal.replace(/\s/g, '')}`}
              className="mt-2 block font-display text-2xl text-ivory hover:text-gold"
            >
              {SITE.phoneGlobal}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-2 block text-sm text-slate underline-offset-4 hover:text-ivory"
            >
              {SITE.email}
            </a>

            <div className="mt-12 space-y-8">
              {OFFICES.map((office) => (
                <article
                  key={office.id}
                  className="border-l border-gold/25 pl-5"
                >
                  <h3 className="flex items-center gap-2 font-display text-xl text-ivory">
                    <MapPin className="h-4 w-4 text-gold" aria-hidden />
                    {office.city}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {office.address}
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-xs text-slate">
                    <Phone className="h-3 w-3 text-gold/80" aria-hidden />
                    {office.phone}
                  </p>
                  <p className="mt-1 text-xs text-slate/80">{office.hours}</p>
                </article>
              ))}
            </div>

            <div
              className="mt-12 rounded-2xl border border-ivory/10 bg-carbon/50 p-6"
              aria-hidden
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
                Presencia
              </p>
              <svg viewBox="0 0 400 160" className="mt-4 w-full text-gold/40">
                <path
                  d="M40 100 Q100 40 160 90 T280 70 L360 50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
                {[
                  { cx: 80, cy: 95, label: 'NY' },
                  { cx: 160, cy: 88, label: 'LDN' },
                  { cx: 220, cy: 72, label: 'ZRH' },
                  { cx: 260, cy: 100, label: 'MAD' },
                ].map((d) => (
                  <g key={d.label}>
                    <circle cx={d.cx} cy={d.cy} r="5" className="fill-gold" />
                    <text
                      x={d.cx}
                      y={d.cy + 18}
                      textAnchor="middle"
                      className="fill-slate text-[9px] font-sans uppercase"
                    >
                      {d.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <div className="lg:col-span-7" data-reveal>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="rounded-2xl border border-ivory/10 bg-carbon/40 p-6 sm:p-10"
              noValidate
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre</Label>
                  <Input id="name" autoComplete="name" {...register('name')} />
                  {errors.name ? (
                    <p className="text-xs text-red-400" role="alert">
                      {errors.name.message}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Correo</Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    {...register('email')}
                  />
                  {errors.email ? (
                    <p className="text-xs text-red-400" role="alert">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="mt-6 space-y-2">
                <Label htmlFor="company">Empresa</Label>
                <Input id="company" {...register('company')} />
                {errors.company ? (
                  <p className="text-xs text-red-400" role="alert">
                    {errors.company.message}
                  </p>
                ) : null}
              </div>
              <div className="mt-6 space-y-2">
                <Label htmlFor="subject">Asunto</Label>
                <Input id="subject" {...register('subject')} />
                {errors.subject ? (
                  <p className="text-xs text-red-400" role="alert">
                    {errors.subject.message}
                  </p>
                ) : null}
              </div>
              <div className="mt-6 space-y-2">
                <Label htmlFor="message">Mensaje</Label>
                <Textarea id="message" rows={5} {...register('message')} />
                {errors.message ? (
                  <p className="text-xs text-red-400" role="alert">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>
              <div className="mt-6 flex items-start gap-3">
                <Controller
                  name="privacy"
                  control={control}
                  render={({ field }) => (
                    <input
                      id="privacy"
                      type="checkbox"
                      className="mt-1 h-4 w-4 rounded border-input bg-carbon text-gold focus:ring-gold"
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      onBlur={field.onBlur}
                      ref={field.ref}
                    />
                  )}
                />
                <Label htmlFor="privacy" className="text-xs leading-relaxed text-slate">
                  Confirmo que la información enviada es veraz y acepto el
                  tratamiento confidencial de mis datos conforme a la política
                  interna del bufete (demostración ficticia).
                </Label>
              </div>
              {errors.privacy ? (
                <p className="mt-2 text-xs text-red-400" role="alert">
                  {errors.privacy.message}
                </p>
              ) : null}

              <Button type="submit" className="mt-8 w-full sm:w-auto">
                Enviar solicitud
              </Button>

              {submitted ? (
                <p className="mt-6 text-sm text-gold" role="status" aria-live="polite">
                  Gracias. Hemos registrado su mensaje (simulación). Un miembro
                  del equipo de intake revisará su solicitud.
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
