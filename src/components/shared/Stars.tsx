export function Stars({ className }: { className?: string }) {
  return (
    <span className={className} aria-label="5 estrellas">
      {'★★★★★'.split('').map((s, i) => (
        <span key={i} className="text-vc-star">
          {s}
        </span>
      ))}
    </span>
  )
}
