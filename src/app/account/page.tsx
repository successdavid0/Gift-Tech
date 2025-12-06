'use client'

import { useState } from 'react'
import { User, ShoppingBag, Wrench, Heart, Settings } from 'lucide-react'
import Link from 'next/link'

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'repairs', label: 'Repairs', icon: Wrench },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div className="pt-20 pb-16">
      <div className="container-custom">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-8">
          My Account
        </h1>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card p-0">
              <nav className="space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary-50 text-primary font-semibold'
                          : 'text-gray-700 hover:bg-neutral-gray'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{tab.label}</span>
                    </button>
                  )
                })}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === 'profile' && (
              <div className="card">
                <h2 className="text-2xl font-heading font-bold mb-6">Profile Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input type="text" className="input" defaultValue="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input type="email" className="input" defaultValue="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input type="tel" className="input" defaultValue="+234 800 000 0000" />
                  </div>
                  <button className="btn-primary">Save Changes</button>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="card">
                <h2 className="text-2xl font-heading font-bold mb-6">Order History</h2>
                <div className="text-center py-12 text-gray-500">
                  <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p>No orders yet</p>
                  <Link href="/products" className="btn-primary mt-4 inline-block">
                    Start Shopping
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'repairs' && (
              <div className="card">
                <h2 className="text-2xl font-heading font-bold mb-6">Repair Tickets</h2>
                <div className="text-center py-12 text-gray-500">
                  <Wrench className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p>No repair tickets yet</p>
                  <Link href="/services" className="btn-primary mt-4 inline-block">
                    Book a Repair
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="card">
                <h2 className="text-2xl font-heading font-bold mb-6">Wishlist</h2>
                <div className="text-center py-12 text-gray-500">
                  <Heart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p>Your wishlist is empty</p>
                  <Link href="/products" className="btn-primary mt-4 inline-block">
                    Browse Products
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="card">
                <h2 className="text-2xl font-heading font-bold mb-6">Account Settings</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-4">Change Password</h3>
                    <div className="space-y-4">
                      <input type="password" placeholder="Current password" className="input" />
                      <input type="password" placeholder="New password" className="input" />
                      <input type="password" placeholder="Confirm password" className="input" />
                      <button className="btn-primary">Update Password</button>
                    </div>
                  </div>
                  <div className="border-t border-neutral-border pt-6">
                    <h3 className="font-semibold mb-4">Notification Preferences</h3>
                    <div className="space-y-3">
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-3" defaultChecked />
                        <span>Email notifications</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-3" defaultChecked />
                        <span>SMS notifications</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-3" />
                        <span>WhatsApp notifications</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

