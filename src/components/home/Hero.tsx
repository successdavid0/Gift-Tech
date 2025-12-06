'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Smartphone, Wrench, Shield, Truck } from 'lucide-react'

const features = [
  { icon: Smartphone, text: 'Authentic Brands' },
  { icon: Shield, text: '12 Month Warranty' },
  { icon: Truck, text: 'Fast Delivery' },
  { icon: Wrench, text: 'Expert Repairs' },
]

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary to-primary-dark">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20"
            >
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-sm font-medium">New arrivals available</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
              Premium Phones &{' '}
              <span className="text-blue-300">Expert Repairs</span>{' '}
              You Can Trust
            </h1>

            <p className="text-xl text-gray-300 mb-8 max-w-lg">
              Your one-stop destination for authentic smartphones, quality accessories, 
              and professional repair services with warranty.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/products" className="btn-primary btn-lg group">
                Shop Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="btn btn-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20"
              >
                Book Repair
                <Wrench className="ml-2 w-5 h-5" />
              </Link>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={feature.text}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/10"
                  >
                    <Icon className="w-4 h-4 text-blue-300" />
                    <span className="text-sm font-medium">{feature.text}</span>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Hero Image / Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden lg:grid grid-cols-2 gap-4"
          >
            {[
              { title: 'iPhone 15 Pro', price: '₦850,000', discount: '-10%', img: '/images/iphone.jpg' },
              { title: 'Samsung S24', price: '₦750,000', discount: '-15%', img: '/images/samsung.jpg' },
              { title: 'Screen Repair', price: 'From ₦15,000', tag: 'Popular', img: '/images/repair.jpg' },
              { title: 'Accessories', price: 'From ₦2,000', tag: 'New', img: '/images/accessories.jpg' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className={`bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all group cursor-pointer ${
                  index % 2 === 1 ? 'mt-8' : ''
                }`}
              >
                <div className="relative aspect-square mb-3 bg-white/10 rounded-xl overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Smartphone className="w-16 h-16 text-white/50" />
                  </div>
                  {item.discount && (
                    <span className="absolute top-2 left-2 bg-danger text-white text-xs font-bold px-2 py-1 rounded-lg">
                      {item.discount}
                    </span>
                  )}
                  {item.tag && (
                    <span className="absolute top-2 left-2 bg-blue-300 text-secondary text-xs font-bold px-2 py-1 rounded-lg">
                      {item.tag}
                    </span>
                  )}
                </div>
                <h3 className="font-semibold text-white mb-1 group-hover:text-blue-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-blue-300 font-bold">{item.price}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-3 bg-white/50 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  )
}

