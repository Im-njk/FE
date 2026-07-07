import { useState } from 'react'
import { formatPrice } from '@/utils/format'
import { cn } from '@/utils/cn'

export function PriceSlider({ min = 0, max = 5000, value, onChange, className }) {
  const [local, setLocal] = useState(value || [min, max])

  const handleChange = (index, val) => {
    const next = [...local]
    next[index] = Number(val)
    if (next[0] > next[1]) return
    setLocal(next)
    onChange?.(next)
  }

  return (
    <div className={cn('space-y-4', className)}>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted">{formatPrice(local[0])}</span>
        <span className="text-muted">{formatPrice(local[1])}</span>
      </div>
      <div className="relative h-2">
        <div className="absolute inset-0 rounded-full bg-border" />
        <div
          className="absolute h-full rounded-full bg-primary"
          style={{
            left: `${((local[0] - min) / (max - min)) * 100}%`,
            right: `${100 - ((local[1] - min) / (max - min)) * 100}%`,
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={local[0]}
          onChange={(e) => handleChange(0, e.target.value)}
          className="absolute inset-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-subtle"
          aria-label="Minimum price"
        />
        <input
          type="range"
          min={min}
          max={max}
          value={local[1]}
          onChange={(e) => handleChange(1, e.target.value)}
          className="absolute inset-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-subtle"
          aria-label="Maximum price"
        />
      </div>
    </div>
  )
}
