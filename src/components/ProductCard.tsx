import Image from 'next/image'
import Link from 'next/link'
import { Star } from 'lucide-react'
import { Product } from '@/types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block bg-raven-card rounded-lg overflow-hidden border border-raven-border product-card-hover"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-raven-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-4">
        <p className="text-xs text-raven-gold uppercase tracking-wider font-medium mb-1">
          {product.category}
        </p>
        <h3 className="font-display text-base font-semibold text-raven-text group-hover:text-raven-gold transition-colors line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm text-raven-text-muted mt-1 line-clamp-2 leading-relaxed">
          {product.tagline}
        </p>

        <div className="flex items-center gap-1.5 mt-3">
          <Star className="w-3.5 h-3.5 fill-raven-gold text-raven-gold" />
          <span className="text-sm text-raven-text font-medium">{product.rating}</span>
          <span className="text-xs text-raven-text-muted">({product.reviewCount})</span>
        </div>

        <div className="mt-3">
          <span className="text-sm text-raven-text-muted line-through">
            {product.variants[0]?.originalPrice && `$${product.variants[0].originalPrice}`}
          </span>
          <span className="text-lg font-bold text-raven-text ml-2">
            ${product.variants[0]?.price}
          </span>
        </div>
      </div>
    </Link>
  )
}
