import { FILTER_COLORS, FILTER_SIZES } from '@/constants/navigation'
import { PriceSlider } from '@/components/ui/PriceSlider'
import { Chip } from '@/components/ui/Chip'
import categories from '@/data/categories'
import { cn } from '@/utils/cn'

export function ShopFilters({ filters, onChange, className }) {
  const update = (key, value) => onChange({ ...filters, [key]: value })

  const toggleArray = (key, value) => {
    const arr = filters[key] || []
    const next = arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]
    update(key, next)
  }

  return (
    <div className={cn('space-y-6', className)}>
      <div>
        <h3 className="text-sm font-semibold text-text mb-3">Categories</h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={filters.category === cat.slug}
                onChange={() => update('category', filters.category === cat.slug ? '' : cat.slug)}
                className="accent-primary"
              />
              <span className="text-sm text-text">{cat.name}</span>
              <span className="text-xs text-muted ml-auto">({cat.productCount})</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-text mb-3">Price Range</h3>
        <PriceSlider
          min={0}
          max={5000}
          value={filters.priceRange || [0, 5000]}
          onChange={(range) => update('priceRange', range)}
        />
      </div>

      <div>
        <h3 className="text-sm font-semibold text-text mb-3">Color</h3>
        <div className="flex flex-wrap gap-2">
          {FILTER_COLORS.map((c) => (
            <button
              key={c.name}
              onClick={() => toggleArray('colors', c.name)}
              className={cn(
                'h-8 w-8 rounded-full border-2 transition-all',
                (filters.colors || []).includes(c.name) ? 'border-primary scale-110' : 'border-border'
              )}
              style={{ backgroundColor: c.hex }}
              title={c.name}
              aria-label={c.name}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-text mb-3">Size</h3>
        <div className="flex flex-wrap gap-2">
          {FILTER_SIZES.map((s) => (
            <Chip
              key={s}
              active={(filters.sizes || []).includes(s)}
              onClick={() => toggleArray('sizes', s)}
            >
              {s}
            </Chip>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStock || false}
            onChange={(e) => update('inStock', e.target.checked)}
            className="accent-primary rounded"
          />
          <span className="text-sm text-text">In Stock Only</span>
        </label>
      </div>

      <button
        onClick={() => onChange({})}
        className="text-sm text-primary font-medium hover:underline"
      >
        Clear All Filters
      </button>
    </div>
  )
}
