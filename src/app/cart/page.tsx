'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Trash2, ShoppingBag, ArrowLeft, Shield } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/utils'
import QuantityAdjuster from '@/components/QuantityAdjuster'

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCartStore()
  const shipping = subtotal() >= 75 ? 0 : 12
  const total = subtotal() + shipping

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-md mx-auto space-y-6">
            <ShoppingBag className="w-16 h-16 mx-auto text-raven-text-muted/50" />
            <h1 className="font-display text-3xl font-bold text-raven-text">Your Bag is Empty</h1>
            <p className="text-sm text-raven-text-muted">
              Discover our curated collection of Ceylon teas, spices, and wellness oils.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-raven-gold hover:bg-raven-gold-light text-raven-black font-semibold px-8 py-3.5 rounded-md text-sm btn-transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-3xl font-bold text-raven-text">Shopping Bag</h1>
          <span className="text-sm text-raven-text-muted">{items.length} Items</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.variantId}`}
                className="flex gap-4 bg-raven-card border border-raven-border rounded-lg p-4"
              >
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 bg-raven-charcoal rounded-md overflow-hidden shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${item.productId}`}
                    className="text-sm font-semibold text-raven-text hover:text-raven-gold transition-colors line-clamp-2"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-raven-text-muted mt-1">{item.size}</p>
                  <p className="text-sm font-medium text-raven-text mt-1">
                    {formatPrice(item.price)}
                  </p>

                  <div className="flex items-center justify-between mt-3">
                    <QuantityAdjuster
                      quantity={item.quantity}
                      onDecrease={() =>
                        updateQuantity(item.productId, item.variantId, item.quantity - 1)
                      }
                      onIncrease={() =>
                        updateQuantity(item.productId, item.variantId, item.quantity + 1)
                      }
                    />
                    <button
                      onClick={() => removeItem(item.productId, item.variantId)}
                      className="text-raven-text-muted hover:text-red-400 transition-colors p-1"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-raven-card border border-raven-border rounded-lg p-6 space-y-4">
              <h2 className="text-sm font-semibold text-raven-text uppercase tracking-wider">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-raven-text-muted">Subtotal</span>
                  <span className="text-raven-text font-medium">{formatPrice(subtotal())}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-raven-text-muted">Shipping</span>
                  <span className="text-raven-text font-medium">
                    {shipping === 0 ? (
                      <span className="text-green-400">Free</span>
                    ) : (
                      formatPrice(shipping)
                    )}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-raven-text-muted">
                    Free shipping on orders over {formatPrice(75)}
                  </p>
                )}
                <div className="border-t border-raven-border pt-3 flex justify-between">
                  <span className="text-raven-text font-semibold">Total</span>
                  <span className="text-raven-text font-bold text-lg">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full flex items-center justify-center gap-2 bg-raven-gold hover:bg-raven-gold-light text-raven-black font-semibold py-3.5 rounded-md text-sm btn-transition"
              >
                <Shield className="w-4 h-4" />
                Secure Checkout
              </Link>

              <div className="flex items-center justify-center gap-2 text-xs text-raven-text-muted">
                <Shield className="w-3 h-3" />
                Secure SSL encryption
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
