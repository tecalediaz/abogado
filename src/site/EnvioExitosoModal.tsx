import { useEffect, useRef } from 'react'
import { contacto } from './content'

type EnvioExitosoModalProps = {
  abierto: boolean
  onCerrar: () => void
  nombre: string
}

export function EnvioExitosoModal({ abierto, onCerrar, nombre }: EnvioExitosoModalProps) {
  const botonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!abierto) return

    document.body.style.overflow = 'hidden'
    botonRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCerrar()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [abierto, onCerrar])

  if (!abierto) return null

  const primerNombre = nombre.trim().split(/\s+/)[0] || ''

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-tinta/80 backdrop-blur-sm"
        aria-label="Cerrar"
        onClick={onCerrar}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-envio-titulo"
        aria-describedby="modal-envio-desc"
        className="relative w-full max-w-md border border-linea bg-tinta-2 p-8 shadow-2xl md:p-10"
      >
        <p className="caratula text-bronce-vivo">{contacto.modal.etiqueta}</p>
        <h2
          id="modal-envio-titulo"
          className="mt-4 font-display text-2xl font-medium text-papel md:text-3xl"
        >
          {contacto.modal.titulo}
        </h2>
        <p id="modal-envio-desc" className="mt-4 text-[0.9375rem] leading-relaxed text-papel-dim">
          {primerNombre
            ? contacto.modal.cuerpo.replace('{nombre}', primerNombre)
            : contacto.modal.cuerpoSinNombre}
        </p>
        <p className="mt-4 text-sm text-papel-dim/80">{contacto.modal.nota}</p>
        <button
          ref={botonRef}
          type="button"
          className="btn-bronce mt-8 w-full justify-center"
          onClick={onCerrar}
        >
          {contacto.modal.cerrar}
        </button>
      </div>
    </div>
  )
}
