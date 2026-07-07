import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Package, ChevronRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/EmptyState'
import { fetchOrders } from '@/services/api/products'
import { formatPrice } from '@/utils/format'
import { cn } from '@/utils/cn'

const statusColors = {
  delivered: 'success',
  shipped: 'primary',
  processing: 'warning',
  cancelled: 'danger',
}

export default function OrdersPage() {
  const { data: orders = [], isLoading } = useQuery({ queryKey: ['orders'], queryFn: fetchOrders })

  if (!isLoading && orders.length === 0) {
    return (
      <EmptyState
        title="No orders yet"
        description="When you place an order, it will appear here."
        actionLabel="Start Shopping"
        actionHref="/shop"
      />
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Link
          key={order.id}
          to={`/orders/${order.id}`}
          className="block p-4 md:p-6 rounded-[var(--radius-card)] bg-card border border-border hover:shadow-card transition-shadow"
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="font-semibold text-text">{order.id}</p>
              <p className="text-xs text-muted mt-0.5">{order.date}</p>
            </div>
            <Badge variant={statusColors[order.status]}>{order.status}</Badge>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {order.items.slice(0, 3).map((item, i) => (
                <img key={i} src={item.image} alt="" className="h-10 w-10 rounded-lg border-2 border-card object-cover" />
              ))}
            </div>
            <p className="text-sm text-muted flex-1">{order.items.length} item{order.items.length > 1 ? 's' : ''}</p>
            <p className="font-bold text-text">{formatPrice(order.total)}</p>
            <ChevronRight className="h-4 w-4 text-muted" />
          </div>
        </Link>
      ))}
    </div>
  )
}
