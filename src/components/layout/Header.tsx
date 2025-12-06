'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  ShoppingCart,
  Menu,
  X,
  Phone,
  MessageCircle,
  User,
  ChevronDown,
  Smartphone,
  Headphones,
  Wrench,
  Package,
} from 'lucide-react'
import { CONTACT_INFO } from '@/lib/constants'
import { useCartStore } from '@/store/cartStore'

const categories = [
  { name: 'Phones', href: '/products?category=phones', icon: Smartphone },
  { name: 'Accessories', href: '/products?category=accessories', icon: Headphones },
  { name: 'Parts', href: '/products?category=parts', icon: Package },
  { name: 'Repairs', href: '/services', icon: Wrench },
]

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products', hasDropdown: true },
  { href: '/services', label: 'Repair Services' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const cartItemCount = useCartStore((state) => state.getItemCount())

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  return (
    <>
      {/* Top Bar */}
      <div className="bg-secondary text-white text-sm py-2 hidden md:block">
        <div className="container-custom flex justify-between items-center">
          <p>Free delivery on orders over ₦100,000</p>
          <div className="flex items-center space-x-6">
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
              className="flex items-center space-x-2 hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{CONTACT_INFO.phone}</span>
            </a>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
              className="flex items-center space-x-2 hover:text-primary transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg py-2' : 'bg-white py-4'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 flex-shrink-0">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xl">GT</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-heading font-bold text-xl text-secondary block leading-tight">
                  Gift Tech
                </span>
                <span className="text-xs text-gray-500">Phones & Gadgets</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className="flex items-center space-x-1 px-4 py-2 text-secondary hover:text-primary font-medium transition-colors rounded-lg hover:bg-primary-50"
                  >
                    <span>{link.label}</span>
                    {link.hasDropdown && <ChevronDown className="w-4 h-4" />}
                  </Link>

                  {/* Dropdown Menu */}
                  {link.hasDropdown && activeDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-neutral-border p-4 mt-2"
                    >
                      {categories.map((cat) => {
                        const Icon = cat.icon
                        return (
                          <Link
                            key={cat.name}
                            href={cat.href}
                            className="flex items-center space-x-3 p-3 rounded-xl hover:bg-primary-50 transition-colors group"
                          >
                            <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                              <Icon className="w-5 h-5 text-primary group-hover:text-white" />
                            </div>
                            <span className="font-medium text-secondary">{cat.name}</span>
                          </Link>
                        )
                      })}
                    </motion.div>
                  )}
                </div>
              ))}
            </nav>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-4">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search phones, accessories..."
                  className="input pl-12 pr-4 py-3 bg-neutral-gray border-0 focus:bg-white"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2">
              {/* Mobile Search */}
              <button
                className="md:hidden btn-ghost p-2"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search"
              >
                <Search className="w-6 h-6" />
              </button>

              {/* WhatsApp - Mobile */}
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                className="lg:hidden p-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5 text-green-500" />
              </a>

              {/* Account */}
              <Link
                href="/account"
                className="hidden sm:flex btn-ghost p-2"
                aria-label="Account"
              >
                <User className="w-6 h-6" />
              </Link>

              {/* Cart */}
              <Link href="/cart" className="relative btn-ghost p-2">
                <ShoppingCart className="w-6 h-6" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                className="lg:hidden btn-ghost p-2"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-full bg-white z-50 lg:hidden shadow-2xl"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-neutral-border">
                  <span className="font-heading font-bold text-xl">Menu</span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 hover:bg-neutral-gray rounded-lg"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <nav className="flex-1 overflow-y-auto p-4 space-y-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-3 text-lg font-medium text-secondary hover:bg-primary-50 hover:text-primary rounded-xl transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}

                  <div className="pt-4 border-t border-neutral-border mt-4">
                    <p className="text-sm text-gray-500 px-4 mb-2">Categories</p>
                    {categories.map((cat) => {
                      const Icon = cat.icon
                      return (
                        <Link
                          key={cat.name}
                          href={cat.href}
                          className="flex items-center space-x-3 px-4 py-3 hover:bg-primary-50 rounded-xl transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <Icon className="w-5 h-5 text-primary" />
                          <span className="font-medium">{cat.name}</span>
                        </Link>
                      )
                    })}
                  </div>
                </nav>

                <div className="p-4 border-t border-neutral-border space-y-3">
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                    className="flex items-center justify-center space-x-2 btn-primary w-full"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call Us</span>
                  </a>
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                    className="flex items-center justify-center space-x-2 w-full py-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors font-semibold"
                  >
                    <MessageCircle className="w-5 h-5 text-green-500" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-50 md:hidden"
          >
            <div className="p-4">
              <div className="flex items-center space-x-3 mb-4">
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 hover:bg-neutral-gray rounded-lg"
                >
                  <X className="w-6 h-6" />
                </button>
                <span className="font-heading font-bold text-lg">Search</span>
              </div>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search phones, accessories..."
                  className="input-lg pl-12 w-full"
                  autoFocus
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
