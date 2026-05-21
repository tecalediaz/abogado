import type { Office } from '../types'

export const OFFICES: Office[] = [
  {
    id: 'ny',
    city: 'Nueva York',
    address: '450 Park Avenue, 22nd Floor, NY 10022',
    phone: '+1 (212) 555-0148',
    email: 'ny@velmontcrown.com',
    hours: 'Lun–Vie · 08:00–20:00 (ET)',
  },
  {
    id: 'ldn',
    city: 'Londres',
    address: '22 Bishopsgate, EC2N 4BQ',
    phone: '+44 20 5555 0190',
    email: 'london@velmontcrown.com',
    hours: 'Mon–Fri · 08:30–19:30 (GMT)',
  },
  {
    id: 'zrh',
    city: 'Zúrich',
    address: 'Bahnhofstrasse 45, 8001 Zürich',
    phone: '+41 44 555 02 11',
    email: 'zurich@velmontcrown.com',
    hours: 'Mo–Fr · 08:00–18:30 (CET)',
  },
  {
    id: 'mad',
    city: 'Madrid',
    address: 'Paseo de la Castellana 89, Planta 12, 28046',
    phone: '+34 91 555 03 44',
    email: 'madrid@velmontcrown.com',
    hours: 'Lun–Jue 09:00–20:00 · Vie 09:00–15:00 (CET)',
  },
]
