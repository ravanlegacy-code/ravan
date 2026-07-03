'use client'

import { Minus, Plus } from 'lucide-react'

export default function QuantityAdjuster({
  quantity,
  onDecrease,
  onIncrease,
}: {
  quantity: number
  onDecrease: () => void
  onIncrease: () => void
}) {
  return (
    <div className="flex items-center border border-raven-border rounded-md">
      <button
        onClick={onDecrease}
        className="p-2 text-raven-text-muted hover:text-raven-gold transition-colors"
        aria-label="Decrease quantity"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span className="w-10 text-center text-sm font-medium text-raven-text">{quantity}</span>
      <button
        onClick={onIncrease}
        className="p-2 text-raven-text-muted hover:text-raven-gold transition-colors"
        aria-label="Increase quantity"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}
