'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Smartphone, Headphones, Package, Wrench, ArrowRight } from 'lucide-react'

const categories = [
  {
    name: 'Phones',
    description: 'Latest smartphones from top brands',
    icon: Smartphone,
    href: '/products?category=phones',
    color: 'from-blue-500 to-blue-600',
    count: '200+',
  },
  {
    name: 'Accessories',
    description: 'Cases, chargers, and more',
    icon: Headphones,
    href: '/products?category=accessories',
    color: 'from-blue-400 to-blue-500',
    count: '500+',
  },
  {
    name: 'Parts',
    description: 'Genuine replacement parts',
    icon: Package,
    href: '/products?category=parts',
    color: 'from-blue-600 to-blue-700',
    count: '1000+',
  },
  {
    name: 'Repairs',
    description: 'Expert repair services',
    icon: Wrench,
    href: '/services',
    color: 'from-blue-500 to-blue-600',
    count: '24/7',
  },
]

export default function CategoryShowcase() {
  return (
    <section className="section bg-neutral-bg">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-4">
            Shop by Category
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our wide range of products and services
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={category.href}
                  className="card group hover:scale-105 transition-transform block"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-heading font-semibold text-xl mb-2">{category.name}</h3>
                  <p className="text-gray-600 mb-3">{category.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{category.count} items</span>
                    <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

