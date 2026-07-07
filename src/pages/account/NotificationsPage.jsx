const notifications = [
  { id: 1, title: 'Order Delivered', message: 'Your order ORD-2026-001 has been delivered.', date: '2026-03-23', read: true },
  { id: 2, title: 'Summer Sale', message: 'Get 25% off with code SUMMER25. Limited time!', date: '2026-03-20', read: false },
  { id: 3, title: 'New Arrivals', message: 'Fresh styles just dropped. Check them out!', date: '2026-03-18', read: false },
]

export default function NotificationsPage() {
  return (
    <div className="space-y-3">
      {notifications.map((n) => (
        <div key={n.id} className={`p-4 rounded-[var(--radius-card)] border ${n.read ? 'border-border' : 'border-primary/30 bg-primary/5'}`}>
          <div className="flex justify-between">
            <p className="font-medium text-sm text-text">{n.title}</p>
            <span className="text-xs text-muted">{n.date}</span>
          </div>
          <p className="text-sm text-muted mt-1">{n.message}</p>
        </div>
      ))}
    </div>
  )
}
