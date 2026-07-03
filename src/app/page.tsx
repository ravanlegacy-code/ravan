import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import { products, categories } from '@/lib/products'

export default function HomePage() {
  const featuredProducts = products.filter((p) => p.featured)

  return (
    <div>
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,168,76,0.08)_0%,_transparent_60%)]" />
        <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] rounded-full bg-raven-neon-blue-dim blur-3xl animate-glow-pulse" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8 pt-12 lg:pt-0">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-raven-text leading-tight text-balance animate-fade-in-up">
                Curated with Passion,{' '}
                <span className="gold-gradient bg-clip-text text-transparent">
                  Delivered with Legacy
                </span>
              </h1>
              <p className="text-lg text-raven-text-muted leading-relaxed max-w-lg animate-fade-in-up-delay-1">
                From the misty highlands of Sri Lanka to your table — discover
                the finest Ceylon teas, rare spices, and ancient wellness oils,
                each with a story worth savoring.
              </p>
              <div className="flex flex-wrap gap-4 animate-fade-in-up-delay-2">
                <Link
                  href="/shop"
                  className="btn-transition bg-raven-gold hover:bg-raven-gold-light text-raven-black font-semibold px-8 py-3.5 rounded-md text-sm"
                >
                  Explore Collection
                </Link>
                <Link
                  href="/our-story"
                  className="btn-transition border border-raven-gold/40 hover:border-raven-gold text-raven-gold font-semibold px-8 py-3.5 rounded-md text-sm"
                >
                  Our Story
                </Link>
              </div>
            </div>

            <div className="relative flex items-center justify-center py-8 lg:py-16">
              <div className="relative w-full max-w-md aspect-square">
                <div className="absolute inset-0 bg-raven-gold/10 rounded-full blur-3xl animate-glow-pulse" />
                <div className="absolute inset-[10%] border border-raven-gold/20 rounded-full animate-float" />
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="w-[80%] aspect-square bg-gradient-to-br from-raven-charcoal to-raven-black rounded-2xl border border-raven-border shadow-2xl glow-gold flex items-center justify-center transform perspective-[1000px] rotate-y-[-5deg]">
                    <span className="font-display text-6xl text-raven-gold/30">✦</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <span className="text-xs text-raven-gold uppercase tracking-[0.2em] font-medium">
              Curated Collections
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold mt-3 text-raven-text">
              Featured Categories
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {categories.map((cat, i) => (
              <Link
                key={cat.id}
                href={`/shop?category=${cat.id}`}
                className="group relative aspect-[4/5] bg-raven-card rounded-lg overflow-hidden border border-raven-border product-card-hover"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-raven-black via-raven-black/20 to-transparent z-10" />
                <div className="absolute inset-0 bg-raven-gold/0 group-hover:bg-raven-gold/5 transition-all duration-500 z-10" />
                <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6 z-20">
                  <h3 className="font-display text-lg lg:text-xl font-semibold text-raven-text group-hover:text-raven-gold transition-colors duration-300">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-raven-text-muted mt-1">
                    {cat.count} Products
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-raven-dark/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div className="animate-fade-in-up">
              <span className="text-xs text-raven-gold uppercase tracking-[0.2em] font-medium">
                Bestsellers
              </span>
              <h2 className="font-display text-3xl lg:text-4xl font-bold mt-3 text-raven-text">
                Signature Products
              </h2>
            </div>
            <Link
              href="/shop"
              className="hidden sm:block text-sm text-raven-gold hover:text-raven-gold-light transition-colors font-medium"
            >
              View All &rarr;
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link
              href="/shop"
              className="text-sm text-raven-gold hover:text-raven-gold-light transition-colors font-medium"
            >
              View All &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 border-t border-raven-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6 animate-fade-in-up">
            <span className="text-xs text-raven-gold uppercase tracking-[0.2em] font-medium">
              Our Promise
            </span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-raven-text text-balance leading-tight">
              From Our Soil to Your Soul
            </h2>
            <p className="text-raven-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
              Every product in our collection is directly sourced from family-owned farms and
              cooperatives across Sri Lanka. We honor the land, the growers, and the ancient
              traditions that make each harvest extraordinary.
            </p>
            <div className="grid grid-cols-3 gap-8 pt-8 max-w-lg mx-auto">
              {[
                { number: '200+', label: 'Partner Farms' },
                { number: '100%', label: 'Direct Trade' },
                { number: '40+', label: 'Years Heritage' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl lg:text-4xl font-bold gold-gradient bg-clip-text text-transparent">
                    {stat.number}
                  </p>
                  <p className="text-xs text-raven-text-muted mt-1 uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
