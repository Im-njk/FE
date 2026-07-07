import { Star, StarHalf } from 'lucide-react'
import { cn } from '@/utils/cn'

export function Rating({ value, max = 5, size = 'md', showValue, className }) {
  const sizes = { sm: 'h-3.5 w-3.5', md: 'h-4 w-4', lg: 'h-5 w-5' }

  return (
    <div className={cn('flex items-center gap-1', className)} aria-label={`Rating: ${value} out of ${max}`}>
      {Array.from({ length: max }, (_, i) => {
        const filled = value >= i + 1
        const half = !filled && value >= i + 0.5
        const Icon = half ? StarHalf : Star
        return (
          <Icon
            key={i}
            className={cn(sizes[size], filled || half ? 'fill-warning text-warning' : 'text-border')}
          />
        )
      })}
      {showValue && <span className="ml-1 text-sm font-medium text-text">{value.toFixed(1)}</span>}
    </div>
  )
}
