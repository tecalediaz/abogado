---
name: briskman-law-homepage
description: >-
  Rediseña o extiende landings de bufetes al estilo briskmanandbriskman.com en
  español, con paleta morado/dorado, modo claro y oscuro, y tokens vc-* del
  proyecto. Usar para header, secciones de conversión y ThemeToggle junto a
  Contacto.
---

# Briskman Law Homepage (español + temas)

Referencia de layout: https://www.briskmanandbriskman.com/

## Cuándo usar

- Mantener o extender la home de Pilar Legal (demo Córdoba, juicios comerciales)
- Añadir secciones de conversión o ajustar copy en `src/constants/`
- Cambiar colores respetando tokens `--vc-*` en `:root` y `.dark`

## Paleta de marca (ambos modos)

| Rol | Hex | Token |
|-----|-----|-------|
| Primario | `#19002C` | `--vc-primary` |
| Hover primario | `#2E0049` | `--vc-primary-hover` |
| Secundario | `#0A2540` | `--vc-secondary` |
| Acento (CTAs) | `#D4AF37` | `--vc-accent` |
| Acento morado | `#6B3A8C` / `#9B7ACF` (dark) | `--vc-accent-muted` |
| Link | `#6B3A8C` / `#9B7ACF` (dark) | `--vc-link` |
| Éxito | `#00A86B` | `--vc-success` |
| Error | `#C53D3D` | `--vc-destructive` |

### Modo claro

| Elemento | Hex | Token |
|----------|-----|-------|
| Fondo | `#F8F7F4` | `--vc-bg` |
| Fondo alt | `#F1F0EC` | `--vc-bg-alt` |
| Tarjetas | `#FFFFFF` | `--vc-card` |
| Texto | `#1C1C1C` | `--vc-text` |
| Muted | `#555555` | `--vc-muted` |
| Bordes | `#E5E3DD` | `--vc-border` |

### Modo oscuro

| Elemento | Hex | Token |
|----------|-----|-------|
| Fondo | `#0F0A1A` | `--vc-bg` |
| Fondo alt | `#150D24` | `--vc-bg-alt` |
| Tarjetas | `#1C1433` | `--vc-card` |
| Texto | `#F0EBFF` | `--vc-text` |
| Muted | `#B8B0CC` | `--vc-muted` |
| Bordes | `#2A1F45` | `--vc-border` |

Clases Tailwind: `bg-vc-bg`, `text-vc-primary`, `btn-primary` (dorado), etc. Ver `src/styles/globals.css`.

## Tema claro / oscuro

- `ThemeProvider` en `src/app/App.tsx`
- Persistencia: `localStorage` clave `vc-theme`
- Script anti-flash en `index.html`
- `ThemeToggle` en header **inmediatamente después del enlace Contacto** (desktop y móvil)
- Meta `theme-color`: `#F8F7F4` (light) / `#0F0A1A` (dark)

## Orden de secciones

1. `SocialBar` — Instagram, WhatsApp, X, Facebook
2. `SiteHeader` (nav + Contacto + ThemeToggle + teléfono)
3. `HeroSection`
4. `TrustSection`
5. `CaseResultsSection`
6. `WhyChooseSection`
7. `ProcessSection`
8. `PracticeTypesSection` (`#areas`)
9. `AttorneySection` (`#abogados`)
10. `TestimonialsSection` (`#testimonios`)
11. `FaqSection`
12. `ContactSection` (`#contacto`)
13. `SiteFooter`

## Reglas de UI

- CTAs principales: utilidad `btn-primary` → fondo dorado `--vc-accent`
- Bandas de autoridad / contacto: fondo `--vc-primary`, texto `--vc-on-primary`
- Footer: `--vc-primary`
- Hero: overlay oscuro sobre foto; badge circular dorado
- No reintroducir paleta azul Briskman (`#2b7bb9`) salvo petición explícita
- Copy y montos ficticios en constants; disclaimer en footer

## Marca y assets

| Archivo | Uso |
|---------|-----|
| `public/favicon.png` | Favicon (columna blanca sobre `#19002C`) |
| `public/logo-light.png` | Header en modo claro |
| `public/logo-dark.png` | Header en modo oscuro y footer |
| `src/components/shared/SiteLogo.tsx` | Intercambia logos con clase `dark:` |

## Checklist

- [ ] ThemeToggle visible junto a Contacto en desktop
- [ ] Contraste legible en light y dark
- [ ] `npm run build` OK
- [ ] Skill y `globals.css` sincronizados si cambia la paleta

Ver [reference.md](reference.md).
