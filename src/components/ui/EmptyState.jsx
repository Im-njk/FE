import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from './Button'
import { cn } from '@/utils/cn'

export function EmptyState({
  illustration,
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
  className,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn('flex flex-col items-center justify-center py-16 px-4 text-center', className)}
    >
      {illustration && (
        <div className="mb-6 w-48 h-48 flex items-center justify-center">
          {illustration}
        </div>
      )}
      <h3 className="text-xl font-semibold text-text mb-2">{title}</h3>
      <p className="text-muted max-w-md mb-6">{description}</p>
      {actionLabel && actionHref && (
        <Link to={actionHref}>
          <Button>{actionLabel}</Button>
        </Link>
      )}
      {actionLabel && onAction && !actionHref && (
        <Button onClick={onAction}>{actionLabel}</Button>
      )}
    </motion.div>
  )
}

export function CartEmptyIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
      <rect x="40" y="60" width="120" height="100" rx="12" fill="#E5E7EB" />
      <path d="M60 60 L70 40 H130 L140 60" stroke="#9CA3AF" strokeWidth="3" fill="none" />
      <circle cx="80" cy="150" r="8" fill="#2563EB" opacity="0.3" />
      <circle cx="120" cy="150" r="8" fill="#2563EB" opacity="0.3" />
      <rect x="70" y="80" width="60" height="4" rx="2" fill="#9CA3AF" opacity="0.5" />
      <rect x="70" y="95" width="40" height="4" rx="2" fill="#9CA3AF" opacity="0.3" />
    </svg>
  )
}

export function WishlistEmptyIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
      <path d="M100 160 C60 120 30 90 30 65 C30 45 45 30 65 30 C80 30 92 38 100 50 C108 38 120 30 135 30 C155 30 170 45 170 65 C170 90 140 120 100 160Z" fill="#E5E7EB" />
      <path d="M100 140 C70 110 50 85 50 65 C50 52 60 42 72 42 C82 42 90 48 100 60 C110 48 118 42 128 42 C140 42 150 52 150 65 C150 85 130 110 100 140Z" fill="#2563EB" opacity="0.2" />
    </svg>
  )
}

export function SearchEmptyIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
      <circle cx="90" cy="90" r="40" stroke="#E5E7EB" strokeWidth="6" />
      <line x1="120" y1="120" x2="150" y2="150" stroke="#E5E7EB" strokeWidth="6" strokeLinecap="round" />
      <text x="100" y="170" textAnchor="middle" fill="#9CA3AF" fontSize="14">No results</text>
    </svg>
  )
}
