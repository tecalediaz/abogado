import { useEffect, useRef, useState } from 'react'
import { site } from './content'

type CopiarTelefonoProps = {
  className?: string
}

async function copiarAlPortapapeles(texto: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(texto)
    return
  }

  const area = document.createElement('textarea')
  area.value = texto
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  document.execCommand('copy')
  document.body.removeChild(area)
}

export function CopiarTelefono({ className = '' }: CopiarTelefonoProps) {
  const [copiado, setCopiado] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const copiar = async () => {
    try {
      await copiarAlPortapapeles(site.telefono)
      setCopiado(true)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopiado(false), 2200)
    } catch {
      window.location.href = site.telefonoHref
    }
  }

  return (
    <button
      type="button"
      onClick={copiar}
      className={`relative min-w-[9.75rem] overflow-hidden border border-linea px-4 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] transition-colors hover:border-bronce hover:text-bronce-vivo ${copiado ? 'border-bronce text-bronce-vivo' : 'text-papel'} ${className}`}
      aria-label={copiado ? 'Número copiado al portapapeles' : `Copiar teléfono ${site.telefono}`}
    >
      <span
        aria-hidden={copiado}
        className={`block transition-all duration-300 ease-out ${
          copiado ? '-translate-y-3 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        {site.telefono}
      </span>
      <span
        aria-hidden={!copiado}
        className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out ${
          copiado ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        Copiado
      </span>
    </button>
  )
}
