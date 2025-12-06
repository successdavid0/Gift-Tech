'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Wrench, Smartphone, Battery, Camera, Shield, Clock } from 'lucide-react'

const services = [
  {
    icon: Smartphone,
    title: 'Screen Repair',
    description: 'Fast, professional screen replacement for all major brands',
    time: '30-60 mins',
  },
  {
    icon: Battery,
    title: 'Battery Replacement',
    description: 'Genuine battery replacement with warranty',
    time: '20-30 mins',
  },
  {
    icon: Camera,
    title: 'Camera Repair',
    description: 'Expert camera module replacement and calibration',
    time: '45-90 mins',
  },
  {
    icon: Wrench,
    title: 'General Repairs',
    description: 'Water damage, charging port, speaker, and more',
    time: 'Varies',
  },
]

export default function ServicesSection() {
  return (
    <section className="section bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-4">
            Professional Repair Services
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Expert technicians, genuine parts, fast turnaround
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card text-center hover:shadow-xl transition-all duration-300 group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 group-hover:bg-primary transition-colors">
                  <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                  <Clock className="w-4 h-4" />
                  <span>{service.time}</span>
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-8 md:p-12 text-white text-center">
          <Shield className="w-16 h-16 mx-auto mb-4 text-blue-300" />
          <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
            All Repairs Come with Warranty
          </h3>
          <p className="text-lg text-gray-200 mb-6 max-w-2xl mx-auto">
            We stand behind our work. All repairs include a comprehensive warranty for your peace of mind.
          </p>
          <Link href="/services" className="btn-primary inline-flex items-center">
            Book a Repair
          </Link>
        </div>
      </div>
    </section>
  )
}

