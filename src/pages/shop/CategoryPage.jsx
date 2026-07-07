import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ProductGrid } from '@/components/product/ProductGrid'
import { ShopFilters } from '@/components/product/ShopFilters'
import { QuickViewModal } from '@/components/product/QuickViewModal'
import { ProductGridSkeleton } from '@/components/ui/Skeleton'
import { fetchCategory, fetchProducts } from '@/services/api/products'

export default function CategoryPage() {
  const { slug } = useParams()
  const [filters, setFilters] = useState({ category: slug, priceRange: [0, 5000], colors: [], sizes: [], inStock: false, sort: 'featured' })
  const [page, setPage] = useState(1)
  const [quickView, setQuickView] = useState(null)

  const { data: category } = useQuery({ queryKey: ['category', slug], queryFn: () => fetchCategory(slug) })
  const { data, isLoading } = useQuery({
    queryKey: ['products', { ...filters, category: slug, page }],
    queryFn: () => fetchProducts({ ...filters, category: slug, page, limit: 12 }),
  })

  return (
    <>
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img
          src={category?.banner || category?.image}
          alt={category?.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative h-full flex flex-col justify-center mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white">{category?.name}</h1>
          <p className="text-white/80 mt-2 max-w-lg">{category?.description}</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: 'Shop', href: '/shop' }, { label: category?.name || '' }]} className="mb-6" />
        <div className="flex gap-8">
          <aside className="hidden lg:block w-64 shrink-0">
            <ShopFilters filters={{ ...filters, category: slug }} onChange={setFilters} />
          </aside>
          <div className="flex-1">
            {isLoading ? (
              <ProductGridSkeleton />
            ) : (
              <ProductGrid products={data?.products || []} onQuickView={setQuickView} />
            )}
          </div>
        </div>
      </div>

      <QuickViewModal product={quickView} isOpen={!!quickView} onClose={() => setQuickView(null)} />
    </>
  )
}
