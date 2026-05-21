# Referencia Briskman → Pilar Legal (demo)

## Mapeo de secciones

| Briskman (EN) | Este proyecto (ES) |
|---------------|-------------------|
| Redes sociales (barra superior) | `SocialBar` + `SOCIAL_LINKS` |
| Header + 1-877 phone | `SiteHeader` + `SITE.phone` |
| Hero PI lawyers | `HeroSection` — juicios comerciales Córdoba |
| Risk-free badge | `HeroBadge` — sin honorarios ficticio |
| Trust clients / results | `TrustSection` |
| Case results $ | `CaseResultsSection` — ARS |
| Top 5 reasons | `WhyChooseSection` |
| Lawsuit steps 1–7 | `ProcessSection` |
| Types of PI claims | `PracticeTypesSection` — tipos comerciales |
| Our Attorneys | `AttorneySection` — 1 abogado |
| Long testimonials | `TestimonialsSection` |
| FAQs | `FaqSection` |
| Contact | `ContactSection` |

## Paleta del proyecto (reemplaza azul Briskman)

Implementada en `src/styles/globals.css` como `--vc-*`. Modo claro/oscuro con clase `.dark` en `<html>`.

- Primario: `#19002C`
- Acento CTA: `#D4AF37`
- Links: `#6B3A8C` (light) / `#9B7ACF` (dark)

## Anclas de navegación

```ts
{ id: 'abogados', label: 'Abogados', href: '#abogados' }
{ id: 'servicios', label: 'Servicios', href: '#areas' }
{ id: 'testimonios', label: 'Testimonios', href: '#testimonios' }
{ id: 'contacto', label: 'Contacto', href: '#contacto' }
```

## Extensión futura

- Chat flotante (widget referencia): opcional, no bloqueante
- Pestaña «Escribinos»: `position: fixed; left: 0`
- Blog / ubicaciones: páginas hijas, misma paleta
