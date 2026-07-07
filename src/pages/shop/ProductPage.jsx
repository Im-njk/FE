import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Truck, RotateCcw, Shield, Minus, Plus, ShoppingBag } from 'lucide-react'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ImageGallery } from '@/components/ui/ImageGallery'
import { Rating } from '@/components/ui/Rating'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Tabs } from '@/components/ui/Tabs'
import { ProductCarousel } from '@/components/product/ProductCarousel'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { useRecentlyViewedStore } from '@/store/recentlyViewedStore'
import { useToast } from '@/contexts/ToastContext'
import { fetchProduct, fetchProductReviews, fetchRelatedProducts } from '@/services/api/products'
import { formatPrice, calculateDiscount } from '@/utils/format'
import { cn } from '@/utils/cn'
import brand from '@/config/brand'

export default function ProductPage() {
  const { slug } = useParams()
  const [selectedColor, setSelectedColor] = useState(null)
  const [selectedSize, setSelectedSize] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const addToCart = useCartStore((s) => s.addItem)
  const { toggle, isInWishlist } = useWishlistStore()
  const addRecent = useRecentlyViewedStore((s) => s.add)
  const recentItems = useRecentlyViewedStore((s) => s.items)
  const { addToast } = useToast()

  const { data: product, isLoading } = useQuery({ queryKey: ['product', slug], queryFn: () => fetchProduct(slug) })
  const { data: reviews = [] } = useQuery({ queryKey: ['productReviews'], queryFn: fetchProductReviews })
  const { data: related = [] } = useQuery({ queryKey: ['related', slug], queryFn: () => fetchRelatedProducts(slug), enabled: !!slug })

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0])
      setSelectedSize(product.sizes[0])
      addRecent(product)
    }
  }, [product, addRecent])

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 animate-pulse">
          <div className="aspect-square bg-border rounded-[var(--radius-card)]" />
          <div className="space-y-4">
            <div className="h-8 bg-border rounded w-3/4" />
            <div className="h-4 bg-border rounded w-1/2" />
            <div className="h-24 bg-border rounded" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) return <div className="text-center py-16">Product not found</div>

  const discount = calculateDiscount(product.price, product.oldPrice)
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = () => {
    addToCart(product, { size: selectedSize, color: selectedColor, quantity })
    addToast('Added to cart')
  }

  const handleBuyNow = () => {
    handleAddToCart()
    window.location.href = '/checkout'
  }

  const tabs = [
    {
      id: 'description',
      label: 'Description',
      content: <p className="text-muted leading-relaxed">{product.description}</p>,
    },
    {
      id: 'specs',
      label: 'Specifications',
      content: (
        <dl className="space-y-3">
          {Object.entries(product.specs || {}).map(([key, val]) => (
            <div key={key} className="flex justify-between py-2 border-b border-border">
              <dt className="text-sm font-medium text-text capitalize">{key}</dt>
              <dd className="text-sm text-muted">{val}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: 'shipping',
      label: 'Shipping',
      content: (
        <div className="space-y-4 text-sm text-muted">
          <p>Free shipping on orders above {brand.currencySymbol}{brand.freeShippingThreshold}. Standard delivery in {product.deliveryDays}.</p>
          <p>Express shipping available at checkout (1-2 business days).</p>
        </div>
      ),
    },
    {
      id: 'returns',
      label: 'Returns',
      content: (
        <p className="text-sm text-muted">
          {brand.returnDays}-day hassle-free return policy. Items must be unused with original tags attached.
        </p>
      ),
    },
  ]

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 pb-28 md:pb-8">
        <Breadcrumb
          items={[
            { label: 'Shop', href: '/shop' },
            { label: product.category.replace(/-/g, ' '), href: `/category/${product.category}` },
            { label: product.name },
          ]}
          className="mb-6"
        />

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <ImageGallery images={product.images} alt={product.name} />

          <div className="space-y-6">
            <div>
              {product.tags[0] && <Badge variant="primary" className="mb-2">{product.tags[0]}</Badge>}
              <h1 className="text-2xl md:text-3xl font-bold text-text">{product.name}</h1>
              <div className="flex items-center gap-3 mt-2">
                <Rating value={product.rating} showValue />
                <span className="text-sm text-muted">({product.reviewCount} reviews)</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl md:text-3xl font-bold">{formatPrice(product.price)}</span>
              {discount > 0 && (
                <>
                  <span className="text-lg text-muted line-through">{formatPrice(product.oldPrice)}</span>
                  <Badge variant="danger">-{discount}%</Badge>
                </>
              )}
            </div>

            <p className="text-muted leading-relaxed">{product.description}</p>

            <div>
              <p className="text-sm font-medium mb-2">Color: <span className="text-muted">{selectedColor?.name}</span></p>
              <div className="flex gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c)}
                    className={cn('h-9 w-9 rounded-full border-2 transition-all', selectedColor?.name === c.name ? 'border-primary scale-110' : 'border-border')}
                    style={{ backgroundColor: c.hex }}
                    aria-label={c.name}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={cn(
                      'h-10 min-w-[2.75rem] px-3 rounded-[var(--radius-button)] border text-sm font-medium transition-colors',
                      selectedSize === s ? 'border-primary bg-primary text-white' : 'border-border hover:border-primary/50'
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Quantity</p>
              <div className="inline-flex items-center border border-border rounded-[var(--radius-button)]">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2.5 hover:bg-background" aria-label="Decrease quantity">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-2.5 hover:bg-background" aria-label="Increase quantity">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="hidden md:flex gap-3">
              <Button onClick={handleAddToCart} className="flex-1 gap-2" disabled={!product.inStock}>
                <ShoppingBag className="h-4 w-4" /> Add to Cart
              </Button>
              <Button onClick={handleBuyNow} variant="outline" className="flex-1" disabled={!product.inStock}>
                Buy Now
              </Button>
              <Button
                variant="secondary"
                size="icon"
                onClick={() => { toggle(product); addToast(inWishlist ? 'Removed from wishlist' : 'Added to wishlist') }}
                aria-label="Toggle wishlist"
              >
                ♥
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
              <div className="flex items-center gap-2 text-xs text-muted">
                <Truck className="h-4 w-4 text-primary shrink-0" />
                <span>Free shipping ₹{brand.freeShippingThreshold}+</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted">
                <RotateCcw className="h-4 w-4 text-primary shrink-0" />
                <span>{brand.returnDays}-day returns</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted">
                <Shield className="h-4 w-4 text-primary shrink-0" />
                <span>Secure checkout</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <Tabs tabs={tabs} />
        </div>

        <div className="mt-12">
          <h2 className="text-xl font-bold mb-6">Customer Reviews</h2>
          <div className="space-y-4">
            {reviews.map((r) => (
              <div key={r.id} className="p-4 rounded-[var(--radius-card)] border border-border">
                <div className="flex items-center gap-3">
                  <img src={r.avatar} alt={r.name} className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <p className="font-medium text-sm">{r.name}</p>
                    <Rating value={r.rating} size="sm" />
                  </div>
                  <span className="ml-auto text-xs text-muted">{r.date}</span>
                </div>
                <p className="font-medium text-sm mt-2">{r.title}</p>
                <p className="text-sm text-muted mt-1">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && <ProductCarousel products={related} title="You May Also Like" />}

      {/* Sticky mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-card border-t border-border p-4 flex gap-3">
        <Button onClick={handleAddToCart} className="flex-1" disabled={!product.inStock}>Add to Cart</Button>
        <Button onClick={handleBuyNow} variant="outline" className="flex-1" disabled={!product.inStock}>Buy Now</Button>
      </div>
    </>
  )
}
