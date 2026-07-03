import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Star, MapPin } from 'lucide-react'
import { products } from '@/lib/products'
import AddToCartButton from './AddToCartButton'

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = products.find(p => p.slug === slug)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen pt-20 lg:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-raven-card border border-raven-border">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-xs text-raven-gold uppercase tracking-[0.2em] font-medium">
                {product.category}
              </p>
              <h1 className="font-display text-3xl lg:text-4xl font-bold text-raven-text mt-2">
                {product.name}
              </h1>
              <p className="text-lg text-raven-text-muted mt-2">{product.tagline}</p>
            </div>

            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-raven-gold text-raven-gold" />
              <span className="text-sm text-raven-text font-medium">{product.rating}</span>
              <span className="text-sm text-raven-text-muted">({product.reviewCount} reviews)</span>
            </div>

            <p className="text-raven-text-muted leading-relaxed">{product.description}</p>

            <div className="flex items-center gap-2 text-sm text-raven-text-muted">
              <MapPin className="w-4 h-4 text-raven-gold" />
              <span>{product.origin}</span>
            </div>

            <div className="space-y-3 pt-4 border-t border-raven-border">
              <h3 className="font-display text-lg font-semibold text-raven-text">Select Size</h3>
              <div className="grid gap-3">
                {product.variants.map((variant) => (
                  <div
                    key={variant.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-raven-card border border-raven-border"
                  >
                    <div>
                      <p className="text-sm font-medium text-raven-text">{variant.size}</p>
                      <p className="text-xs text-raven-text-muted">
                        {variant.inStock ? 'In Stock' : 'Out of Stock'}
                      </p>
                    </div>
                    <div className="text-right">
                      {variant.originalPrice && (
                        <p className="text-xs text-raven-text-muted line-through">
                          ${variant.originalPrice}
                        </p>
                      )}
                      <p className="text-lg font-bold text-raven-text">${variant.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <AddToCartButton product={product} />

            {product.brewingGuide && (
              <div className="p-4 rounded-lg bg-raven-card border border-raven-border">
                <h3 className="font-display text-sm font-semibold text-raven-text mb-2">
                  {product.category === 'oils' ? 'How to Use' : 'Brewing Guide'}
                </h3>
                <p className="text-sm text-raven-text-muted leading-relaxed">
                  {product.brewingGuide}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
