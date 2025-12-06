export interface Product {
  id: string
  name: string
  slug: string
  brand: string
  price: number
  originalPrice?: number
  images: string[]
  description: string
  specs: Record<string, string>
  rating: number
  reviews: number
  stock: number
  category: string
  condition: 'new' | 'refurbished' | 'used'
  warranty: number
  createdAt: Date
  sku?: string
}

export interface CartItem {
  product: Product
  quantity: number
  variant?: ProductVariant
}

export interface ProductVariant {
  id: string
  name: string
  price: number
  stock: number
}

export interface RepairTicket {
  id: string
  deviceMake: string
  deviceModel: string
  issue: string
  images: string[]
  status: 'pending' | 'diagnosed' | 'in_progress' | 'completed' | 'cancelled'
  estimatedCost?: number
  createdAt: Date
  userId?: string
}

export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: 'customer' | 'admin' | 'technician'
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  total: number
  status: 'pending' | 'paid' | 'fulfilled' | 'cancelled' | 'refunded'
  shippingAddress: Address
  paymentMethod: string
  createdAt: Date
}

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

