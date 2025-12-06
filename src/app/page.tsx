import Hero from '@/components/home/Hero'
import TrustBadges from '@/components/home/TrustBadges'
import CategoryShowcase from '@/components/home/CategoryShowcase'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import ServicesSection from '@/components/home/ServicesSection'
import PromoBanner from '@/components/home/PromoBanner'
import Testimonials from '@/components/home/Testimonials'
import InstagramFeed from '@/components/home/InstagramFeed'
import Newsletter from '@/components/home/Newsletter'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <CategoryShowcase />
      <FeaturedProducts />
      <ServicesSection />
      <PromoBanner />
      <Testimonials />
      <InstagramFeed />
      <Newsletter />
    </>
  )
}

