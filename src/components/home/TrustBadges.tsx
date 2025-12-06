'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Package, Users, Star, ThumbsUp } from 'lucide-react'

function AnimatedCounter({ end, suffix = '' }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    
    let startTime: number
    const duration = 2000
    
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(easeOut * end))
      if (progress < 1) requestAnimationFrame(animate)
    }
    
    requestAnimationFrame(animate)
  }, [isInView, end])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

const stats = [
  { icon: Package, value: 1500, suffix: '+', label: 'Phones Sold', color: 'text-primary' },
  { icon: Users, value: 800, suffix: '+', label: 'Happy Customers', color: 'text-blue-500' },
  { icon: Star, value: 4.9, suffix: '', label: 'Star Rating', color: 'text-amber-500' },
  { icon: ThumbsUp, value: 98, suffix: '%', label: 'Satisfaction', color: 'text-primary' },
]

export default function TrustBadges() {
  return (
    <section className="py-12 bg-white border-b border-neutral-border relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-50/50 via-transparent to-primary/10" />
      
      <div className="container-custom relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-neutral-gray rounded-2xl mb-4 group-hover:scale-110 transition-transform ${stat.color}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <div className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-1">
                  {typeof stat.value === 'number' && stat.value >= 100 ? (
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  ) : (
                    `${stat.value}${stat.suffix}`
                  )}
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

