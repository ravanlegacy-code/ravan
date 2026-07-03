'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Shield, Lock } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/utils'

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCartStore()
  const [submitted, setSubmitted] = useState(false)
  const shipping = subtotal() >= 75 ? 0 : 12
  const total = subtotal() + shipping

  if (items.length === 0 && !submitted) {
    return (
      <div className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-3xl font-bold text-raven-text">Your Bag is Empty</h1>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 mt-6 bg-raven-gold hover:bg-raven-gold-light text-raven-black font-semibold px-8 py-3.5 rounded-md text-sm btn-transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="pt-32 pb-24">
        <div className="max-w-md mx-auto px-4 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
            <Shield className="w-10 h-10 text-green-400" />
          </div>
          <h1 className="font-display text-3xl font-bold text-raven-text">Order Confirmed</h1>
          <p className="text-sm text-raven-text-muted">
            Thank you for your order. You will receive a confirmation email shortly with your order details and tracking information.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-raven-gold hover:bg-raven-gold-light text-raven-black font-semibold px-8 py-3.5 rounded-md text-sm btn-transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <Link
            href="/cart"
            className="text-raven-text-muted hover:text-raven-text transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-display text-3xl font-bold text-raven-text">Checkout</h1>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-raven-card border border-raven-border rounded-lg p-6">
              <h2 className="text-sm font-semibold text-raven-text uppercase tracking-wider mb-4">
                Contact Information
              </h2>
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-raven-text-muted mb-1.5">First Name</label>
                    <input
                      type="text"
                      className="w-full bg-raven-charcoal border border-raven-border rounded-md px-3 py-2.5 text-sm text-raven-text placeholder-raven-text-muted/50 focus:outline-none focus:border-raven-gold"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-raven-text-muted mb-1.5">Last Name</label>
                    <input
                      type="text"
                      className="w-full bg-raven-charcoal border border-raven-border rounded-md px-3 py-2.5 text-sm text-raven-text placeholder-raven-text-muted/50 focus:outline-none focus:border-raven-gold"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-raven-text-muted mb-1.5">Email</label>
                  <input
                    type="email"
                    className="w-full bg-raven-charcoal border border-raven-border rounded-md px-3 py-2.5 text-sm text-raven-text placeholder-raven-text-muted/50 focus:outline-none focus:border-raven-gold"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
            </div>

            <div className="bg-raven-card border border-raven-border rounded-lg p-6">
              <h2 className="text-sm font-semibold text-raven-text uppercase tracking-wider mb-4">
                Shipping Address
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-raven-text-muted mb-1.5">Address</label>
                  <input
                    type="text"
                    className="w-full bg-raven-charcoal border border-raven-border rounded-md px-3 py-2.5 text-sm text-raven-text placeholder-raven-text-muted/50 focus:outline-none focus:border-raven-gold"
                    placeholder="123 Main St"
                  />
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-raven-text-muted mb-1.5">City</label>
                    <input
                      type="text"
                      className="w-full bg-raven-charcoal border border-raven-border rounded-md px-3 py-2.5 text-sm text-raven-text placeholder-raven-text-muted/50 focus:outline-none focus:border-raven-gold"
                      placeholder="New York"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-raven-text-muted mb-1.5">State</label>
                    <input
                      type="text"
                      className="w-full bg-raven-charcoal border border-raven-border rounded-md px-3 py-2.5 text-sm text-raven-text placeholder-raven-text-muted/50 focus:outline-none focus:border-raven-gold"
                      placeholder="NY"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-raven-text-muted mb-1.5">ZIP Code</label>
                    <input
                      type="text"
                      className="w-full bg-raven-charcoal border border-raven-border rounded-md px-3 py-2.5 text-sm text-raven-text placeholder-raven-text-muted/50 focus:outline-none focus:border-raven-gold"
                      placeholder="10001"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-raven-card border border-raven-border rounded-lg p-6">
              <h2 className="text-sm font-semibold text-raven-text uppercase tracking-wider mb-4">
                Payment
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-raven-text-muted mb-1.5">Card Number</label>
                  <input
                    type="text"
                    className="w-full bg-raven-charcoal border border-raven-border rounded-md px-3 py-2.5 text-sm text-raven-text placeholder-raven-text-muted/50 focus:outline-none focus:border-raven-gold"
                    placeholder="4242 4242 4242 4242"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-raven-text-muted mb-1.5">Expiry</label>
                    <input
                      type="text"
                      className="w-full bg-raven-charcoal border border-raven-border rounded-md px-3 py-2.5 text-sm text-raven-text placeholder-raven-text-muted/50 focus:outline-none focus:border-raven-gold"
                      placeholder="MM/YY"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-raven-text-muted mb-1.5">CVC</label>
                    <input
                      type="text"
                      className="w-full bg-raven-charcoal border border-raven-border rounded-md px-3 py-2.5 text-sm text-raven-text placeholder-raven-text-muted/50 focus:outline-none focus:border-raven-gold"
                      placeholder="123"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-24 bg-raven-card border border-raven-border rounded-lg p-6 space-y-4">
              <h2 className="text-sm font-semibold text-raven-text uppercase tracking-wider">
                Order Summary
              </h2>

              <div className="space-y-3">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.variantId}`} className="flex gap-3">
                    <div className="relative w-14 h-14 bg-raven-charcoal rounded-md overflow-hidden shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-raven-text truncate">{item.name}</p>
                      <p className="text-xs text-raven-text-muted">{item.size} &times; {item.quantity}</p>
                      <p className="text-xs font-medium text-raven-text mt-0.5">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-raven-border pt-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-raven-text-muted">Subtotal</span>
                  <span className="text-raven-text font-medium">{formatPrice(subtotal())}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-raven-text-muted">Shipping</span>
                  <span className="text-raven-text font-medium">
                    {shipping === 0 ? <span className="text-green-400">Free</span> : formatPrice(shipping)}
                  </span>
                </div>
                <div className="border-t border-raven-border pt-2 flex justify-between">
                  <span className="text-raven-text font-semibold">Total</span>
                  <span className="text-raven-text font-bold text-lg">{formatPrice(total)}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  clearCart()
                  setSubmitted(true)
                }}
                className="w-full flex items-center justify-center gap-2 bg-raven-gold hover:bg-raven-gold-light text-raven-black font-semibold py-3.5 rounded-md text-sm btn-transition"
              >
                <Lock className="w-4 h-4" />
                Place Order
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-raven-text-muted">
                <Shield className="w-3 h-3" />
                Secured with SSL encryption
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
