import { Moon, Sun } from 'lucide-react'

import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../lib/utils'
import { Button } from '../ui/button'

type ThemeToggleProps = {
  compact?: boolean
  className?: string
}

export function ThemeToggle({ compact = false, className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn(
        'shrink-0 rounded-full text-ivory hover:bg-ivory/10 hover:text-gold',
        compact ? 'h-8 w-8' : 'h-9 w-9 sm:h-10 sm:w-10',
        className,
      )}
      onClick={toggleTheme}
      aria-label={isDark ? 'Activar tema claro' : 'Activar tema oscuro'}
      title={isDark ? 'Tema claro' : 'Tema oscuro'}
    >
      {isDark ? (
        <Sun className={cn(compact ? 'h-4 w-4' : 'h-[1.125rem] w-[1.125rem]')} />
      ) : (
        <Moon className={cn(compact ? 'h-4 w-4' : 'h-[1.125rem] w-[1.125rem]')} />
      )}
    </Button>
  )
}
