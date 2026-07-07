import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Trash2, Tag } from 'lucide-react'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { EmptyState, CartEmptyIllustration } from '@/components/ui/EmptyState'
import { ProductCarousel } from '@/components/product/ProductCarousel'
import { useCartStore } from '@/store/cartStore'
import { useToast } from '@/contexts/ToastContext'
import { validateCoupon } from '@/services/api/products'
import { formatPrice } from '@/utils/format'
import brand from '@/config/brand'
import { useQuery } from '@tanstack/react-query'
import { fetchBestSellers } from '@/services/api/products'

export default function CartPage() {
  const { items, updateQuantity, removeItem, getSubtotal, getShipping, getTotal, discount, coupon, applyCoupon, removeCoupon } = useCartStore()
  const { addToast } = useToast()
  const [couponCode, setCouponCode] = useState('')
  const [couponLoading, setCouponLoading] = useState(false)
  const { data: recommended = [] } = useQuery({ queryKey: ['bestSellers'], queryFn: fetchBestSellers })

  const handleCoupon = async () => {
    setCouponLoading(true)
    const result = await validateCoupon(couponCode, getSubtotal())
    setCouponLoading(false)
    if (result.valid) {
      applyCoupon(result.coupon, result.discount)
      addToast(`Coupon applied! You save ${formatPrice(result.discount)}`)
    } else {
      addToast(result.message, 'error')
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: 'Cart' }]} className="mb-6" />
        <EmptyState
          illustration={<CartEmptyIllustration />}
          title="Your cart is empty"
          description="Looks like you haven't added anything yet."
          actionLabel="Continue Shopping"
          actionHref="/shop"
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: 'Cart' }]} className="mb-6" />
      <h1 className="text-2xl md:text-3xl font-bold text-text mb-8">Shopping Cart ({items.length})</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex gap-4 p-4 rounded-[var(--radius-card)] bg-card border border-border"
              >
                <Link to={`/product/${item.slug}`} className="shrink-0 w-24 h-28 rounded-[var(--radius-image)] overflow-hidden">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.slug}`} className="font-medium text-text hover:text-primary line-clamp-2">{item.name}</Link>
                  <p className="text-xs text-muted mt-1">{item.color} / {item.size}</p>
                  <p className="font-bold text-text mt-2">{formatPrice(item.price)}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-border rounded-[var(--radius-button)]">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1.5 hover:bg-background" aria-label="Decrease">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <motion.span key={item.quantity} initial={{ scale: 1.2 }} animate={{ scale: 1 }} className="w-8 text-center text-sm font-medium">{item.quantity}</motion.span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1.5 hover:bg-background" aria-label="Increase">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="p-2 text-muted hover:text-danger transition-colors" aria-label="Remove item">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-4">
            <h2 className="font-semibold text-text">Order Summary</h2>

            <div className="flex gap-2">
              <input
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                placeholder="Coupon code"
                className="flex-1 rounded-[var(--radius-input)] border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none"
                disabled={!!coupon}
              />
              {coupon ? (
                <Button variant="ghost" size="sm" onClick={removeCoupon}>Remove</Button>
              ) : (
                <Button size="sm" onClick={handleCoupon} loading={couponLoading}>Apply</Button>
              )}
            </div>
            {coupon && (
              <p className="text-xs text-success flex items-center gap-1">
                <Tag className="h-3 w-3" /> {coupon.code} applied
              </p>
            )}

            <div className="space-y-2 text-sm border-t border-border pt-4">
              <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>{formatPrice(getSubtotal())}</span></div>
              <div className="flex justify-between"><span className="text-muted">Shipping</span><span>{getShipping() === 0 ? 'Free' : formatPrice(getShipping())}</span></div>
              {discount > 0 && <div className="flex justify-between text-success"><span>Discount</span><span>-{formatPrice(discount)}</span></div>}
              <div className="flex justify-between font-bold text-base pt-2 border-t border-border">
                <span>Total</span><span>{formatPrice(getTotal())}</span>
              </div>
            </div>

            {getSubtotal() < brand.freeShippingThreshold && (
              <p className="text-xs text-muted">Add {formatPrice(brand.freeShippingThreshold - getSubtotal())} more for free shipping</p>
            )}

            <Link to="/checkout">
              <Button className="w-full" size="lg">Proceed to Checkout</Button>
            </Link>
            <Link to="/shop" className="block text-center text-sm text-primary font-medium hover:underline">Continue Shopping</Link>
          </div>
        </div>
      </div>

      <ProductCarousel products={recommended} title="You Might Also Like" className="mt-12" />
    </div>
  )
}
