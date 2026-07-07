import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Heart, ShoppingBag, User, Menu } from 'lucide-react'
import brand from '@/config/brand'
import { NAV_LINKS } from '@/constants/navigation'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { useSearchStore } from '@/store/searchStore'
import { MegaMenu } from './MegaMenu'
import { MobileNav } from './MobileNav'
import { cn } from '@/utils/cn'

export function Navbar() {
  const { isScrolled } = useScrollPosition()
  const cartCount = useCartStore((s) => s.getItemCount())
  const wishlistCount = useWishlistStore((s) => s.items.length)
  const openSearch = useSearchStore((s) => s.open)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <motion.header
        className={cn(
          'sticky top-0 z-40 transition-all duration-300',
          isScrolled ? 'bg-card/95 backdrop-blur-md shadow-subtle' : 'bg-card'
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            <button
              className="lg:hidden p-2 -ml-2 rounded-[var(--radius-button)] hover:bg-background"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link to="/" className="shrink-0">
              <span className="text-xl font-extrabold tracking-tight text-text">{brand.name}</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              <div
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <Link
                  to="/shop"
                  className="text-sm font-medium text-text hover:text-primary transition-colors py-2"
                >
                  Shop
                </Link>
                <AnimatePresence>{megaOpen && <MegaMenu isOpen={megaOpen} />}</AnimatePresence>
              </div>
              {NAV_LINKS.slice(1).map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm font-medium text-text hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={openSearch}
                className="p-2.5 rounded-[var(--radius-button)] hover:bg-background transition-colors"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </button>
              <Link
                to="/wishlist"
                className="relative p-2.5 rounded-[var(--radius-button)] hover:bg-background transition-colors"
                aria-label={`Wishlist${wishlistCount ? `, ${wishlistCount} items` : ''}`}
              >
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <motion.span
                    key={wishlistCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </Link>
              <Link
                to="/cart"
                className="relative p-2.5 rounded-[var(--radius-button)] hover:bg-background transition-colors"
                aria-label={`Cart${cartCount ? `, ${cartCount} items` : ''}`}
              >
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </Link>
              <Link
                to="/account"
                className="hidden sm:flex p-2.5 rounded-[var(--radius-button)] hover:bg-background transition-colors"
                aria-label="Account"
              >
                <User className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </motion.header>

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
