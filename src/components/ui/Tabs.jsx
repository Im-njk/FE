import { useState } from 'react'
import { cn } from '@/utils/cn'

export function Tabs({ tabs, defaultTab, onChange, className }) {
  const [active, setActive] = useState(defaultTab || tabs[0]?.id)

  const handleChange = (id) => {
    setActive(id)
    onChange?.(id)
  }

  const current = tabs.find((t) => t.id === active)

  return (
    <div className={className}>
      <div className="flex gap-1 border-b border-border" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={active === tab.id}
            onClick={() => handleChange(tab.id)}
            className={cn(
              'px-4 py-3 text-sm font-medium transition-colors relative',
              active === tab.id
                ? 'text-primary'
                : 'text-muted hover:text-text'
            )}
          >
            {tab.label}
            {active === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        ))}
      </div>
      <div className="pt-6" role="tabpanel">
        {current?.content}
      </div>
    </div>
  )
}
