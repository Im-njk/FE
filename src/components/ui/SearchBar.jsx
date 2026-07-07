import { Search, X } from 'lucide-react'
import { cn } from '@/utils/cn'

export function SearchBar({ value, onChange, onSubmit, placeholder = 'Search products...', className, autoFocus }) {
  return (
    <form onSubmit={onSubmit} className={cn('relative', className)}>
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className="w-full rounded-[var(--radius-input)] border border-border bg-card py-3 pl-12 pr-10 text-sm text-text placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        aria-label="Search"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-background"
          aria-label="Clear search"
        >
          <X className="h-4 w-4 text-muted" />
        </button>
      )}
    </form>
  )
}
