---
name: bioglio-penal
description: >-
  Mantiene y extiende el sitio de Ramiro Machton (abogado penalista).
  Sistema editorial oscuro: tinta + papel + bronce, tipografías Besley /
  Archivo / IBM Plex Mono, animaciones GSAP + Lenis. Usar para nuevas
  secciones, cambios de copy o de paleta.
---

# Sitio Ramiro Machton — sistema editorial oscuro

Un solo tema (oscuro), sin modo claro. Todo el contenido vive en
`src/site/content.ts`; los componentes en `src/site/`.

## Paleta (tokens en `@theme`, `src/styles/globals.css`)

| Rol | Hex | Clase |
|-----|-----|-------|
| Fondo tinta | `#141210` | `bg-tinta` |
| Fondo alterno | `#1b1815` | `bg-tinta-2` |
| Texto papel | `#e9e2d3` | `text-papel` |
| Texto atenuado | `#a29a87` | `text-papel-dim` |
| Acento bronce | `#b4854d` | `bronce` |
| Bronce vivo (hover) | `#d2a468` | `bronce-vivo` |
| Líneas | `#332e26` | `border-linea` |

No reintroducir el dorado `#d4af37` ni el morado del diseño anterior.

## Tipografía (Google Fonts en `index.html`)

- **Besley** (`font-display`): titulares, serif Clarendon.
- **Archivo** (`font-sans`): cuerpo.
- **IBM Plex Mono** (`font-mono`): etiquetas "carátula" — firma visual.

## Utilidades propias

`container-rb`, `caratula`, `btn-bronce`, `btn-fantasma`, `hairline-t`,
`.duotono` (imágenes), `.grain` (grano global).

## Animaciones (`src/site/Animaciones.tsx`)

- Lenis (scroll suave) + GSAP ScrollTrigger + SplitText.
- Atributos: `data-split` (titulares por líneas), `data-reveal` /
  `data-reveal-delay`, `data-parallax` (imágenes).
- `prefers-reduced-motion` desactiva todo (clase `reduce-motion` en `<html>`).
- Los elementos `[data-split]`/`[data-reveal]` arrancan en `opacity: 0` vía CSS.

## Marca y assets

| Archivo | Uso |
|---------|-----|
| `public/favicon.png` | Favicon y apple-touch-icon |
| `public/logo-machton.png` | Wordmark en header y footer (`SiteLogo`) |
| `src/site/SiteLogo.tsx` | Componente del logo |

Rutas también en `site.logo` y `site.favicon` (`content.ts`).

## Reglas

- Sin cards con sombras ni bordes redondeados: retícula, líneas finas y aire.
- Secciones: Hero → Áreas (acordeón) → Método (`bg-tinta-2`) → Perfil → Contacto (`bg-tinta-2`) → Footer.
- El menú móvil vive FUERA del `<header>` (el backdrop-blur crea un containing block que rompe `position: fixed`).
- Mantener disclaimer legal en `content.ts` y footer (sin referencias a demo).
- Checklist: `npm run build` OK; probar 390 px / 768 px / desktop.
