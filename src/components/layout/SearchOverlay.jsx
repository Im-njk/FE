import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, TrendingUp, Clock, X } from 'lucide-react'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { useDebounce } from '@/hooks/useDebounce'
import { useSearchStore } from '@/store/searchStore'
import { SearchBar } from '@/components/ui/SearchBar'
import { TRENDING_SEARCHES } from '@/constants/navigation'
import { searchProductsApi } from '@/services/api/products'
import { formatPrice } from '@/utils/format'

export function SearchOverlay() {
  const { isOpen, close, recentSearches, addRecent } = useSearchStore()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const debouncedQuery = useDebounce(query, 200)
  const navigate = useNavigate()

  useLockBodyScroll(isOpen)

  useEffect(() => {
    const handleEsc = (e) => e.key === 'Escape' && close()
    if (isOpen) document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [isOpen, close])

  useEffect(() => {
    if (debouncedQuery.length > 1) {
      searchProductsApi(debouncedQuery).then(setResults)
    } else {
      setResults([])
    }
  }, [debouncedQuery])

  if (!isOpen) return null

  const handleSearch = (q) => {
    const term = q || query
    if (!term.trim()) return
    addRecent(term.trim())
    close()
    setQuery('')
    navigate(`/search?q=${encodeURIComponent(term.trim())}`)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleSearch()
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-sm"
        onClick={close}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-card shadow-card-hover mx-auto max-w-2xl mt-20 rounded-[var(--radius-card)] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-4 border-b border-border flex items-center gap-2">
            <div className="flex-1">
              <SearchBar
              value={query}
              onChange={(v) => {
                setQuery(v)
                if (v.length > 1) searchProductsApi(v).then(setResults)
                else setResults([])
              }}
              onSubmit={handleSubmit}
              placeholder="Search for products, categories..."
              autoFocus
            />
            </div>
            <button onClick={close} className="p-2 rounded-[var(--radius-button)] hover:bg-background shrink-0" aria-label="Close search">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-4">
            {results.length > 0 ? (
              <div className="space-y-1">
                {results.slice(0, 6).map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    onClick={() => { addRecent(product.name); close(); setQuery('') }}
                    className="flex items-center gap-3 p-2 rounded-[var(--radius-button)] hover:bg-background transition-colors"
                  >
                    <img src={product.images[0]} alt="" className="h-12 w-12 rounded-lg object-cover" loading="lazy" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text truncate">{product.name}</p>
                      <p className="text-sm text-primary font-semibold">{formatPrice(product.price)}</p>
                    </div>
                  </Link>
                ))}
                <button
                  onClick={() => handleSearch()}
                  className="w-full text-center py-2 text-sm text-primary font-medium hover:underline"
                >
                  View all results for "{query}"
                </button>
              </div>
            ) : query.length > 1 ? (
              <p className="text-center text-muted py-8 text-sm">No products found for "{query}"</p>
            ) : (
              <div className="space-y-6">
                {recentSearches.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted mb-3">
                      <Clock className="h-3.5 w-3.5" /> Recent Searches
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recentSearches.map((s) => (
                        <button
                          key={s}
                          onClick={() => { setQuery(s); handleSearch(s) }}
                          className="px-3 py-1.5 rounded-full bg-background text-sm text-text hover:bg-border/50 transition-colors"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted mb-3">
                    <TrendingUp className="h-3.5 w-3.5" /> Trending
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {TRENDING_SEARCHES.map((s) => (
                      <button
                        key={s}
                        onClick={() => { setQuery(s); handleSearch(s) }}
                        className="px-3 py-1.5 rounded-full bg-background text-sm text-text hover:bg-border/50 transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
