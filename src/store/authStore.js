import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import brand from '@/config/brand'

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      updateProfile: (data) =>
        set((state) => ({ user: { ...state.user, ...data } })),
    }),
    { name: `${brand.name.toLowerCase()}-auth` }
  )
)
