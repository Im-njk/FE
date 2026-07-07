import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Rating } from '@/components/ui/Rating'
import { Badge } from '@/components/ui/Badge'
import { useCartStore } from '@/store/cartStore'
import { useToast } from '@/contexts/ToastContext'
import { formatPrice, calculateDiscount } from '@/utils/format'
import { cn } from '@/utils/cn'

export function QuickViewModal({ product, isOpen, onClose }) {
  const [selectedColor, setSelectedColor] = useState(product?.colors[0])
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0])
  const addToCart = useCartStore((s) => s.addItem)
  const { addToast } = useToast()

  if (!product) return null

  const discount = calculateDiscount(product.price, product.oldPrice)

  const handleAdd = () => {
    addToCart(product, { size: selectedSize, color: selectedColor, quantity: 1 })
    addToast('Added to cart')
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <div className="grid md:grid-cols-2 gap-6 p-6">
        <div className="aspect-square rounded-[var(--radius-image)] overflow-hidden bg-background">
          <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div className="space-y-4">
          <div>
            {product.tags[0] && <Badge variant="primary" className="mb-2">{product.tags[0]}</Badge>}
            <h2 className="text-xl font-bold text-text">{product.name}</h2>
            <Rating value={product.rating} showValue className="mt-2" />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
            {discount > 0 && (
              <>
                <span className="text-muted line-through">{formatPrice(product.oldPrice)}</span>
                <Badge variant="danger">-{discount}%</Badge>
              </>
            )}
          </div>
          <p className="text-sm text-muted line-clamp-3">{product.description}</p>

          <div>
            <p className="text-sm font-medium mb-2">Color: {selectedColor?.name}</p>
            <div className="flex gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c)}
                  className={cn(
                    'h-8 w-8 rounded-full border-2 transition-all',
                    selectedColor?.name === c.name ? 'border-primary scale-110' : 'border-border'
                  )}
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
                    'h-9 min-w-[2.5rem] px-3 rounded-[var(--radius-button)] border text-sm font-medium transition-colors',
                    selectedSize === s ? 'border-primary bg-primary text-white' : 'border-border hover:border-primary/50'
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button onClick={handleAdd} className="flex-1" disabled={!product.inStock}>
              Add to Cart
            </Button>
            <Link to={`/product/${product.slug}`} onClick={onClose}>
              <Button variant="secondary">View Details</Button>
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  )
}
