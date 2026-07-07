import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MEGA_MENU } from '@/constants/navigation'

export function MegaMenu({ isOpen }) {
  if (!isOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className="absolute left-0 right-0 top-full bg-card border-b border-border shadow-card z-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-4 gap-8">
          <div className="col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-4">Shop by Category</h3>
            <div className="grid grid-cols-4 gap-4">
              {MEGA_MENU.categories.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className="group flex flex-col gap-2"
                >
                  <div className="aspect-square overflow-hidden rounded-[var(--radius-image)] bg-background">
                    <img
                      src={cat.image}
                      alt={cat.label}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <span className="text-sm font-medium text-text group-hover:text-primary transition-colors">
                    {cat.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-4">Collections</h3>
            <ul className="space-y-3">
              {MEGA_MENU.collections.map((col) => (
                <li key={col.label}>
                  <Link
                    to={col.href}
                    className="text-sm font-medium text-text hover:text-primary transition-colors"
                  >
                    {col.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 p-4 rounded-[var(--radius-card)] bg-background">
              <p className="text-xs font-semibold text-primary uppercase tracking-wider">Limited Edition Tees</p>
              <p className="text-sm font-medium text-text mt-1">Small-batch prints & washes</p>
              <Link to="/shop?tag=limited" className="text-sm text-primary font-medium mt-2 inline-block hover:underline">
                Shop Now →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
