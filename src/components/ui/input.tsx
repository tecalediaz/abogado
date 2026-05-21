import * as React from 'react'

import { cn } from '../../lib/utils'

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-10 w-full rounded-sm border border-vc-border bg-vc-card px-3 py-2 text-sm text-vc-text shadow-sm transition-colors placeholder:text-vc-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vc-accent-muted disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        ref={ref}
        {...props}
      />
    )
  },
)
Input.displayName = 'Input'

export { Input }
