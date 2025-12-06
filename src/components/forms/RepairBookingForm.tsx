'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Upload, Calendar, Clock } from 'lucide-react'

const repairSchema = z.object({
  deviceMake: z.string().min(1, 'Device make is required'),
  deviceModel: z.string().min(1, 'Device model is required'),
  issue: z.string().min(10, 'Please describe the issue in detail'),
  preferredDate: z.string().min(1, 'Preferred date is required'),
  preferredTime: z.string().min(1, 'Preferred time is required'),
  customerName: z.string().min(2, 'Name is required'),
  customerPhone: z.string().min(10, 'Valid phone number is required'),
  customerEmail: z.string().email('Valid email is required'),
})

type RepairFormData = z.infer<typeof repairSchema>

export default function RepairBookingForm() {
  const [images, setImages] = useState<File[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RepairFormData>({
    resolver: zodResolver(repairSchema),
  })

  const onSubmit = async (data: RepairFormData) => {
    setIsSubmitting(true)
    // Handle form submission
    console.log('Repair booking:', { ...data, images })
    setTimeout(() => {
      setIsSubmitting(false)
      reset()
      setImages([])
      alert('Repair booking submitted successfully! We will contact you shortly.')
    }, 1000)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files))
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Device Info */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-secondary mb-2">
            Device Make *
          </label>
          <select
            {...register('deviceMake')}
            className="input"
          >
            <option value="">Select brand</option>
            <option value="Apple">Apple</option>
            <option value="Samsung">Samsung</option>
            <option value="Google">Google</option>
            <option value="OnePlus">OnePlus</option>
            <option value="Xiaomi">Xiaomi</option>
            <option value="Other">Other</option>
          </select>
          {errors.deviceMake && (
            <p className="text-danger text-sm mt-1">{errors.deviceMake.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-secondary mb-2">
            Device Model *
          </label>
          <input
            type="text"
            {...register('deviceModel')}
            placeholder="e.g., iPhone 15 Pro"
            className="input"
          />
          {errors.deviceModel && (
            <p className="text-danger text-sm mt-1">{errors.deviceModel.message}</p>
          )}
        </div>
      </div>

      {/* Issue Description */}
      <div>
        <label className="block text-sm font-medium text-secondary mb-2">
          Issue Description *
        </label>
        <textarea
          {...register('issue')}
          rows={4}
          placeholder="Describe the problem in detail..."
          className="input"
        />
        {errors.issue && (
          <p className="text-danger text-sm mt-1">{errors.issue.message}</p>
        )}
      </div>

      {/* Image Upload */}
      <div>
        <label className="block text-sm font-medium text-secondary mb-2">
          Upload Photos (Optional)
        </label>
        <div className="border-2 border-dashed border-neutral-border rounded-xl p-6 text-center">
          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
            id="image-upload"
          />
          <label
            htmlFor="image-upload"
            className="text-primary font-medium cursor-pointer hover:underline"
          >
            Click to upload images
          </label>
          {images.length > 0 && (
            <p className="text-sm text-gray-600 mt-2">{images.length} file(s) selected</p>
          )}
        </div>
      </div>

      {/* Preferred Date/Time */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-secondary mb-2">
            <Calendar className="w-4 h-4 inline mr-1" />
            Preferred Date *
          </label>
          <input
            type="date"
            {...register('preferredDate')}
            min={new Date().toISOString().split('T')[0]}
            className="input"
          />
          {errors.preferredDate && (
            <p className="text-danger text-sm mt-1">{errors.preferredDate.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-secondary mb-2">
            <Clock className="w-4 h-4 inline mr-1" />
            Preferred Time *
          </label>
          <select {...register('preferredTime')} className="input">
            <option value="">Select time</option>
            <option value="09:00">9:00 AM</option>
            <option value="10:00">10:00 AM</option>
            <option value="11:00">11:00 AM</option>
            <option value="12:00">12:00 PM</option>
            <option value="13:00">1:00 PM</option>
            <option value="14:00">2:00 PM</option>
            <option value="15:00">3:00 PM</option>
            <option value="16:00">4:00 PM</option>
            <option value="17:00">5:00 PM</option>
            <option value="18:00">6:00 PM</option>
          </select>
          {errors.preferredTime && (
            <p className="text-danger text-sm mt-1">{errors.preferredTime.message}</p>
          )}
        </div>
      </div>

      {/* Customer Info */}
      <div className="border-t border-neutral-border pt-6">
        <h3 className="font-heading font-semibold text-lg mb-4">Your Contact Information</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-secondary mb-2">
              Full Name *
            </label>
            <input
              type="text"
              {...register('customerName')}
              placeholder="John Doe"
              className="input"
            />
            {errors.customerName && (
              <p className="text-danger text-sm mt-1">{errors.customerName.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              {...register('customerPhone')}
              placeholder="+234 800 000 0000"
              className="input"
            />
            {errors.customerPhone && (
              <p className="text-danger text-sm mt-1">{errors.customerPhone.message}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-secondary mb-2">
              Email Address *
            </label>
            <input
              type="email"
              {...register('customerEmail')}
              placeholder="john@example.com"
              className="input"
            />
            {errors.customerEmail && (
              <p className="text-danger text-sm mt-1">{errors.customerEmail.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full py-4 text-lg"
      >
        {isSubmitting ? 'Submitting...' : 'Book Repair Service'}
      </button>
    </form>
  )
}

