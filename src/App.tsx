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

export default function App() {
  return (
    <div>
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-marino focus:px-4 focus:py-2 focus:text-white"
      >
        Ir al contenido principal
      </a>
      <Animaciones />
      <div className="sticky top-0 z-50">
        <BarraUrgencia />
        <Header />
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
