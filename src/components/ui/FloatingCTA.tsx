'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Phone, X } from 'lucide-react'
import { CONTACT_INFO } from '@/lib/constants'

export default function FloatingCTA() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-16 right-0 bg-white rounded-2xl shadow-xl p-4 mb-4 w-64"
          >
            <h4 className="font-heading font-semibold text-lg mb-3">Need Help?</h4>
            <div className="space-y-2">
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                className="flex items-center space-x-3 p-3 bg-primary-50 rounded-xl hover:bg-primary-100 transition-colors"
              >
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="font-semibold text-secondary">WhatsApp</p>
                  <p className="text-sm text-gray-500">Chat with us</p>
                </div>
              </a>
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                className="flex items-center space-x-3 p-3 bg-primary-50 rounded-xl hover:bg-primary/20 transition-colors"
              >
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-secondary">Call Us</p>
                  <p className="text-sm text-gray-500">{CONTACT_INFO.phone}</p>
                </div>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-colors ${
          isOpen ? 'bg-secondary' : 'bg-primary hover:bg-primary-dark'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Contact options"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </motion.button>
    </div>
  )
}

