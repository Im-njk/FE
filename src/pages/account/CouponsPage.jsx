import coupons from '@/data/coupons'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/contexts/ToastContext'

export default function CouponsPage() {
  const { addToast } = useToast()

  return (
    <div className="space-y-4">
      {coupons.map((coupon) => (
        <div key={coupon.code} className="p-4 rounded-[var(--radius-card)] border border-dashed border-primary/30 bg-primary/5 flex items-center justify-between">
          <div>
            <Badge variant="primary">{coupon.code}</Badge>
            <p className="text-sm text-text mt-2">{coupon.description}</p>
            <p className="text-xs text-muted mt-1">Min order: ₹{coupon.minOrder}</p>
          </div>
          <Button size="sm" variant="outline" onClick={() => { navigator.clipboard.writeText(coupon.code); addToast('Coupon copied!') }}>
            Copy
          </Button>
        </div>
      ))}
    </div>
  )
}
