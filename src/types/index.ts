export interface ProductVariant {
  id: string
  size: string
  price: number
  originalPrice?: number
  inStock: boolean
}

export interface Product {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  category: 'teas' | 'oils' | 'spices' | 'wellness'
  scent?: string
  rating: number
  reviewCount: number
  image: string
  images: string[]
  variants: ProductVariant[]
  brewingGuide?: string
  cultivationNotes?: string
  origin: string
  originCoordinates: [number, number]
  featured: boolean
}

export interface CartItem {
  productId: string
  variantId: string
  name: string
  image: string
  size: string
  price: number
  quantity: number
}

export interface CartState {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (productId: string, variantId: string) => void
  updateQuantity: (productId: string, variantId: string, quantity: number) => void
  clearCart: () => void
  subtotal: () => number
  itemCount: () => number
}
