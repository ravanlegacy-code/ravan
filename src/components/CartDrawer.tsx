'use client'

import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react'
import Link from 'next/link'
import { useCart } from '@/hooks/use-cart'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, subtotal, itemCount } = useCart()

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
          <div className="absolute top-0 right-0 h-full w-full max-w-md bg-raven-card border-l border-raven-border shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-raven-border">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-raven-gold" />
                <span className="font-display text-lg font-semibold text-raven-text">
                  Cart ({itemCount})
                </span>
              </div>
              <button onClick={onClose} className="p-1 text-raven-text-muted hover:text-raven-text transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col h-[calc(100%-130px)] overflow-y-auto p-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-12 h-12 text-raven-text-muted/30 mb-4" />
                  <p className="text-raven-text-muted">Your cart is empty</p>
                  <Link href="/shop" onClick={onClose} className="mt-4 text-sm text-raven-gold hover:text-raven-gold-light transition-colors">
                    Browse Collection
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div key={`${item.productId}-${item.variantId}`} className="flex gap-3 p-3 rounded-lg bg-raven-black/50 border border-raven-border">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-raven-text truncate">{item.name}</p>
                      <p className="text-xs text-raven-text-muted">{item.size}</p>
                      <p className="text-sm font-semibold text-raven-gold mt-1">${item.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => item.quantity > 1 ? updateQuantity(item.productId, item.variantId, item.quantity - 1) : removeItem(item.productId, item.variantId)}
                          className="p-1 text-raven-text-muted hover:text-raven-text transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm text-raven-text w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                          className="p-1 text-raven-text-muted hover:text-raven-text transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId, item.variantId)}
                        className="p-1 text-red-400/60 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-raven-border bg-raven-card">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-raven-text-muted">Subtotal</span>
                  <span className="font-display text-lg font-semibold text-raven-text">${subtotal.toFixed(2)}</span>
                </div>
                <Link
                  href="/shop"
                  onClick={onClose}
                  className="block w-full text-center bg-raven-gold hover:bg-raven-gold-light text-raven-black font-semibold px-6 py-3 rounded-md text-sm transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
