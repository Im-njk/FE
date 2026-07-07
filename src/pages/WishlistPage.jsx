import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Button } from '@/components/ui/Button'
import { EmptyState, WishlistEmptyIllustration } from '@/components/ui/EmptyState'
import { useWishlistStore } from '@/store/wishlistStore'
import { useCartStore } from '@/store/cartStore'
import { useToast } from '@/contexts/ToastContext'
import { formatPrice } from '@/utils/format'
import products from '@/data/products'

export default function WishlistPage() {
  const { items, remove } = useWishlistStore()
  const addToCart = useCartStore((s) => s.addItem)
  const { addToast } = useToast()

  const handleMoveToCart = (item) => {
    const product = products.find((p) => p.id === item.id)
    if (product) {
      addToCart(product, { size: product.sizes[0], color: product.colors[0], quantity: 1 })
      remove(item.id)
      addToast('Moved to cart')
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: 'Wishlist' }]} className="mb-6" />
        <EmptyState
          illustration={<WishlistEmptyIllustration />}
          title="Your wishlist is empty"
          description="Save items you love and shop them later."
          actionLabel="Start Shopping"
          actionHref="/shop"
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: 'Wishlist' }]} className="mb-6" />
      <h1 className="text-2xl md:text-3xl font-bold text-text mb-8">Wishlist ({items.length})</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {items.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="group relative"
          >
            <Link to={`/product/${item.slug}`}>
              <div className="aspect-[3/4] rounded-[var(--radius-image)] overflow-hidden bg-background">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <h3 className="mt-3 text-sm font-medium text-text line-clamp-2">{item.name}</h3>
              <p className="text-sm font-bold mt-1">{formatPrice(item.price)}</p>
            </Link>
            <div className="flex gap-2 mt-3">
              <Button size="sm" className="flex-1 gap-1" onClick={() => handleMoveToCart(item)}>
                <ShoppingBag className="h-3.5 w-3.5" /> Add to Cart
              </Button>
              <Button size="sm" variant="ghost" onClick={() => remove(item.id)} aria-label="Remove">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
