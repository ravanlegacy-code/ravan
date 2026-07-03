import Image from 'next/image'

const PI = '/images/ingredients/placeholder.svg'

export default function OurStoryPage() {
  return (
    <div className="min-h-screen pt-20 lg:pt-24">
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(201,168,76,0.06)_0%,_transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-xs text-raven-gold uppercase tracking-[0.2em] font-medium">
              Our Heritage
            </span>
            <h1 className="font-display text-4xl lg:text-6xl font-bold text-raven-text mt-4 leading-tight">
              A Legacy Rooted in{' '}
              <span className="gold-gradient bg-clip-text text-transparent">
                Ceylon&apos;s Soil
              </span>
            </h1>
            <p className="text-lg text-raven-text-muted mt-6 leading-relaxed">
              For over four decades, we&apos;ve cultivated relationships with
              family-owned farms across Sri Lanka, bringing the island&apos;s
              finest harvests to the world.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-raven-card border border-raven-border">
              <Image
                src={PI}
                alt="Our founder amidst the tea gardens"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="space-y-6">
              <span className="text-xs text-raven-gold uppercase tracking-[0.2em] font-medium">
                The Beginning
              </span>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-raven-text">
                From a Single Farm to a Global Legacy
              </h2>
              <div className="space-y-4 text-raven-text-muted leading-relaxed">
                <p>
                  Ravan was born from a simple belief: that the finest products
                  come not from factories, but from the land itself. Our founder
                  first visited Sri Lanka in 1982 and was captivated by the
                  island&apos;s ancient traditions of tea cultivation and spice
                  harvesting.
                </p>
                <p>
                  What began as a partnership with a single family-owned tea
                  estate in the misty highlands of Nuwara Eliya has grown into a
                  network of over 200 partner farms across every province of the
                  island. Each farm shares our commitment to traditional methods,
                  sustainable practices, and uncompromising quality.
                </p>
                <p>
                  Today, we continue to honor those roots. Every product in our
                  collection is traceable back to the very farm and the very
                  hands that cultivated it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-raven-dark/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs text-raven-gold uppercase tracking-[0.2em] font-medium">
              Our Values
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-raven-text mt-3">
              What Sets Us Apart
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                title: 'Direct Trade',
                desc: 'We work directly with growers, ensuring fair compensation and long-term partnerships that strengthen communities.',
              },
              {
                title: 'Traditional Methods',
                desc: 'Our products are crafted using techniques passed down through generations, preserving authentic flavors and benefits.',
              },
              {
                title: 'Sustainability',
                desc: 'From organic farming practices to plastic-free packaging, we minimize our footprint at every step.',
              },
            ].map((value) => (
              <div
                key={value.title}
                className="p-6 rounded-lg bg-raven-card border border-raven-border"
              >
                <h3 className="font-display text-lg font-semibold text-raven-text">
                  {value.title}
                </h3>
                <p className="text-sm text-raven-text-muted mt-2 leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24" id="sourcing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6 lg:order-2">
              <span className="text-xs text-raven-gold uppercase tracking-[0.2em] font-medium">
                Direct Sourcing
              </span>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-raven-text">
                From Plant to Package
              </h2>
              <div className="space-y-4 text-raven-text-muted leading-relaxed">
                <p>
                  Our sourcing team travels across Sri Lanka throughout the year,
                  visiting partner farms during each harvest season. We taste,
                  evaluate, and select only the finest lots — whether it&apos;s
                  the first flush of Ceylon black tea or the annual cinnamon
                  harvest.
                </p>
                <p>
                  This hands-on approach means we can guarantee the quality and
                  authenticity of every product we offer. When you choose Ravan,
                  you&apos;re receiving the same selection we would serve our own
                  families.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-raven-card border border-raven-border lg:order-1">
              <Image
                src={PI}
                alt="Sourcing journey across Sri Lanka"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 border-t border-raven-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Amara Wickramasinghe', role: 'Founder & Master Curator', initial: 'A' },
              { name: 'Dinesh Perera', role: 'Head of Sourcing', initial: 'D' },
              { name: 'Nayana Silva', role: 'Master Blender', initial: 'N' },
              { name: 'Chandrika Fernando', role: 'Quality Director', initial: 'C' },
            ].map((person) => (
              <div key={person.name} className="text-center group">
                <div className="w-24 h-24 mx-auto rounded-full bg-raven-card border border-raven-border flex items-center justify-center mb-4 group-hover:border-raven-gold/50 transition-colors">
                  <span className="font-display text-2xl text-raven-gold">{person.initial}</span>
                </div>
                <h3 className="font-display text-base font-semibold text-raven-text">
                  {person.name}
                </h3>
                <p className="text-sm text-raven-text-muted mt-1">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
