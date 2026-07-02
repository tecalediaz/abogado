import { Animaciones } from './site/Animaciones'
import { Areas } from './site/Areas'
import { Contacto } from './site/Contacto'
import { Footer } from './site/Footer'
import { Header } from './site/Header'
import { Hero } from './site/Hero'
import { Metodo } from './site/Metodo'
import { Perfil } from './site/Perfil'

export default function App() {
  return (
    <div className="grain">
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-bronce focus:px-4 focus:py-2 focus:text-tinta"
      >
        Ir al contenido principal
      </a>
      <Animaciones />
      <Header />
      <main>
        <Hero />
        <Areas />
        <Metodo />
        <Perfil />
        <Contacto />
      </main>
      <Footer />
    </div>
  )
}
