import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Eye, ShoppingBag, Truck } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Rating } from '@/components/ui/Rating'
import { Button } from '@/components/ui/Button'
import { useWishlistStore } from '@/store/wishlistStore'
import { useCartStore } from '@/store/cartStore'
import { useToast } from '@/contexts/ToastContext'
import { formatPrice, calculateDiscount } from '@/utils/format'
import { cn } from '@/utils/cn'

export function ProductCard({ product, onQuickView, className }) {
  const [hovered, setHovered] = useState(false)
  const { toggle, isInWishlist } = useWishlistStore()
  const addToCart = useCartStore((s) => s.addItem)
  const { addToast } = useToast()
  const inWishlist = isInWishlist(product.id)
  const discount = calculateDiscount(product.price, product.oldPrice)

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const added = toggle(product)
    addToast(added ? 'Added to wishlist' : 'Removed from wishlist', added ? 'success' : 'info')
  }

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, { size: product.sizes[0], color: product.colors[0], quantity: 1 })
    addToast('Added to cart')
  }

  const tagLabels = { new: 'New', trending: 'Trending', bestseller: 'Best Seller', limited: 'Limited' }
  const primaryTag = product.tags[0]

  return (
    <motion.div
      className={cn('group relative', className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
    >
      <Link to={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-image)] bg-background">
          <img
            src={hovered && product.hoverImage ? product.hoverImage : product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {primaryTag && (
            <Badge variant={primaryTag === 'limited' ? 'danger' : 'primary'} className="absolute top-3 left-3">
              {tagLabels[primaryTag]}
            </Badge>
          )}
          {discount > 0 && (
            <Badge variant="danger" className="absolute top-3 right-3">
              -{discount}%
            </Badge>
          )}

          <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 p-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <button
              onClick={handleWishlist}
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full bg-card shadow-card hover:scale-105 transition-transform',
                inWishlist && 'text-danger'
              )}
              aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <motion.div animate={inWishlist ? { scale: [1, 1.3, 1] } : {}}>
                <Heart className={cn('h-4 w-4', inWishlist && 'fill-danger')} />
              </motion.div>
            </button>
            {onQuickView && (
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); onQuickView(product) }}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-card shadow-card hover:scale-105 transition-transform"
                aria-label="Quick view"
              >
                <Eye className="h-4 w-4" />
              </button>
            )}
            <button
              onClick={handleAddToCart}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-card hover:scale-105 transition-transform"
              aria-label="Add to cart"
            >
              <ShoppingBag className="h-4 w-4" />
            </button>
          </div>

          {!product.inStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <span className="rounded-full bg-card px-4 py-1.5 text-sm font-semibold">Out of Stock</span>
            </div>
          )}
        </div>

        <div className="mt-3 space-y-1.5">
          <div className="flex gap-1">
            {product.colors.slice(0, 4).map((c) => (
              <span
                key={c.name}
                className="h-3.5 w-3.5 rounded-full border border-border"
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
          </div>
          <h3 className="text-sm font-medium text-text line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <Rating value={product.rating} size="sm" />
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-text">{formatPrice(product.price)}</span>
            {product.oldPrice > product.price && (
              <span className="text-xs text-muted line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          {product.deliveryDays && (
            <div className="flex items-center gap-1 text-xs text-muted">
              <Truck className="h-3 w-3" />
              <span>Delivery in {product.deliveryDays}</span>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
