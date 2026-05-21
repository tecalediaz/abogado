export type SocialNetwork = 'instagram' | 'whatsapp' | 'x' | 'facebook'

export type SocialLink = {
  id: SocialNetwork
  label: string
  href: string
}

/** Enlaces ficticios para el demo */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/pilarlegal',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/543515550198',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    href: 'https://x.com/pilarlegal',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/pilarlegal',
  },
]
