import { useEffect, useRef, useState, type AnimationEvent } from 'react'
import { contacto } from './content'

const EVENTO = 'aviso-demo'

export function mostrarAvisoDemo() {
  window.dispatchEvent(new Event(EVENTO))
}

function esContactoDemo(href: string) {
  return href.startsWith('tel:') || href.includes('wa.me')
}

function reduceMotion() {
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.classList.contains('reduce-motion')
  )
}

export function AvisoDemo() {
  const [abierto, setAbierto] = useState(false)
  const [saliendo, setSaliendo] = useState(false)
  const botonRef = useRef<HTMLButtonElement>(null)
  const abiertoRef = useRef(false)
  const saliendoRef = useRef(false)
  const visible = abierto || saliendo
  abiertoRef.current = abierto
  saliendoRef.current = saliendo

  const abrir = () => {
    saliendoRef.current = false
    setSaliendo(false)
    setAbierto(true)
  }

  const cerrar = () => {
    if (!abiertoRef.current || saliendoRef.current) return
    setAbierto(false)
    if (reduceMotion()) {
      saliendoRef.current = false
      setSaliendo(false)
      return
    }
    saliendoRef.current = true
    setSaliendo(true)
  }

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const destino = (e.target as Element | null)?.closest?.('a')
      if (!destino) return
      const href = destino.getAttribute('href') ?? ''
      if (!esContactoDemo(href)) return
      e.preventDefault()
      abrir()
    }

    window.addEventListener(EVENTO, abrir)
    document.addEventListener('click', onClick, true)

    return () => {
      window.removeEventListener(EVENTO, abrir)
      document.removeEventListener('click', onClick, true)
    }
  }, [])

  useEffect(() => {
    if (!visible) return

    document.body.style.overflow = 'hidden'
    botonRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cerrar()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [visible])

  useEffect(() => {
    if (!saliendo) return
    const id = window.setTimeout(() => {
      saliendoRef.current = false
      setSaliendo(false)
    }, 320)
    return () => window.clearTimeout(id)
  }, [saliendo])

  const alTerminarSalida = (e: AnimationEvent<HTMLDivElement>) => {
    if (!saliendoRef.current) return
    if (e.animationName !== 'aviso-vidrio-out' && e.animationName !== 'aviso-velo-out') return
    saliendoRef.current = false
    setSaliendo(false)
  }

  if (!visible) return null

  const fase = saliendo ? 'aviso-capa-out' : 'aviso-capa-in'

  return (
    <div
      className={`aviso-capa fixed inset-0 z-[100] flex items-center justify-center p-4 ${fase}`}
      role="presentation"
      onAnimationEnd={alTerminarSalida}
    >
      <button
        type="button"
        className="aviso-velo absolute inset-0 bg-[#0a0d14]/28 backdrop-blur-sm"
        aria-label="Cerrar"
        onClick={cerrar}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="aviso-demo-titulo"
        className="aviso-vidrio relative w-full max-w-md overflow-hidden p-8 md:p-10"
      >
        <div
          className="pointer-events-none absolute -top-12 left-6 h-28 w-48 rounded-full bg-white/55 blur-3xl"
          aria-hidden
        />
        <img
          src={contacto.modal.logo}
          alt={contacto.modal.logoAlt}
          className="relative h-7 w-auto opacity-80 brightness-0 invert"
          width={196}
          height={27}
        />
        <h2
          id="aviso-demo-titulo"
          className="aviso-titulo relative mt-5 text-base font-normal tracking-[0.01em] text-gris"
        >
          {contacto.modal.titulo}
        </h2>
        <button
          ref={botonRef}
          type="button"
          className="relative mt-8 w-full rounded-full bg-marino px-6 py-3 text-[0.9375rem] font-medium tracking-[0.02em] text-white transition-colors duration-300 hover:bg-marino-2"
          onClick={cerrar}
        >
          {contacto.modal.cerrar}
        </button>
        <a
          href={contacto.modal.ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-4 block text-center text-sm text-gris transition-colors hover:text-marino"
        >
          {contacto.modal.cta}
        </a>
      </div>
    </div>
  )
}
