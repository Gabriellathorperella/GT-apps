export function StarRow({ stars, max = 3, size = 'text-2xl' }: { stars: number; max?: number; size?: string }) {
  return (
    <div className={`flex gap-0.5 ${size}`} aria-label={`${stars} out of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < stars ? 'opacity-100' : 'opacity-25 grayscale'}>
          ⭐
        </span>
      ))}
    </div>
  )
}
