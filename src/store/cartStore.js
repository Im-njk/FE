import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import brand from '@/config/brand'

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      discount: 0,

      addItem: (product, { size, color, quantity = 1 }) => {
        const items = get().items
        const existing = items.find(
          (i) => i.productId === product.id && i.size === size && i.color === color.name
        )
        if (existing) {
          set({
            items: items.map((i) =>
              i.productId === product.id && i.size === size && i.color === color.name
                ? { ...i, quantity: i.quantity + quantity }
                : i
            ),
          })
        } else {
          set({
            items: [
              ...items,
              {
                id: `${product.id}-${size}-${color.name}`,
                productId: product.id,
                name: product.name,
                slug: product.slug,
                image: product.images[0],
                price: product.price,
                size,
                color: color.name,
                colorHex: color.hex,
                quantity,
              },
            ],
          })
        }
      },

      removeItem: (id) => set({ items: get().items.filter((i) => i.id !== id) }),

      updateQuantity: (id, quantity) => {
        if (quantity < 1) return
        set({
          items: get().items.map((i) => (i.id === id ? { ...i, quantity } : i)),
        })
      },

      applyCoupon: (coupon, discount) => set({ coupon, discount }),
      removeCoupon: () => set({ coupon: null, discount: 0 }),
      clearCart: () => set({ items: [], coupon: null, discount: 0 }),

      getSubtotal: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      getItemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      getShipping: () => {
        const subtotal = get().getSubtotal()
        return subtotal >= brand.freeShippingThreshold ? 0 : 99
      },
      getTotal: () => {
        const subtotal = get().getSubtotal()
        const shipping = get().getShipping()
        const discount = get().discount
        return Math.max(0, subtotal + shipping - discount)
      },
    }),
    { name: `${brand.name.toLowerCase()}-cart` }
  )
)
