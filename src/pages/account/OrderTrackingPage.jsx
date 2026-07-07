import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Check } from 'lucide-react'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Badge } from '@/components/ui/Badge'
import { fetchOrder } from '@/services/api/products'
import { formatPrice } from '@/utils/format'
import { cn } from '@/utils/cn'

export default function OrderTrackingPage() {
  const { id } = useParams()
  const { data: order, isLoading } = useQuery({ queryKey: ['order', id], queryFn: () => fetchOrder(id) })

  if (isLoading) return <div className="animate-pulse h-64 bg-border rounded-[var(--radius-card)]" />
  if (!order) return <p>Order not found</p>

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: 'Orders', href: '/orders' }, { label: order.id }]} className="mb-6" />
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-text">{order.id}</h1>
          <p className="text-muted text-sm mt-1">Placed on {order.date}</p>
        </div>
        <Badge variant={order.status === 'delivered' ? 'success' : 'primary'}>{order.status}</Badge>
      </div>

      {/* Timeline */}
      <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border mb-8">
        <h2 className="font-semibold mb-6">Tracking</h2>
        <div className="space-y-0">
          {order.timeline.map((step, i) => (
            <div key={step.status} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-full border-2',
                  step.done ? 'bg-primary border-primary text-white' : 'border-border text-muted'
                )}>
                  {step.done && <Check className="h-4 w-4" />}
                </div>
                {i < order.timeline.length - 1 && (
                  <div className={cn('w-0.5 h-12', step.done ? 'bg-primary' : 'bg-border')} />
                )}
              </div>
              <div className="pb-8">
                <p className={cn('font-medium text-sm', step.done ? 'text-text' : 'text-muted')}>{step.status}</p>
                {step.date && <p className="text-xs text-muted mt-0.5">{step.date} {step.time}</p>}
              </div>
            </div>
          ))}
        </div>
        {order.shipping.tracking && (
          <p className="text-sm text-muted mt-2">Tracking: <span className="font-mono text-text">{order.shipping.tracking}</span></p>
        )}
      </div>

      {/* Items */}
      <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border">
        <h2 className="font-semibold mb-4">Items</h2>
        {order.items.map((item, i) => (
          <div key={i} className="flex gap-4 py-3 border-b border-border last:border-0">
            <img src={item.image} alt="" className="h-16 w-16 rounded-lg object-cover" />
            <div className="flex-1">
              <p className="font-medium text-sm">{item.name}</p>
              <p className="text-xs text-muted">{item.color} / {item.size} × {item.quantity}</p>
            </div>
            <p className="font-medium text-sm">{formatPrice(item.price * item.quantity)}</p>
          </div>
        ))}
        <div className="flex justify-between font-bold pt-4 mt-2 border-t border-border">
          <span>Total</span>
          <span>{formatPrice(order.total)}</span>
        </div>
      </div>
    </div>
  )
}
