import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { SlidersHorizontal, LayoutGrid, List } from 'lucide-react'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Select } from '@/components/ui/Input'
import { Pagination } from '@/components/ui/Pagination'
import { Drawer } from '@/components/ui/Drawer'
import { ProductGrid } from '@/components/product/ProductGrid'
import { ShopFilters } from '@/components/product/ShopFilters'
import { QuickViewModal } from '@/components/product/QuickViewModal'
import { ProductGridSkeleton } from '@/components/ui/Skeleton'
import { EmptyState, SearchEmptyIllustration } from '@/components/ui/EmptyState'
import { fetchProducts } from '@/services/api/products'
import { SORT_OPTIONS } from '@/constants/navigation'
import { Button } from '@/components/ui/Button'

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    tag: searchParams.get('tag') || '',
    sort: searchParams.get('sort') || 'featured',
    priceRange: [0, 5000],
    colors: [],
    sizes: [],
    inStock: false,
  })
  const [page, setPage] = useState(1)
  const [view, setView] = useState('grid')
  const [filterOpen, setFilterOpen] = useState(false)
  const [quickView, setQuickView] = useState(null)

  const queryFilters = {
    ...filters,
    minPrice: filters.priceRange?.[0],
    maxPrice: filters.priceRange?.[1],
    page,
    limit: 12,
    tag: searchParams.get('tag') || filters.tag,
    sort: filters.sort,
  }

  const { data, isLoading } = useQuery({
    queryKey: ['products', queryFilters],
    queryFn: () => fetchProducts(queryFilters),
  })

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
    setPage(1)
  }

  const handleSortChange = (e) => {
    setFilters((f) => ({ ...f, sort: e.target.value }))
    setPage(1)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: 'Shop' }]} className="mb-6" />
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-text">Shop T-Shirts</h1>
          {data && <p className="text-muted text-sm mt-1">{data.total} tees</p>}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" className="lg:hidden gap-2" onClick={() => setFilterOpen(true)}>
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </Button>
          <div className="hidden sm:flex border border-border rounded-[var(--radius-button)] overflow-hidden">
            <button onClick={() => setView('grid')} className={`p-2 ${view === 'grid' ? 'bg-primary text-white' : 'hover:bg-background'}`} aria-label="Grid view">
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button onClick={() => setView('list')} className={`p-2 ${view === 'list' ? 'bg-primary text-white' : 'hover:bg-background'}`} aria-label="List view">
              <List className="h-4 w-4" />
            </button>
          </div>
          <Select
            options={SORT_OPTIONS}
            value={filters.sort}
            onChange={handleSortChange}
            className="w-44"
          />
        </div>
      </div>

      <div className="flex gap-8">
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24">
            <ShopFilters filters={filters} onChange={handleFilterChange} />
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          {isLoading ? (
            <ProductGridSkeleton />
          ) : data?.products.length === 0 ? (
            <EmptyState
              illustration={<SearchEmptyIllustration />}
              title="No products found"
              description="Try adjusting your filters or search terms."
              actionLabel="Clear Filters"
              onAction={() => handleFilterChange({})}
            />
          ) : (
            <>
              <ProductGrid products={data.products} view={view} onQuickView={setQuickView} />
              <Pagination
                currentPage={page}
                totalPages={data.totalPages}
                onPageChange={setPage}
                className="mt-12"
              />
            </>
          )}
        </div>
      </div>

      <Drawer isOpen={filterOpen} onClose={() => setFilterOpen(false)} title="Filters" side="left">
        <div className="p-6">
          <ShopFilters filters={filters} onChange={(f) => { handleFilterChange(f); setFilterOpen(false) }} />
        </div>
      </Drawer>

      <QuickViewModal product={quickView} isOpen={!!quickView} onClose={() => setQuickView(null)} />
    </div>
  )
}
