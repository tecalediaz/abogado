import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

import { Button } from '../ui/button'
import { NAV_ITEMS } from '../../constants/navigation'
import { SITE } from '../../constants/site'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '../ui/sheet'

type MobileNavProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onNavigate: (href: string) => void
}

export function MobileNav({
  open,
  onOpenChange,
  onNavigate,
}: MobileNavProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex flex-col border-l border-gold/15 bg-pearl/98 px-8 py-10"
      >
        <SheetHeader className="text-left">
          <SheetTitle className="font-display text-3xl tracking-[0.12em] text-gold">
            Menú
          </SheetTitle>
          <SheetDescription className="text-xs uppercase tracking-[0.2em] text-slate">
            {SITE.name}
          </SheetDescription>
        </SheetHeader>

        <nav
          className="mt-10 flex flex-1 flex-col gap-1"
          aria-label="Móvil principal"
        >
          {NAV_ITEMS.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, x: 28 }}
              animate={
                open ? { opacity: 1, x: 0 } : { opacity: 0, x: 28 }
              }
              transition={{
                delay: open ? 0.04 * index : 0,
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex items-center justify-between border-b border-faint py-4 text-left text-lg text-ivory transition-colors hover:text-gold"
              onClick={() => onNavigate(item.href)}
            >
              <span className="font-display tracking-wide">{item.label}</span>
              <ArrowUpRight className="h-4 w-4 opacity-40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </motion.button>
          ))}
        </nav>

        <Button
          type="button"
          className="mt-6 uppercase tracking-[0.14em]"
          onClick={() => onNavigate('#contacto')}
        >
          Consulta confidencial
        </Button>
      </SheetContent>
    </Sheet>
  )
}
