import { useEffect, useRef, useState } from 'react'
import { contacto } from './content'

const EVENTO = 'aviso-demo'

export function mostrarAvisoDemo() {
  window.dispatchEvent(new Event(EVENTO))
}

function esContactoDemo(href: string) {
  return href.startsWith('tel:') || href.includes('wa.me')
}

export function AvisoDemo() {
  const [abierto, setAbierto] = useState(false)
  const botonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const abrir = () => setAbierto(true)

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
    if (!abierto) return

    document.body.style.overflow = 'hidden'
    botonRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAbierto(false)
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [abierto])

  if (!abierto) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-marino/50 backdrop-blur-sm"
        aria-label="Cerrar"
        onClick={() => setAbierto(false)}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="aviso-demo-titulo"
        aria-describedby="aviso-demo-desc"
        className="relative w-full max-w-md bg-white p-8 shadow-2xl md:p-10"
      >
        <h2
          id="aviso-demo-titulo"
          className="font-serif text-2xl font-medium text-marino md:text-3xl"
        >
          {contacto.modal.titulo}
        </h2>
        <p id="aviso-demo-desc" className="mt-4 text-[0.9375rem] leading-relaxed text-carbon-suave">
          {contacto.modal.cuerpo}
        </p>
        <button
          ref={botonRef}
          type="button"
          className="btn-marino mt-8 w-full"
          onClick={() => setAbierto(false)}
        >
          {contacto.modal.cerrar}
        </button>
        <a
          href={contacto.modal.ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block text-center text-sm text-gris transition-colors hover:text-marino"
        >
          {contacto.modal.cta}
        </a>
      </div>
    </div>
  )
}
