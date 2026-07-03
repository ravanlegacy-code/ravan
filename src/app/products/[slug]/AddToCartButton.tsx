'use client'

import { useCart } from '@/hooks/use-cart'
import { Product } from '@/types'

interface AddToCartButtonProps {
  product: Product
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCart()

  const handleAdd = () => {
    const defaultVariant = product.variants[0]
    addItem({
      productId: product.id,
      variantId: defaultVariant.id,
      name: product.name,
      image: product.image,
      size: defaultVariant.size,
      price: defaultVariant.price,
    })
  }

  return (
    <button
      onClick={handleAdd}
      className="w-full bg-raven-gold hover:bg-raven-gold-light text-raven-black font-semibold px-6 py-3.5 rounded-md text-sm transition-all active:scale-[0.98]"
    >
      Add to Cart — ${product.variants[0].price}
    </button>
  )
}
