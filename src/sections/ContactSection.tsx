import { zodResolver } from '@hookform/resolvers/zod'
import { MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod'

import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Textarea } from '../components/ui/textarea'
import { OFFICES } from '../constants/offices'
import { SITE } from '../constants/site'

const contactSchema = z
  .object({
    name: z.string().min(2, 'Indique su nombre.'),
    email: z.string().email('Correo no válido.'),
    phone: z.string().min(8, 'Indique un teléfono.'),
    message: z.string().min(20, 'Describa su consulta (mín. 20 caracteres).'),
    privacy: z.boolean(),
  })
  .refine((d) => d.privacy === true, {
    message: 'Debe aceptar la política.',
    path: ['privacy'],
  })

type ContactForm = z.infer<typeof contactSchema>

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const phoneHref = `tel:${SITE.phone.replace(/\s/g, '')}`
  const office = OFFICES[0]

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { privacy: false },
  })

  const onSubmit = () => {
    setSubmitted(true)
    reset()
    window.setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contacto" className="py-16 sm:py-20">
      <div className="container-bb">
        <div className="rounded-sm bg-vc-primary px-8 py-10 text-center text-vc-on-primary sm:px-12">
          <h2 className="font-serif text-3xl font-normal text-vc-on-primary">
            Inicie su consulta gratuita
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/90">
            Hablará con la abogada del estudio, no con un filtro telefónico
            (texto ficticio para demo).
          </p>
          <a
            href={phoneHref}
            className="mt-6 inline-block rounded-sm bg-vc-card px-8 py-3 text-sm font-bold uppercase text-vc-heading no-underline transition hover:bg-vc-bg-alt"
          >
            Llamar {SITE.phoneDisplay}
          </a>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="font-serif text-xl font-bold text-vc-heading">
              Oficina en {office.city}
            </h3>
            <p className="mt-4 flex gap-2 text-sm text-vc-muted">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-vc-link" />
              {office.address}
            </p>
            <p className="mt-2 flex gap-2 text-sm text-vc-muted">
              <Phone className="h-4 w-4 shrink-0 text-vc-link" />
              <a href={phoneHref} className="font-semibold">
                {office.phone}
              </a>
            </p>
            <p className="mt-2 text-sm text-vc-muted">{office.hours}</p>
            <a href={`mailto:${SITE.email}`} className="mt-4 inline-block text-sm font-semibold">
              {SITE.email}
            </a>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-sm border border-vc-border bg-vc-card p-6 shadow-sm"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Nombre</Label>
                <Input id="name" className="mt-1" {...register('name')} />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="email">Correo</Label>
                <Input id="email" type="email" className="mt-1" {...register('email')} />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                )}
              </div>
            </div>
            <div className="mt-4">
              <Label htmlFor="phone">Teléfono</Label>
              <Input id="phone" className="mt-1" {...register('phone')} />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
              )}
            </div>
            <div className="mt-4">
              <Label htmlFor="message">¿En qué podemos ayudarle?</Label>
              <Textarea id="message" rows={4} className="mt-1" {...register('message')} />
              {errors.message && (
                <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
              )}
            </div>
            <div className="mt-4 flex gap-2">
              <Controller
                name="privacy"
                control={control}
                render={({ field }) => (
                  <input
                    id="privacy"
                    type="checkbox"
                    className="mt-1 h-4 w-4"
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                    ref={field.ref}
                  />
                )}
              />
              <Label htmlFor="privacy" className="text-xs text-vc-muted">
                Acepto el tratamiento de datos en este formulario demo.
              </Label>
            </div>
            {errors.privacy && (
              <p className="mt-1 text-xs text-red-600">{errors.privacy.message}</p>
            )}
            <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
              Enviar consulta
            </button>
            {submitted && (
              <p className="mt-4 text-sm text-vc-success" role="status">
                Mensaje recibido (simulación). Gracias.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
