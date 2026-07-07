import { useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { SearchBar } from '@/components/ui/SearchBar'
import { ProductGrid } from '@/components/product/ProductGrid'
import { ProductGridSkeleton } from '@/components/ui/Skeleton'
import { EmptyState, SearchEmptyIllustration } from '@/components/ui/EmptyState'
import { fetchProducts } from '@/services/api/products'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [input, setInput] = useState(query)
  const navigate = useNavigate()

  const { data, isLoading } = useQuery({
    queryKey: ['search', query],
    queryFn: () => fetchProducts({ search: query, limit: 24 }),
    enabled: query.length > 0,
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) navigate(`/search?q=${encodeURIComponent(input.trim())}`)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: 'Search' }]} className="mb-6" />
      <h1 className="text-2xl md:text-3xl font-bold text-text mb-6">Search</h1>
      <SearchBar value={input} onChange={setInput} onSubmit={handleSubmit} className="max-w-xl mb-8" />

      {query && (
        <p className="text-muted text-sm mb-6">
          {isLoading ? 'Searching...' : `${data?.total || 0} results for "${query}"`}
        </p>
      )}

      {isLoading ? (
        <ProductGridSkeleton />
      ) : data?.products.length === 0 && query ? (
        <EmptyState
          illustration={<SearchEmptyIllustration />}
          title="No results found"
          description={`We couldn't find anything matching "${query}". Try different keywords.`}
          actionLabel="Browse All Products"
          actionHref="/shop"
        />
      ) : (
        <ProductGrid products={data?.products || []} />
      )}
    </div>
  )
}
