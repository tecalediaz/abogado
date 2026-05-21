import { cn } from '../../lib/utils'

type ImagePlaceholderProps = {
  src: string
  alt: string
  className?: string
  priority?: boolean
}

export function ImagePlaceholder({
  src,
  alt,
  className,
  priority,
}: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden bg-carbon-raised',
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="h-full w-full object-cover opacity-90 transition duration-700 hover:scale-[1.03] hover:opacity-100"
        style={{
          filter:
            'grayscale(0.35) contrast(1.05) sepia(0.12) saturate(0.85)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 mix-blend-soft-light"
        style={{
          background:
            'linear-gradient(145deg, rgba(138,112,64,0.16), transparent 45%, rgba(28,24,18,0.22))',
        }}
      />
    </div>
  )
}
