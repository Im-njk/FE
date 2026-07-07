import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import brand from '@/config/brand'

export const useRecentlyViewedStore = create(
  persist(
    (set, get) => ({
      items: [],

      add: (product) => {
        const filtered = get().items.filter((i) => i.id !== product.id)
        set({
          items: [
            { id: product.id, name: product.name, slug: product.slug, image: product.images[0], price: product.price },
            ...filtered,
          ].slice(0, 8),
        })
      },
    }),
    { name: `${brand.name.toLowerCase()}-recent` }
  )
)
