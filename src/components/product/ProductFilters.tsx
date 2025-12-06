'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { BRANDS, CATEGORIES } from '@/lib/constants'

export default function ProductFilters() {
  const [openSections, setOpenSections] = useState<string[]>(['category', 'brand'])

  const toggleSection = (section: string) => {
    setOpenSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    )
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-card space-y-6">
      <h2 className="font-heading font-semibold text-xl mb-4">Filters</h2>

      {/* Category */}
      <div>
        <button
          onClick={() => toggleSection('category')}
          className="flex items-center justify-between w-full mb-3 font-semibold"
        >
          Category
          <ChevronDown
            className={`w-5 h-5 transition-transform ${
              openSections.includes('category') ? 'rotate-180' : ''
            }`}
          />
        </button>
        {openSections.includes('category') && (
          <div className="space-y-2">
            {CATEGORIES.map((cat) => (
              <label key={cat.id} className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span className="text-gray-700">{cat.name}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Brand */}
      <div>
        <button
          onClick={() => toggleSection('brand')}
          className="flex items-center justify-between w-full mb-3 font-semibold"
        >
          Brand
          <ChevronDown
            className={`w-5 h-5 transition-transform ${
              openSections.includes('brand') ? 'rotate-180' : ''
            }`}
          />
        </button>
        {openSections.includes('brand') && (
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {BRANDS.map((brand) => (
              <label key={brand} className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span className="text-gray-700">{brand}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div>
        <button
          onClick={() => toggleSection('price')}
          className="flex items-center justify-between w-full mb-3 font-semibold"
        >
          Price Range
          <ChevronDown
            className={`w-5 h-5 transition-transform ${
              openSections.includes('price') ? 'rotate-180' : ''
            }`}
          />
        </button>
        {openSections.includes('price') && (
          <div className="space-y-4">
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Min"
                className="input flex-1"
              />
              <input
                type="number"
                placeholder="Max"
                className="input flex-1"
              />
            </div>
          </div>
        )}
      </div>

      {/* Condition */}
      <div>
        <button
          onClick={() => toggleSection('condition')}
          className="flex items-center justify-between w-full mb-3 font-semibold"
        >
          Condition
          <ChevronDown
            className={`w-5 h-5 transition-transform ${
              openSections.includes('condition') ? 'rotate-180' : ''
            }`}
          />
        </button>
        {openSections.includes('condition') && (
          <div className="space-y-2">
            {['New', 'Refurbished', 'Used'].map((condition) => (
              <label key={condition} className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span className="text-gray-700">{condition}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <button className="btn-primary w-full">Apply Filters</button>
      <button className="btn-ghost w-full">Reset</button>
    </div>
  )
}

