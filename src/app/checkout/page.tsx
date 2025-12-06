'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CreditCard, MapPin, Truck, Lock } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import Link from 'next/link'

const checkoutSchema = z.object({
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  address: z.string().min(10, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: z.string().min(5, 'Zip code is required'),
  paymentMethod: z.enum(['paystack', 'stripe', 'bank_transfer']),
  promoCode: z.string().optional(),
})

type CheckoutFormData = z.infer<typeof checkoutSchema>

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCartStore()
  const [currentStep, setCurrentStep] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  })

  const subtotal = getTotal()
  const shipping = subtotal > 100000 ? 0 : 5000
  const promoCode = watch('promoCode')
  const discount = promoCode === 'WELCOME10' ? subtotal * 0.1 : 0
  const total = subtotal + shipping - discount

  const onSubmit = async (data: CheckoutFormData) => {
    setIsProcessing(true)
    
    try {
      // Create order
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
            price: item.product.price,
          })),
          shippingAddress: {
            street: data.address,
            city: data.city,
            state: data.state,
            zipCode: data.zipCode,
            country: 'Nigeria',
          },
          paymentMethod: data.paymentMethod,
          promoCode: data.promoCode,
        }),
      })

      const result = await response.json()
      
      if (result.success) {
        // Redirect to payment
        clearCart()
        window.location.href = result.paymentLink || '/checkout/success'
      }
    } catch (error) {
      console.error('Checkout error:', error)
      alert('Checkout failed. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="pt-20 pb-16">
        <div className="container-custom text-center">
          <h1 className="text-3xl font-heading font-bold mb-4">Your cart is empty</h1>
          <Link href="/products" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 pb-16">
      <div className="container-custom">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-8">
          Checkout
        </h1>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          {[
            { number: 1, label: 'Shipping', icon: MapPin },
            { number: 2, label: 'Payment', icon: CreditCard },
            { number: 3, label: 'Review', icon: Lock },
          ].map((step, index) => {
            const Icon = step.icon
            const isActive = currentStep >= step.number
            return (
              <div key={step.number} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'bg-neutral-gray text-gray-400'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="mt-2 text-sm font-medium">{step.label}</span>
                </div>
                {index < 2 && (
                  <div
                    className={`w-24 h-1 mx-4 ${
                      currentStep > step.number ? 'bg-primary' : 'bg-neutral-gray'
                    }`}
                  />
                )}
              </div>
            )
          })}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Information */}
            <div className="card">
              <h2 className="text-xl font-heading font-bold mb-6 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-primary" />
                Shipping Information
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name *</label>
                  <input {...register('firstName')} className="input" />
                  {errors.firstName && (
                    <p className="text-danger text-sm mt-1">{errors.firstName.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name *</label>
                  <input {...register('lastName')} className="input" />
                  {errors.lastName && (
                    <p className="text-danger text-sm mt-1">{errors.lastName.message}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <input type="email" {...register('email')} className="input" />
                  {errors.email && (
                    <p className="text-danger text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Phone *</label>
                  <input type="tel" {...register('phone')} className="input" />
                  {errors.phone && (
                    <p className="text-danger text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Address *</label>
                  <input {...register('address')} className="input" />
                  {errors.address && (
                    <p className="text-danger text-sm mt-1">{errors.address.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">City *</label>
                  <input {...register('city')} className="input" />
                  {errors.city && (
                    <p className="text-danger text-sm mt-1">{errors.city.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">State *</label>
                  <input {...register('state')} className="input" />
                  {errors.state && (
                    <p className="text-danger text-sm mt-1">{errors.state.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Zip Code *</label>
                  <input {...register('zipCode')} className="input" />
                  {errors.zipCode && (
                    <p className="text-danger text-sm mt-1">{errors.zipCode.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="card">
              <h2 className="text-xl font-heading font-bold mb-6 flex items-center gap-2">
                <CreditCard className="w-6 h-6 text-primary" />
                Payment Method
              </h2>
              <div className="space-y-3">
                {[
                  { value: 'paystack', label: 'Paystack (Card, Bank Transfer)', popular: true },
                  { value: 'stripe', label: 'Stripe (International Cards)' },
                  { value: 'bank_transfer', label: 'Bank Transfer' },
                ].map((method) => (
                  <label
                    key={method.value}
                    className="flex items-center p-4 border-2 border-neutral-border rounded-xl cursor-pointer hover:border-primary transition-colors"
                  >
                    <input
                      type="radio"
                      value={method.value}
                      {...register('paymentMethod')}
                      className="mr-3"
                    />
                    <div className="flex-1">
                      <span className="font-semibold">{method.label}</span>
                      {method.popular && (
                        <span className="ml-2 badge-accent text-xs">Popular</span>
                      )}
                    </div>
                  </label>
                ))}
                {errors.paymentMethod && (
                  <p className="text-danger text-sm">{errors.paymentMethod.message}</p>
                )}
              </div>
            </div>

            {/* Promo Code */}
            <div className="card">
              <label className="block text-sm font-medium mb-2">Promo Code (Optional)</label>
              <input
                {...register('promoCode')}
                placeholder="Enter code"
                className="input"
              />
              {promoCode === 'WELCOME10' && (
                <p className="text-primary text-sm mt-2 font-semibold">10% discount applied!</p>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h2 className="text-xl font-heading font-bold mb-6">Order Summary</h2>
              
              {/* Items */}
              <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="w-16 h-16 bg-neutral-gray rounded-lg flex-shrink-0" />
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{item.product.name}</p>
                      <p className="text-gray-600 text-sm">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold">₦{(item.product.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-3 border-t border-neutral-border pt-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">₦{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold">
                    {shipping === 0 ? (
                      <span className="text-primary font-semibold">Free</span>
                    ) : (
                      `₦${shipping.toLocaleString()}`
                    )}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-primary font-semibold">
                    <span>Discount</span>
                    <span>-₦{discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold border-t border-neutral-border pt-4">
                  <span>Total</span>
                  <span className="text-primary">₦{total.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="btn-primary w-full py-4 text-lg mt-6"
              >
                {isProcessing ? 'Processing...' : `Pay ₦${total.toLocaleString()}`}
              </button>

              <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-600">
                <Lock className="w-4 h-4" />
                <span>Secure checkout</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

