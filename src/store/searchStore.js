import { create } from 'zustand'

export const useSearchStore = create((set) => ({
  isOpen: false,
  recentSearches: [],
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  addRecent: (query) =>
    set((state) => ({
      recentSearches: [query, ...state.recentSearches.filter((s) => s !== query)].slice(0, 5),
    })),
  clearRecent: () => set({ recentSearches: [] }),
}))
