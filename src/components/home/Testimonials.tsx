'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Adebayo O.',
    location: 'Lagos',
    rating: 5,
    text: 'Fast delivery and authentic products. My iPhone 15 Pro arrived in perfect condition. Highly recommend!',
    image: '/images/testimonial-1.jpg',
  },
  {
    name: 'Chioma K.',
    location: 'Abuja',
    rating: 5,
    text: 'Best screen repair service I\'ve ever used. Fixed my Samsung in under an hour with warranty. Amazing!',
    image: '/images/testimonial-2.jpg',
  },
  {
    name: 'Emeka N.',
    location: 'Port Harcourt',
    rating: 5,
    text: 'Great customer service and competitive prices. Will definitely shop here again.',
    image: '/images/testimonial-3.jpg',
  },
]

export default function Testimonials() {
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
            What Our Customers Say
          </h2>
          <p className="text-gray-600 text-lg">
            Trusted by thousands of satisfied customers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card relative"
            >
              <Quote className="w-8 h-8 text-primary/20 absolute top-4 right-4" />
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
              <div>
                <p className="font-semibold text-secondary">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

