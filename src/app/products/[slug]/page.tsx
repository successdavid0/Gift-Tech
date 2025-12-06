'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ShoppingCart, Heart, Star, Shield, Truck, Check } from 'lucide-react'
import type { Product } from '@/types'

// Mock product - would come from API
const mockProduct: Product = {
  id: '1',
  name: 'iPhone 15 Pro Max 256GB',
  slug: 'iphone-15-pro-max-256gb',
  brand: 'Apple',
  price: 850000,
  originalPrice: 950000,
  images: ['/images/iphone-15-pro.jpg'],
  description: 'The iPhone 15 Pro Max features the powerful A17 Pro chip, a stunning titanium design, and an advanced camera system. Experience the future of smartphones.',
  specs: {
    'Display': '6.7-inch Super Retina XDR',
    'Chip': 'A17 Pro',
    'Storage': '256GB',
    'Camera': '48MP Main, 12MP Ultra Wide, 12MP Telephoto',
    'Battery': 'Up to 29 hours video playback',
    'Connectivity': '5G, Wi-Fi 6E, Bluetooth 5.3',
  },
  rating: 4.9,
  reviews: 128,
  stock: 5,
  category: 'phones',
  condition: 'new',
  warranty: 12,
  createdAt: new Date(),
}

export default function ProductDetailPage() {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const product = mockProduct
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  return (
    <div className="pt-20 pb-16">
      <div className="container-custom">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-600 mb-8">
          <a href="/" className="hover:text-primary">Home</a> /{' '}
          <a href="/products" className="hover:text-primary">Products</a> /{' '}
          <span className="text-secondary">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div>
            <div className="relative aspect-square bg-neutral-gray rounded-2xl overflow-hidden mb-4">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                <Image
                  src={product.images[0] || '/placeholder.jpg'}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {discount && (
                <span className="absolute top-4 left-4 bg-danger text-white font-bold px-3 py-1 rounded-lg">
                  -{discount}%
                </span>
              )}
            </div>
            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i - 1)}
                  className={`aspect-square bg-neutral-gray rounded-xl overflow-hidden border-2 ${
                    selectedImage === i - 1 ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:sticky lg:top-24 lg:h-fit">
            <div className="mb-4">
              <span className="badge-primary">{product.brand}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-gray-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-center gap-4 mb-2">
                <span className="text-4xl font-bold text-primary">
                  ₦{product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-2xl text-gray-400 line-through">
                    ₦{product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              {discount && (
                <p className="text-primary font-semibold">You save ₦{(product.originalPrice! - product.price).toLocaleString()}</p>
              )}
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              {product.stock > 0 ? (
                <p className="text-primary font-semibold flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  In Stock ({product.stock} available)
                </p>
              ) : (
                <p className="text-danger font-semibold">Out of Stock</p>
              )}
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mb-8 space-y-4">
              <div className="flex items-center gap-4">
                <label className="font-semibold">Quantity:</label>
                <div className="flex items-center border border-neutral-border rounded-xl">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-neutral-gray transition-colors"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-4 py-2 hover:bg-neutral-gray transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="btn-primary flex-1 py-4 text-lg">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </button>
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`btn-outline p-4 ${isWishlisted ? 'bg-danger border-danger text-white' : ''}`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-gray-700">{product.warranty} Month Warranty</span>
              </div>
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-primary" />
                <span className="text-gray-700">Free Delivery on orders over ₦100,000</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-gray-700">Authentic Product Guaranteed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Description & Specs */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="card mb-6">
              <h2 className="text-2xl font-heading font-bold mb-4">Description</h2>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            <div className="card">
              <h2 className="text-2xl font-heading font-bold mb-4">Specifications</h2>
              <table className="w-full">
                <tbody>
                  {Object.entries(product.specs).map(([key, value]) => (
                    <tr key={key} className="border-b border-neutral-border">
                      <td className="py-3 font-semibold text-secondary">{key}</td>
                      <td className="py-3 text-gray-600">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Related Products */}
          <div>
            <h2 className="text-xl font-heading font-bold mb-4">You May Also Like</h2>
            <div className="space-y-4">
              {/* Related products would go here */}
              <p className="text-gray-500">Related products coming soon...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

