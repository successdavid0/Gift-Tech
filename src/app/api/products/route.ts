import { NextResponse } from 'next/server'

// Mock products - replace with database query
const mockProducts = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max 256GB',
    slug: 'iphone-15-pro-max-256gb',
    brand: 'Apple',
    price: 850000,
    originalPrice: 950000,
    images: ['/images/iphone-15-pro.jpg'],
    description: 'Latest iPhone with A17 Pro chip',
    specs: {},
    rating: 4.9,
    reviews: 128,
    stock: 5,
    category: 'phones',
    condition: 'new',
    warranty: 12,
  },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const brand = searchParams.get('brand')
  const minPrice = searchParams.get('min_price')
  const maxPrice = searchParams.get('max_price')
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '20')

  // Filter products (mock implementation)
  let filtered = [...mockProducts]

  if (category) {
    filtered = filtered.filter((p) => p.category === category)
  }

  if (brand) {
    filtered = filtered.filter((p) => p.brand === brand)
  }

  if (minPrice) {
    filtered = filtered.filter((p) => p.price >= parseInt(minPrice))
  }

  if (maxPrice) {
    filtered = filtered.filter((p) => p.price <= parseInt(maxPrice))
  }

  // Pagination
  const start = (page - 1) * limit
  const end = start + limit
  const paginated = filtered.slice(start, end)

  return NextResponse.json({
    products: paginated,
    pagination: {
      page,
      limit,
      total: filtered.length,
      pages: Math.ceil(filtered.length / limit),
    },
  })
}

