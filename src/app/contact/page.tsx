import ContactForm from '@/components/forms/ContactForm'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { CONTACT_INFO } from '@/lib/constants'

const contactMethods = [
  {
    icon: Phone,
    title: 'Call Us',
    info: CONTACT_INFO.phone,
    href: `tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`,
    color: 'text-primary',
    bgColor: 'bg-primary-50',
    iconColor: 'text-primary',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    info: 'Chat with us',
    href: `https://wa.me/${CONTACT_INFO.whatsapp}`,
    color: 'text-primary',
    bgColor: 'bg-primary-50',
    iconColor: 'text-green-500', // Keep WhatsApp icon green
  },
  {
    icon: Mail,
    title: 'Email',
    info: CONTACT_INFO.email,
    href: `mailto:${CONTACT_INFO.email}`,
    color: 'text-primary',
    bgColor: 'bg-primary-50',
    iconColor: 'text-primary',
  },
  {
    icon: MapPin,
    title: 'Location',
    info: CONTACT_INFO.address,
    href: '#',
    color: 'text-primary',
    bgColor: 'bg-primary-50',
    iconColor: 'text-primary',
  },
]

export default function ContactPage() {
  return (
    <div className="pt-20 pb-16">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-4">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have a question? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method) => {
            const Icon = method.icon
            return (
              <a
                key={method.title}
                href={method.href}
                className="card text-center hover:shadow-xl transition-all group"
              >
                <div className={`w-16 h-16 ${method.bgColor} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-8 h-8 ${method.iconColor || method.color}`} />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{method.title}</h3>
                <p className="text-gray-600">{method.info}</p>
              </a>
            )
          })}
        </div>

        {/* Store Hours */}
        <div className="bg-primary-50 rounded-2xl p-8 mb-16 text-center">
          <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-heading font-bold mb-4">Store Hours</h2>
          <div className="space-y-2 text-lg">
            <p className="font-semibold">{CONTACT_INFO.storeHours.weekdays}</p>
            <p className="font-semibold">{CONTACT_INFO.storeHours.sunday}</p>
          </div>
        </div>

        {/* Contact Form & Map */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-heading font-bold text-secondary mb-6">
              Send us a Message
            </h2>
            <ContactForm />
          </div>

          {/* Map */}
          <div>
            <h2 className="text-2xl font-heading font-bold text-secondary mb-6">
              Find Us
            </h2>
            <div className="card p-0 overflow-hidden">
              <div className="aspect-video bg-neutral-gray flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Google Maps integration</p>
                  <p className="text-sm text-gray-500 mt-2">{CONTACT_INFO.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

