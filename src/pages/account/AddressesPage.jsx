import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

const addresses = [
  { id: 1, name: 'Home', line: '42 Park Street, Mumbai, Maharashtra 400001', default: true },
  { id: 2, name: 'Office', line: '15 MG Road, Bangalore, Karnataka 560001', default: false },
]

export default function AddressesPage() {
  return (
    <div className="space-y-4">
      {addresses.map((addr) => (
        <div key={addr.id} className="p-4 rounded-[var(--radius-card)] border border-border flex justify-between">
          <div>
            <p className="font-medium text-text">{addr.name} {addr.default && <span className="text-xs text-primary">(Default)</span>}</p>
            <p className="text-sm text-muted mt-1">{addr.line}</p>
          </div>
          <Button variant="ghost" size="sm">Edit</Button>
        </div>
      ))}
      <Button variant="secondary">Add New Address</Button>
    </div>
  )
}
