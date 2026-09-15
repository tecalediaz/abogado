import { useEffect, useState } from 'react'
import { Abogado } from './site/Abogado'
import { Animaciones } from './site/Animaciones'
import { AvisoDemo } from './site/AvisoDemo'
import { Areas } from './site/Areas'
import { BarraUrgencia } from './site/BarraUrgencia'
import { Contacto } from './site/Contacto'
import { Footer } from './site/Footer'
import { Header } from './site/Header'
import { Hero } from './site/Hero'
import { Lugar } from './site/Lugar'
import { Orientacion } from './site/Orientacion'
import { Proceso } from './site/Proceso'
import { VolverArriba } from './site/VolverArriba'

const UMBRAL_COMPACTO = 16

function useBarrasCompactas() {
  const [compacto, setCompacto] = useState(
    () => typeof window !== 'undefined' && window.scrollY > UMBRAL_COMPACTO,
  )

  useEffect(() => {
    const onScroll = () => setCompacto(window.scrollY > UMBRAL_COMPACTO)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return compacto
}

export default function App() {
  const compacto = useBarrasCompactas()

  return (
    <div>
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-marino focus:px-4 focus:py-2 focus:text-white"
      >
        Ir al contenido principal
      </a>
      <Animaciones />
      <div className="sticky top-0 z-50" data-compacto={compacto || undefined}>
        <BarraUrgencia compacto={compacto} />
        <Header compacto={compacto} />
      </div>
      <main>
        <Hero />
        <Proceso />
        <Lugar />
        <Areas />
        <Abogado />
        <Orientacion />
        <Contacto />
      </main>
      <Footer />
      <VolverArriba />
      <AvisoDemo />
    </div>
  )
}
