import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { contacto, site } from './content'
import { EnvioExitosoModal } from './EnvioExitosoModal'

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
  const [modalAbierto, setModalAbierto] = useState(false)
  const [nombreEnviado, setNombreEnviado] = useState('')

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

    const nombre = String(form.get('nombre') ?? '').trim()

    await new Promise((resolve) => setTimeout(resolve, 1400))

    setEnviando(false)
    setNombreEnviado(nombre)
    setModalAbierto(true)
    formRef.current?.reset()
  }

  const campo = (
    id: Exclude<Campo, 'privacidad'>,
    label: string,
    type: string,
    required: boolean,
    autoComplete: string,
  ) => (
    <div>
      <label htmlFor={id} className="caratula text-papel-dim">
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
        className={`mt-2 w-full border-b bg-transparent pb-3 text-papel outline-none transition-colors disabled:opacity-50 ${
          errores[id] ? 'border-error' : 'border-linea focus:border-bronce'
        }`}
      />
      {errores[id] && (
        <p id={`${id}-error`} className="mt-2 text-sm text-error" role="alert">
          {errores[id]}
        </p>
      )}
    </div>
  )

  return (
    <section id="contacto" className="scroll-mt-16 bg-tinta-2">
      <EnvioExitosoModal
        abierto={modalAbierto}
        onCerrar={() => setModalAbierto(false)}
        nombre={nombreEnviado}
      />

      <div className="container-rb py-20 md:py-28">
        <p className="caratula" data-reveal>
          Contacto
        </p>

        <div className="mt-8 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2
              className="font-display text-4xl font-medium leading-tight tracking-tight text-papel md:text-5xl"
              data-split
            >
              Ante una detención, cada hora cuenta.
            </h2>
            <p className="mt-6 max-w-md text-papel-dim" data-reveal>
              {contacto.intro}
            </p>

            <a
              href={site.telefonoHref}
              className="group mt-10 block"
              data-reveal
              data-reveal-delay="0.1"
            >
              <span className="caratula">Guardia 24 hs</span>
              <span className="mt-2 block font-display text-[clamp(1.9rem,5vw,3.4rem)] font-medium tracking-tight text-papel transition-colors duration-300 group-hover:text-bronce-vivo">
                {site.telefono}
              </span>
            </a>

            <dl className="mt-12 max-w-md">
              {[
                { dt: 'WhatsApp', dd: site.telefono, href: site.whatsappHref },
                { dt: 'Correo', dd: site.email, href: `mailto:${site.email}` },
                { dt: 'Estudio', dd: site.direccion },
                { dt: 'Horario', dd: site.horario },
              ].map((fila) => (
                <div
                  key={fila.dt}
                  className="hairline-t grid grid-cols-[6.5rem_1fr] gap-4 py-4 last:border-b last:border-linea"
                  data-reveal
                >
                  <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-papel-dim">
                    {fila.dt}
                  </dt>
                  <dd className="text-[0.9375rem] text-papel">
                    {fila.href ? (
                      <a
                        href={fila.href}
                        className="transition-colors hover:text-bronce-vivo"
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
          </div>

          <div className="lg:col-span-5 lg:col-start-8" data-reveal data-reveal-delay="0.15">
            <div className="border border-linea p-7 md:p-9">
              <h3 className="font-display text-2xl text-papel">{contacto.formulario.titulo}</h3>
              <p className="mt-2 text-sm text-papel-dim">{contacto.formulario.subtitulo}</p>

              <form
                ref={formRef}
                className="mt-8 space-y-6"
                onSubmit={enviar}
                noValidate
              >
                {campo('nombre', 'Nombre y apellido', 'text', true, 'name')}
                {campo('telefono', 'Teléfono', 'tel', true, 'tel')}
                {campo('correo', 'Correo (opcional)', 'email', false, 'email')}

                <div>
                  <label htmlFor="mensaje" className="caratula text-papel-dim">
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
                    className={`mt-2 w-full resize-none border-b bg-transparent pb-3 text-papel outline-none transition-colors disabled:opacity-50 ${
                      errores.mensaje ? 'border-error' : 'border-linea focus:border-bronce'
                    }`}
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
                      className="mt-1 h-4 w-4 shrink-0 accent-bronce"
                    />
                    <span className="text-sm leading-relaxed text-papel-dim">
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
                  className="btn-bronce w-full justify-center disabled:cursor-not-allowed disabled:opacity-60"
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
