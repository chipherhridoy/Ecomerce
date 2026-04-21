import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const categories = [
  {
    name: 'Women',
    image: 'https://images.unsplash.com/photo-1548624150-f3b979c5afbf?q=80&w=2070&auto=format&fit=crop',
    count: '2,450+ items'
  },
  {
    name: 'Men',
    image: 'https://images.unsplash.com/photo-1488161628813-99c974fc5b71?q=80&w=2070&auto=format&fit=crop',
    count: '1,890+ items'
  },
  {
    name: 'Accessories',
    image: 'https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?q=80&w=2070&auto=format&fit=crop',
    count: '850+ items'
  },
  {
    name: 'Footwear',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2012&auto=format&fit=crop',
    count: '620+ items'
  }
]

export default function FeaturedCategories() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our carefully curated collections designed to elevate your wardrobe
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div 
              key={category.name}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <div className="aspect-[4/5] md:aspect-square overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">{category.name}</h3>
                <p className="text-sm md:text-base text-gray-300 mb-4">{category.count}</p>
                <button className="flex items-center gap-2 text-white hover:text-rose-400 transition-colors duration-200 font-semibold">
                  Explore
                  <ArrowRight size={18} className="transform group-hover:translate-x-2 transition-transform duration-200" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <Link href="#" className="inline-flex items-center gap-2 text-rose-500 hover:text-rose-600 font-semibold transition-colors duration-200">
            View All Categories
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
