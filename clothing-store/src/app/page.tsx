import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag, Menu, X, Heart, Search, ArrowRight, Star } from 'lucide-react'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import FeaturedCategories from '@/components/FeaturedCategories'
import TrendingProducts from '@/components/TrendingProducts'
import Newsletter from '@/components/Newsletter'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturedCategories />
      <TrendingProducts />
      <Newsletter />
      <Footer />
    </main>
  )
}
