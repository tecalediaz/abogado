---
name: bioglio-penal
description: >-
  Mantiene y extiende el sitio de Ramiro Machton (abogado penalista en
  Valparaíso). Sistema Plaza Justicia: niebla + piedra + marino, acento
  rojo solo para urgencia, Ibarra Real Nova + Figtree. Usar para nuevas
  secciones, cambios de copy o de paleta.
---

# Sitio Ramiro Machton — Plaza Justicia

Estudio unipersonal penal en Valparaíso, a pasos de la Corte de Apelaciones.
Todo el contenido vive en `src/site/content.ts`; los componentes en `src/site/`.

## Paleta (tokens en `@theme`, `src/styles/globals.css`)

| Rol | Hex | Clase |
|-----|-----|-------|
| Fondo | `#F3F5F7` | `bg-niebla` |
| Superficie | `#ffffff` | `bg-white` |
| Piedra / líneas | `#D5DCE3` | `border-piedra` |
| Marino | `#1A2744` | `bg-marino` / `text-marino` |
| Texto | `#1C2128` | `text-carbon` |
| Urgencia (solo CTA) | `#B4232C` | `bg-urgencia` / `btn-urgencia` |

No reintroducir Jost, fondos `noche` ni el sistema Marval.

## Tipografía (Google Fonts en `index.html`)

- **Ibarra Real Nova** (`font-serif`): titulares.
- **Figtree** (`font-sans`): cuerpo y UI.

## Utilidades

`container-mv`, `btn-urgencia`, `btn-marino`, `btn-contorno`, `copete`, `titulo-seccion`.

## Animaciones (`src/site/Animaciones.tsx`)

Scroll nativo + IntersectionObserver. `data-reveal` / `data-reveal-delay`.
`prefers-reduced-motion` desactiva todo.

## Estructura (`App.tsx`)

BarraUrgencia + Header (sticky) → Hero (retrato + tesis) → Proceso (4 etapas)
→ Lugar (foto Corte de Apelaciones) → Áreas (lista editorial) → Abogado
(bio + línea de tiempo 2017–2022) → Orientación (2 notas) → Contacto
(datos + mapa OSM + formulario simulado) → Footer marino.
Flotante: `VolverArriba`. Sin chatbot.

## Marca y assets

| Archivo | Uso |
|---------|-----|
| `public/favicon.png` | Favicon |
| `public/logo-machton.png` | Wordmark (`SiteLogo`) |
| `public/perfil-machton.png` | Retrato (hero y abogado) |
| `public/valparaiso-corte.jpg` | Lugar (Wikimedia, Corte de Apelaciones) |
| `public/valparaiso-plaza.jpg` | Orientación (Plaza Sotomayor) |
| `public/valparaiso-cerros.jpg` | Orientación (Cerro Alegre) |
| `public/logo-tecalediaz.png` | Crédito del footer |

## Reglas

- Barra roja de urgencia siempre visible: llamar / WhatsApp.
- Header claro con nav en desktop; overlay en móvil.
- El rojo solo en urgencia. El resto es niebla, blanco y marino.
- Formulario simulado. Llamar, WhatsApp y el envío del form abren el aviso demo de tecAlediaz (`AvisoDemo`). No contactan al estudio.
- Disclaimer en `content.ts` y footer.
- Checklist: `npm run build` OK; probar 390 px / 768 px / desktop.
