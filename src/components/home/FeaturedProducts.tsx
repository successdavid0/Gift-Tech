'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import ProductCard from '@/components/product/ProductCard'
import type { Product } from '@/types'

const products: Product[] = [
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
  {
    id: '3',
    name: 'Google Pixel 8 Pro',
    slug: 'google-pixel-8-pro',
    brand: 'Google',
    price: 650000,
    images: ['/images/pixel-8.jpg'],
    description: 'Pure Android experience',
    specs: {},
    rating: 4.7,
    reviews: 64,
    stock: 12,
    category: 'phones',
    condition: 'new',
    warranty: 12,
    createdAt: new Date(),
  },
  {
    id: '4',
    name: 'OnePlus 12 256GB',
    slug: 'oneplus-12-256gb',
    brand: 'OnePlus',
    price: 550000,
    originalPrice: 600000,
    images: ['/images/oneplus-12.jpg'],
    description: 'Fast charging, smooth performance',
    specs: {},
    rating: 4.6,
    reviews: 48,
    stock: 15,
    category: 'phones',
    condition: 'new',
    warranty: 12,
    createdAt: new Date(),
  },
]

export default function FeaturedProducts() {
  return (
    <section className="section bg-neutral-bg">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-2">
              Featured Products
            </h2>
            <p className="text-gray-600 text-lg">
              Handpicked selection of our best-selling phones
            </p>
          </div>
          <Link
            href="/products"
            className="text-primary font-semibold hover:text-primary-dark transition-colors link-hover"
          >
            View All Products →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

