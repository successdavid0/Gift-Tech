'use client'

import { useState } from 'react'
import { BarChart3, Package, ShoppingBag, Wrench, Users, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Revenue', value: '₦2,450,000', icon: TrendingUp, color: 'text-primary' },
    { label: 'Orders', value: '156', icon: ShoppingBag, color: 'text-blue-500' },
    { label: 'Products', value: '89', icon: Package, color: 'text-purple-500' },
    { label: 'Repairs', value: '23', icon: Wrench, color: 'text-orange-500' },
    { label: 'Customers', value: '342', icon: Users, color: 'text-pink-500' },
  ]

  return (
    <div className="pt-20 pb-16">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary">
            Admin Dashboard
          </h1>
          <Link href="/admin/products/new" className="btn-primary">
            Add Product
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="card">
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-secondary">{stat.value}</p>
              </div>
            )
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link href="/admin/orders" className="card hover:shadow-xl transition-all group">
            <ShoppingBag className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-heading font-semibold text-lg mb-2">Manage Orders</h3>
            <p className="text-gray-600 text-sm">View and process orders</p>
          </Link>

          <Link href="/admin/products" className="card hover:shadow-xl transition-all group">
            <Package className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-heading font-semibold text-lg mb-2">Manage Products</h3>
            <p className="text-gray-600 text-sm">Add, edit, or remove products</p>
          </Link>

          <Link href="/admin/repairs" className="card hover:shadow-xl transition-all group">
            <Wrench className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-heading font-semibold text-lg mb-2">Repair Tickets</h3>
            <p className="text-gray-600 text-sm">Manage repair requests</p>
          </Link>

          <Link href="/admin/reports" className="card hover:shadow-xl transition-all group">
            <BarChart3 className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-heading font-semibold text-lg mb-2">Reports</h3>
            <p className="text-gray-600 text-sm">View analytics and reports</p>
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 grid lg:grid-cols-2 gap-6">
          <div className="card">
            <h2 className="text-xl font-heading font-bold mb-4">Recent Orders</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-neutral-gray rounded-lg">
                <div>
                  <p className="font-semibold">ORD-001</p>
                  <p className="text-sm text-gray-600">John Doe</p>
                </div>
                <span className="badge-primary">Paid</span>
              </div>
              {/* More orders... */}
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-heading font-bold mb-4">Pending Repairs</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-neutral-gray rounded-lg">
                <div>
                  <p className="font-semibold">TKT-001</p>
                  <p className="text-sm text-gray-600">iPhone 15 Pro - Screen</p>
                </div>
                <span className="badge-danger">Pending</span>
              </div>
              {/* More repairs... */}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

