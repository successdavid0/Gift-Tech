'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  subject: z.string().min(5, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    // Handle form submission
    console.log('Contact form:', data)
    setTimeout(() => {
      setIsSubmitting(false)
      reset()
      alert('Message sent successfully! We will get back to you soon.')
    }, 1000)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-secondary mb-2">
            Full Name *
          </label>
          <input
            type="text"
            {...register('name')}
            placeholder="John Doe"
            className="input"
          />
          {errors.name && (
            <p className="text-danger text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-secondary mb-2">
            Email Address *
          </label>
          <input
            type="email"
            {...register('email')}
            placeholder="john@example.com"
            className="input"
          />
          {errors.email && (
            <p className="text-danger text-sm mt-1">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary mb-2">
          Phone Number *
        </label>
        <input
          type="tel"
          {...register('phone')}
          placeholder="+234 800 000 0000"
          className="input"
        />
        {errors.phone && (
          <p className="text-danger text-sm mt-1">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary mb-2">
          Subject *
        </label>
        <input
          type="text"
          {...register('subject')}
          placeholder="What is this regarding?"
          className="input"
        />
        {errors.subject && (
          <p className="text-danger text-sm mt-1">{errors.subject.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary mb-2">
          Message *
        </label>
        <textarea
          {...register('message')}
          rows={6}
          placeholder="Tell us how we can help..."
          className="input"
        />
        {errors.message && (
          <p className="text-danger text-sm mt-1">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full py-4 text-lg"
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}

