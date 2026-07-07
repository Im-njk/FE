import { cn } from '@/utils/cn'

export function Chip({ children, active, onClick, className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1.5 text-sm font-medium transition-all duration-200',
        active
          ? 'border-primary bg-primary text-white'
          : 'border-border bg-card text-text hover:border-primary/50',
        className
      )}
    >
      {children}
    </button>
  )
}
