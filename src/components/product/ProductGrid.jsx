import { ProductCard } from './ProductCard'
import { cn } from '@/utils/cn'

export function ProductGrid({ products, onQuickView, view = 'grid', className }) {
  if (view === 'list') {
    return (
      <div className={cn('space-y-4', className)}>
        {products.map((product) => (
          <div key={product.id} className="flex gap-4 p-4 rounded-[var(--radius-card)] bg-card border border-border">
            <a href={`/product/${product.slug}`} className="shrink-0 w-32 aspect-[3/4] rounded-[var(--radius-image)] overflow-hidden">
              <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
            </a>
            <div className="flex-1 min-w-0 py-1">
              <h3 className="font-medium text-text">{product.name}</h3>
              <p className="text-sm text-muted mt-1 line-clamp-2">{product.description}</p>
              <p className="text-lg font-bold text-text mt-2">₹{product.price.toLocaleString('en-IN')}</p>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className={cn('grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6', className)}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
      ))}
    </div>
  )
}
