import { motion } from 'framer-motion'
import type { ComponentProps } from 'react'

import { Button } from '../ui/button'
import { cn } from '../../lib/utils'

type MagneticButtonProps = ComponentProps<typeof Button>

export function MagneticButton({
  className,
  children,
  ...props
}: MagneticButtonProps) {
  return (
    <motion.span
      className="inline-block"
      data-cursor="magnetic"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
    >
      <Button className={cn(className)} {...props}>
        {children}
      </Button>
    </motion.span>
  )
}
