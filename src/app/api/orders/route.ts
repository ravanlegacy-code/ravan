import { NextResponse } from 'next/server'

interface Order {
  id: string
  items: { productId: string; variantId: string; quantity: number; price: number }[]
  total: number
  status: 'confirmed' | 'processing' | 'shipped' | 'delivered'
  createdAt: string
  customerEmail: string
}

const orders: Order[] = []

export async function GET() {
  return NextResponse.json({ orders })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { items, total, customerEmail } = body

    if (!items || !total || !customerEmail) {
      return NextResponse.json(
        { error: 'Missing required fields: items, total, customerEmail' },
        { status: 400 }
      )
    }

    const order: Order = {
      id: `ORD-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      items,
      total,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      customerEmail,
    }

    orders.unshift(order)

    return NextResponse.json({ order }, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}
