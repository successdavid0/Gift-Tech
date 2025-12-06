import { NextResponse } from 'next/server'

// Mock product - replace with database query
const mockProduct = {
  id: '1',
  name: 'iPhone 15 Pro Max 256GB',
  slug: 'iphone-15-pro-max-256gb',
  brand: 'Apple',
  price: 850000,
  originalPrice: 950000,
  images: ['/images/iphone-15-pro.jpg'],
  description: 'Latest iPhone with A17 Pro chip',
  specs: {
    Display: '6.7-inch Super Retina XDR',
    Chip: 'A17 Pro',
    Storage: '256GB',
  },
  rating: 4.9,
  reviews: 128,
  stock: 5,
  category: 'phones',
  condition: 'new',
  warranty: 12,
}

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  // In production, fetch from database using params.slug
  if (params.slug === mockProduct.slug) {
    return NextResponse.json(mockProduct)
  }

  return NextResponse.json({ error: 'Product not found' }, { status: 404 })
}

