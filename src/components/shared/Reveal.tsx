import { cn } from '../../lib/utils'

type RevealProps = {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'section' | 'article' | 'span'
}

export function Reveal({ children, className, as: Tag = 'div' }: RevealProps) {
  return (
    <Tag className={cn(className)} data-reveal>
      {children}
    </Tag>
  )
}
