import RepairBookingForm from '@/components/forms/RepairBookingForm'
import { Wrench, Clock, Shield, CheckCircle } from 'lucide-react'

const services = [
  {
    title: 'Screen Repair',
    description: 'Professional screen replacement for all major brands',
    time: '30-60 minutes',
    price: 'From ₦15,000',
  },
  {
    title: 'Battery Replacement',
    description: 'Genuine battery replacement with warranty',
    time: '20-30 minutes',
    price: 'From ₦8,000',
  },
  {
    title: 'Water Damage Repair',
    description: 'Expert water damage diagnosis and repair',
    time: '2-5 days',
    price: 'From ₦25,000',
  },
  {
    title: 'Camera Repair',
    description: 'Camera module replacement and calibration',
    time: '45-90 minutes',
    price: 'From ₦20,000',
  },
]

const benefits = [
  { icon: Clock, text: 'Fast turnaround time' },
  { icon: Shield, text: '12-month warranty' },
  { icon: CheckCircle, text: 'Genuine parts only' },
  { icon: Wrench, text: 'Expert technicians' },
]

export default function ServicesPage() {
  return (
    <div className="pt-20 pb-16">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-4">
            Professional Repair Services
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Expert technicians, genuine parts, fast turnaround. We fix all major phone brands.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service) => (
            <div key={service.title} className="card text-center">
              <Wrench className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-heading font-semibold text-xl mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <div className="space-y-2 text-sm">
                <p className="text-gray-500">⏱ {service.time}</p>
                <p className="font-semibold text-primary">{service.price}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="bg-primary-50 rounded-2xl p-8 mb-16">
          <h2 className="text-2xl font-heading font-bold text-center mb-8">
            Why Choose Our Repair Service?
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <p className="font-semibold">{benefit.text}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Booking Form */}
        <div className="max-w-3xl mx-auto">
          <div className="card">
            <h2 className="text-2xl font-heading font-bold text-secondary mb-6">
              Book a Repair Service
            </h2>
            <RepairBookingForm />
          </div>
        </div>
      </div>
    </div>
  )
}

