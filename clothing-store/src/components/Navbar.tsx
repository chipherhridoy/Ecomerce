'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ShoppingBag, Menu, X, Heart, Search } from 'lucide-react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold tracking-tight">
            <span className="text-gray-900">VELVET</span>
            <span className="text-rose-500"> & </span>
            <span className="text-gray-900">VOGUE</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
              New Arrivals
            </Link>
            <Link href="#" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
              Women
            </Link>
            <Link href="#" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
              Men
            </Link>
            <Link href="#" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
              Accessories
            </Link>
            <Link href="#" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
              Sale
            </Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
              <Search size={22} />
            </button>
            <button className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
              <Heart size={22} />
            </button>
            <button className="text-gray-700 hover:text-rose-500 transition-colors duration-200 relative">
              <ShoppingBag size={22} />
              <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                3
              </span>
            </button>
            <button 
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              <Link href="#" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
                New Arrivals
              </Link>
              <Link href="#" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
                Women
              </Link>
              <Link href="#" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
                Men
              </Link>
              <Link href="#" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
                Accessories
              </Link>
              <Link href="#" className="text-gray-700 hover:text-rose-500 transition-colors duration-200">
                Sale
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
