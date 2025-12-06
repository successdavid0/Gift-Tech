'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function PromoBanner() {
  return (
    <section className="py-16 bg-gradient-to-br from-primary/20 via-primary/10 to-primary/20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center space-x-2 bg-primary/20 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-primary font-semibold">Limited Time Offer</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-secondary mb-6">
            Get 10% Off Your First Purchase
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            New customers get an exclusive discount. Use code <span className="font-bold text-primary">WELCOME10</span> at checkout.
          </p>
          <Link href="/products" className="btn-primary btn-lg inline-flex items-center group">
            Shop Now
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

