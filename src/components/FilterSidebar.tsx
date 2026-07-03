'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

interface FilterState {
  types: string[]
  priceRange: [number, number]
  scent: string[]
}

export default function FilterSidebar({
  filters,
  onChange,
  mobileOpen,
  onClose,
}: {
  filters: FilterState
  onChange: (filters: FilterState) => void
  mobileOpen: boolean
  onClose: () => void
}) {
  const [localFilters, setLocalFilters] = useState(filters)

  const types = ['Teas', 'Oils', 'Spices', 'Wellness']
  const scents = ['Woody', 'Earthy', 'Floral', 'Spicy', 'Sweet']

  const updateFilter = (key: keyof FilterState, value: string[] | [number, number]) => {
    const updated = { ...localFilters, [key]: value }
    setLocalFilters(updated)
    onChange(updated)
  }

  const toggleArray = (arr: string[], value: string) =>
    arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]

  const sidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-raven-text uppercase tracking-wider">Filters</h3>
        <button
          onClick={() => {
            const reset: FilterState = { types: [], priceRange: [0, 200], scent: [] }
            setLocalFilters(reset)
            onChange(reset)
          }}
          className="text-xs text-raven-gold hover:text-raven-gold-light transition-colors"
        >
          Clear all
        </button>
      </div>

      <div>
        <h4 className="text-xs font-medium text-raven-text-muted uppercase tracking-wider mb-3">Type</h4>
        <div className="space-y-2">
          {types.map((type) => (
            <label key={type} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={localFilters.types.includes(type)}
                onChange={() =>
                  updateFilter('types', toggleArray(localFilters.types, type))
                }
                className="w-4 h-4 rounded border-raven-border bg-raven-card text-raven-gold focus:ring-raven-gold focus:ring-offset-0"
              />
              <span className="text-sm text-raven-text/80 group-hover:text-raven-text transition-colors">
                {type}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-xs font-medium text-raven-text-muted uppercase tracking-wider mb-3">Price Range</h4>
        <div className="space-y-3">
          <input
            type="range"
            min={0}
            max={200}
            step={10}
            value={localFilters.priceRange[1]}
            onChange={(e) =>
              updateFilter('priceRange', [localFilters.priceRange[0], Number(e.target.value)])
            }
            className="w-full accent-raven-gold"
          />
          <div className="flex justify-between text-xs text-raven-text-muted">
            <span>$0</span>
            <span>${localFilters.priceRange[1]}</span>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-xs font-medium text-raven-text-muted uppercase tracking-wider mb-3">Scent Note</h4>
        <div className="space-y-2">
          {scents.map((scent) => (
            <label key={scent} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={localFilters.scent.includes(scent)}
                onChange={() =>
                  updateFilter('scent', toggleArray(localFilters.scent, scent))
                }
                className="w-4 h-4 rounded border-raven-border bg-raven-card text-raven-gold focus:ring-raven-gold focus:ring-offset-0"
              />
              <span className="text-sm text-raven-text/80 group-hover:text-raven-text transition-colors">
                {scent}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <>
      <div className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-24 bg-raven-card rounded-lg border border-raven-border p-6">
          {sidebarContent}
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={onClose} />
          <div className="absolute left-0 top-0 bottom-0 w-80 bg-raven-dark border-r border-raven-border p-6 overflow-y-auto animate-fade-in-up">
            <div className="flex justify-end mb-4">
              <button onClick={onClose} className="text-raven-text-muted hover:text-raven-text p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  )
}
