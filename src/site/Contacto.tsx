import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { mostrarAvisoDemo } from './AvisoDemo'
import { contacto, site } from './content'

type Campo = 'nombre' | 'telefono' | 'correo' | 'mensaje' | 'privacidad'
type Errores = Partial<Record<Campo, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TELEFONO_RE = /^[\d\s+()-]{8,}$/

function validar(form: FormData): Errores {
  const errores: Errores = {}
  const nombre = String(form.get('nombre') ?? '').trim()
  const telefono = String(form.get('telefono') ?? '').trim()
  const correo = String(form.get('correo') ?? '').trim()
  const mensaje = String(form.get('mensaje') ?? '').trim()
  const privacidad = form.get('privacidad') === 'on'

  if (nombre.length < 2) errores.nombre = contacto.errores.nombre
  if (!TELEFONO_RE.test(telefono)) errores.telefono = contacto.errores.telefono
  if (correo && !EMAIL_RE.test(correo)) errores.correo = contacto.errores.correo
  if (mensaje.length < 20) errores.mensaje = contacto.errores.mensaje
  if (!privacidad) errores.privacidad = contacto.errores.privacidad

  return errores
}

export function Contacto() {
  const formRef = useRef<HTMLFormElement>(null)
  const [errores, setErrores] = useState<Errores>({})
  const [enviando, setEnviando] = useState(false)

  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const fallos = validar(form)

    if (Object.keys(fallos).length > 0) {
      setErrores(fallos)
      return
    }

    setErrores({})
    setEnviando(true)

    await new Promise((resolve) => setTimeout(resolve, 1400))

    setEnviando(false)
    formRef.current?.reset()
    mostrarAvisoDemo()
  }

  const claseInput = (conError: boolean) =>
    `mt-2 w-full border bg-white px-4 py-3 text-carbon outline-none transition-colors disabled:opacity-50 ${
      conError ? 'border-error' : 'border-piedra focus:border-marino'
    }`

  const campo = (
    id: Exclude<Campo, 'privacidad'>,
    label: string,
    type: string,
    required: boolean,
    autoComplete: string,
  ) => (
    <div>
      <label htmlFor={id} className="text-[0.75rem] font-medium uppercase tracking-[0.12em] text-gris">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        disabled={enviando}
        autoComplete={autoComplete}
        aria-invalid={errores[id] ? true : undefined}
        aria-describedby={errores[id] ? `${id}-error` : undefined}
        className={claseInput(Boolean(errores[id]))}
      />
      {errores[id] && (
        <p id={`${id}-error`} className="mt-2 text-sm text-error" role="alert">
          {errores[id]}
        </p>
      )}
    </div>
  )

  return (
    <section id="contacto" className="scroll-mt-[7.5rem] bg-white">
      <div className="container-mv py-20 md:py-28">
        <div className="max-w-2xl" data-reveal>
          <p className="copete">{contacto.copete}</p>
          <h2 className="titulo-seccion mt-4">{contacto.titulo}</h2>
          <p className="mt-5 text-carbon-suave">{contacto.intro}</p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href={site.telefonoHref} className="group block" data-reveal>
              <span className="text-[0.75rem] font-medium uppercase tracking-[0.12em] text-urgencia">
                {site.urgencias}
              </span>
              <span className="mt-1 block font-serif text-[clamp(1.75rem,4vw,2.4rem)] text-marino transition-colors group-hover:text-urgencia">
                {site.telefono}
              </span>
            </a>

            <dl className="mt-10">
              {[
                { dt: 'WhatsApp', dd: site.whatsapp, href: site.whatsappHref },
                { dt: 'Correo', dd: site.email, href: `mailto:${site.email}` },
                { dt: 'Estudio', dd: site.direccion, href: site.mapaHref },
                { dt: 'Horario', dd: site.horario },
              ].map((fila) => (
                <div
                  key={fila.dt}
                  className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-piedra py-4 last:border-b"
                  data-reveal
                >
                  <dt className="text-[0.75rem] font-medium uppercase tracking-[0.1em] text-gris">
                    {fila.dt}
                  </dt>
                  <dd className="text-[0.9875rem] text-carbon">
                    {fila.href ? (
                      <a
                        href={fila.href}
                        className="transition-colors hover:text-marino"
                        {...(fila.href.startsWith('http')
                          ? { target: '_blank', rel: 'noreferrer' }
                          : {})}
                      >
                        {fila.dd}
                      </a>
                    ) : (
                      fila.dd
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 aspect-[4/3] overflow-hidden border border-piedra" data-reveal>
              <iframe
                title="Mapa del estudio en Cochrane, Valparaíso"
                src={site.mapaEmbed}
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7" data-reveal data-reveal-delay="0.1">
            <div className="border border-piedra bg-niebla p-7 md:p-10">
              <h3 className="font-serif text-[1.65rem] text-marino">{contacto.formulario.titulo}</h3>
              <p className="mt-2 text-sm text-carbon-suave">{contacto.formulario.subtitulo}</p>

              <form ref={formRef} className="mt-8 space-y-6" onSubmit={enviar} noValidate>
                {campo('nombre', 'Nombre y apellido', 'text', true, 'name')}
                {campo('telefono', 'Teléfono', 'tel', true, 'tel')}
                {campo('correo', 'Correo (opcional)', 'email', false, 'email')}

                <div>
                  <label
                    htmlFor="mensaje"
                    className="text-[0.75rem] font-medium uppercase tracking-[0.12em] text-gris"
                  >
                    Cuente brevemente su situación
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={4}
                    required
                    disabled={enviando}
                    autoComplete="off"
                    aria-invalid={errores.mensaje ? true : undefined}
                    aria-describedby={errores.mensaje ? 'mensaje-error' : undefined}
                    className={`${claseInput(Boolean(errores.mensaje))} resize-none`}
                  />
                  {errores.mensaje && (
                    <p id="mensaje-error" className="mt-2 text-sm text-error" role="alert">
                      {errores.mensaje}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      name="privacidad"
                      disabled={enviando}
                      aria-invalid={errores.privacidad ? true : undefined}
                      aria-describedby={errores.privacidad ? 'privacidad-error' : undefined}
                      className="mt-1 h-4 w-4 shrink-0 accent-marino"
                    />
                    <span className="text-sm leading-relaxed text-carbon-suave">
                      {contacto.formulario.privacidad}
                    </span>
                  </label>
                  {errores.privacidad && (
                    <p id="privacidad-error" className="mt-2 text-sm text-error" role="alert">
                      {errores.privacidad}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={enviando}
                  className="btn-marino w-full disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {enviando ? contacto.formulario.enviando : contacto.formulario.enviar}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
