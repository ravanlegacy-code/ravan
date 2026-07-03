import Link from 'next/link'

const footerSections = [
  {
    title: 'Navigate',
    links: [
      { href: '/', label: 'Home' },
      { href: '/shop', label: 'Shop All' },
      { href: '/our-story', label: 'Our Story' },
      { href: '/shop?category=wellness', label: 'Wellness' },
    ],
  },
  {
    title: 'Customer Service',
    links: [
      { href: '#', label: 'Shipping & Returns' },
      { href: '#', label: 'FAQ' },
      { href: '#', label: 'Track Order' },
      { href: '#', label: 'Contact Us' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { href: '#', label: 'Instagram' },
      { href: '#', label: 'Facebook' },
      { href: '#', label: 'Pinterest' },
      { href: '#', label: 'Newsletter' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-raven-dark border-t border-raven-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="space-y-4">
            <span className="font-display text-2xl gold-gradient bg-clip-text text-transparent font-bold">
              RAVAN
            </span>
            <p className="text-sm text-raven-text-muted leading-relaxed">
              Curated with passion, delivered with legacy. Bringing the finest Ceylon teas, spices, and wellness oils from the heart of Sri Lanka to your doorstep.
            </p>
            <div className="flex gap-3 pt-2">
              {['Instagram', 'Facebook', 'Pinterest'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 border border-raven-border rounded-full flex items-center justify-center text-raven-text-muted hover:text-raven-gold hover:border-raven-gold transition-all duration-300 text-xs"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-raven-text uppercase tracking-wider mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-raven-text-muted hover:text-raven-gold transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-raven-border mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-raven-text-muted">
            &copy; {new Date().getFullYear()} RAVAN. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-raven-text-muted">
            <Link href="#" className="hover:text-raven-gold transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-raven-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
