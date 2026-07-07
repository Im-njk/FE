import { Outlet, NavLink, Link } from 'react-router-dom'
import { User, Package, Heart, MapPin, Tag, Bell, Settings, LogOut } from 'lucide-react'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { useAuthStore } from '@/store/authStore'
import brand from '@/config/brand'
import { cn } from '@/utils/cn'

const sidebarLinks = [
  { to: '/account', icon: User, label: 'Profile', end: true },
  { to: '/orders', icon: Package, label: 'Orders' },
  { to: '/wishlist', icon: Heart, label: 'Wishlist' },
  { to: '/account/addresses', icon: MapPin, label: 'Addresses' },
  { to: '/account/coupons', icon: Tag, label: 'Coupons' },
  { to: '/account/notifications', icon: Bell, label: 'Notifications' },
  { to: '/account/settings', icon: Settings, label: 'Settings' },
]

export function AccountLayout({ title, breadcrumbs = [] }) {
  const logout = useAuthStore((s) => s.logout)

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {breadcrumbs.length > 0 && <Breadcrumb items={breadcrumbs} className="mb-6" />}
      <h1 className="text-2xl md:text-3xl font-bold text-text mb-8">{title}</h1>
      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 shrink-0">
          <nav className="space-y-1 lg:sticky lg:top-24">
            {sidebarLinks.map(({ to, icon: Icon, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-4 py-3 rounded-[var(--radius-button)] text-sm font-medium transition-colors',
                    isActive ? 'bg-primary/10 text-primary' : 'text-text hover:bg-background'
                  )
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
            <button
              onClick={logout}
              className="flex w-full items-center gap-3 px-4 py-3 rounded-[var(--radius-button)] text-sm font-medium text-danger hover:bg-danger/5 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </nav>
        </aside>
        <div className="flex-1 min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
