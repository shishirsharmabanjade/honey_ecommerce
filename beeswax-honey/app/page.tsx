'use client'
import HeroSlider from '../components/HeroSlider'
import FeatureCards from '../components/FeatureCards'
import ProductGrid from '../components/ProductGrid'
import PromoSection from '../components/PromoSection'
import CategorySection from '../components/CategorySection'
import ProductShowcase from '../components/ProductShowcase'
import Testimonials from '@/components/Testimonials'
import BlogSection from '../components/BlogSection'

export default function Home() {
  return (
    <main>
      <HeroSlider />
      <FeatureCards />
      <ProductGrid />
      <PromoSection />
      <CategorySection />
      <ProductShowcase />
      <Testimonials />
      <BlogSection />
      
      {/* Scroll to Top Button */}
      <button 
        onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
        className="scroll-to-top"
      >
        ↑
      </button>
    </main>
  )
}