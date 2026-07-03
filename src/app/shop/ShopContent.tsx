'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { products } from '@/lib/products'
import ProductCard from '@/components/ProductCard'
import FilterSidebar from '@/components/FilterSidebar'
import { SlidersHorizontal } from 'lucide-react'

interface FilterState {
  types: string[]
  priceRange: [number, number]
  scent: string[]
}

const defaultFilters: FilterState = {
  types: [],
  priceRange: [0, 200],
  scent: [],
}

const categoryMap: Record<string, string> = {
  teas: 'Teas',
  oils: 'Oils',
  spices: 'Spices',
  wellness: 'Wellness',
}

export default function ShopContent() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get('category')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [filters, setFilters] = useState<FilterState>(() => ({
    ...defaultFilters,
    types: categoryParam && categoryMap[categoryParam] ? [categoryMap[categoryParam]] : [],
  }))
  const [sortBy, setSortBy] = useState('featured')

  const filteredProducts = useMemo(() => {
    let filtered = [...products]

    if (filters.types.length > 0) {
      filtered = filtered.filter((p) => {
        const cat = p.category.charAt(0).toUpperCase() + p.category.slice(1)
        return filters.types.includes(cat)
      })
    }

    if (filters.priceRange[1] < 200) {
      filtered = filtered.filter((p) =>
        p.variants.some((v) => v.price <= filters.priceRange[1])
      )
    }

    if (filters.scent.length > 0 && filtered.some((p) => p.scent)) {
      filtered = filtered.filter((p) => !p.scent || filters.scent.includes(p.scent))
    }

    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => Math.min(...a.variants.map((v) => v.price)) - Math.min(...b.variants.map((v) => v.price)))
        break
      case 'price-desc':
        filtered.sort((a, b) => Math.min(...b.variants.map((v) => v.price)) - Math.min(...a.variants.map((v) => v.price)))
        break
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
      default:
        filtered.sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1))
    }

    return filtered
  }, [filters, sortBy])

  return (
    <div className="pt-24 pb-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl lg:text-4xl font-bold text-raven-text">
              Shop All
            </h1>
            <p className="text-sm text-raven-text-muted mt-1">
              {filteredProducts.length} Products
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 text-sm text-raven-text/80 border border-raven-border rounded-md px-4 py-2 hover:border-raven-gold transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-raven-card border border-raven-border rounded-md px-4 py-2 text-sm text-raven-text focus:outline-none focus:border-raven-gold"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            mobileOpen={mobileFiltersOpen}
            onClose={() => setMobileFiltersOpen(false)}
          />

          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-raven-text-muted">No products match your filters.</p>
                <button
                  onClick={() => setFilters(defaultFilters)}
                  className="mt-4 text-sm text-raven-gold hover:text-raven-gold-light transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
