import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import brand from '@/config/brand'

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],

      toggle: (product) => {
        const exists = get().items.find((i) => i.id === product.id)
        if (exists) {
          set({ items: get().items.filter((i) => i.id !== product.id) })
          return false
        }
        set({
          items: [
            ...get().items,
            {
              id: product.id,
              name: product.name,
              slug: product.slug,
              image: product.images[0],
              price: product.price,
              oldPrice: product.oldPrice,
              rating: product.rating,
            },
          ],
        })
        return true
      },

      remove: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
      isInWishlist: (id) => get().items.some((i) => i.id === id),
      clear: () => set({ items: [] }),
    }),
    { name: `${brand.name.toLowerCase()}-wishlist` }
  )
)
