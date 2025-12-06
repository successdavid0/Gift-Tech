'use client'

import { motion } from 'framer-motion'
import { Instagram } from 'lucide-react'
import { SOCIAL_LINKS } from '@/lib/constants'

export default function InstagramFeed() {
  // Placeholder for Instagram feed - would integrate with Instagram API
  const posts = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    image: `/images/instagram-${i + 1}.jpg`,
  }))

  return (
    <section className="section bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center space-x-2 mb-4">
            <Instagram className="w-8 h-8 text-pink-500" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary">
              Follow Us on Instagram
            </h2>
          </div>
          <p className="text-gray-600 text-lg">
            @giftphones_andgadgets
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {posts.map((post, index) => (
            <motion.a
              key={post.id}
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="relative aspect-square bg-neutral-gray rounded-xl overflow-hidden group cursor-pointer"
            >
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
                <Instagram className="w-12 h-12 text-gray-400" />
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

