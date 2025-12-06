'use client'

import { useState } from 'react'
import ProductCard from '@/components/product/ProductCard'
import ProductFilters from '@/components/product/ProductFilters'
import type { Product } from '@/types'

// Mock products - would come from API
const mockProducts: Product[] = [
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
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    slug: 'samsung-galaxy-s24-ultra',
    brand: 'Samsung',
    price: 750000,
    originalPrice: 850000,
    images: ['/images/galaxy-s24.jpg'],
    description: 'Premium Android flagship',
    specs: {},
    rating: 4.8,
    reviews: 96,
    stock: 8,
    category: 'phones',
    condition: 'new',
    warranty: 12,
    createdAt: new Date(),
  },
]

export default function ProductsPage() {
  const [showFilters, setShowFilters] = useState(false)
  const [products] = useState(mockProducts)

  return (
    <div className="pt-20 pb-16">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-2">
            All Products
          </h1>
          <p className="text-gray-600">
            Discover our complete collection of phones, accessories, and parts
          </p>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <ProductFilters />
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Mobile Filter Toggle */}
            <div className="lg:hidden mb-6">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn-outline w-full"
              >
                {showFilters ? 'Hide' : 'Show'} Filters
              </button>
            </div>

            {/* Mobile Filters */}
            {showFilters && (
              <div className="lg:hidden mb-6">
                <ProductFilters />
              </div>
            )}

            {/* Results Count */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-gray-600">
                Showing {products.length} products
              </p>
              <select className="input w-auto">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
              </select>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex justify-center gap-2">
              <button className="btn-ghost">Previous</button>
              <button className="btn-primary">1</button>
              <button className="btn-ghost">2</button>
              <button className="btn-ghost">3</button>
              <button className="btn-ghost">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

