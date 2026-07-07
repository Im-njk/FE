import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { Drawer } from '@/components/ui/Drawer'
import { NAV_LINKS, MEGA_MENU } from '@/constants/navigation'
import brand from '@/config/brand'

export function MobileNav({ isOpen, onClose }) {
  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={brand.name} side="left">
      <div className="p-6 space-y-6">
        <nav className="space-y-1">
          <Link
            to="/shop"
            onClick={onClose}
            className="block py-3 text-base font-semibold text-text hover:text-primary transition-colors"
          >
            Shop All Tees
          </Link>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={onClose}
              className="block py-3 text-base font-medium text-text hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">Categories</h3>
          <div className="space-y-1">
            {MEGA_MENU.categories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                onClick={onClose}
                className="block py-2 text-sm text-text hover:text-primary transition-colors"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-border space-y-3">
          <Link to="/account" onClick={onClose} className="block text-sm font-medium text-text hover:text-primary">
            My Account
          </Link>
          <Link to="/orders" onClick={onClose} className="block text-sm font-medium text-text hover:text-primary">
            My Orders
          </Link>
          <Link to="/wishlist" onClick={onClose} className="block text-sm font-medium text-text hover:text-primary">
            Wishlist
          </Link>
        </div>
      </div>
    </Drawer>
  )
}
