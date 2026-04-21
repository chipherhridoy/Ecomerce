import Link from 'next/link'
import { Facebook, Instagram, Twitter, Pinterest } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="text-2xl font-bold tracking-tight mb-6 inline-block">
              <span className="text-white">VELVET</span>
              <span className="text-rose-500"> & </span>
              <span className="text-white">VOGUE</span>
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm">
              Discover timeless elegance with our curated collection of premium clothing designed for the modern individual.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-rose-500 rounded-full flex items-center justify-center transition-colors duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-rose-500 rounded-full flex items-center justify-center transition-colors duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-rose-500 rounded-full flex items-center justify-center transition-colors duration-300">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-rose-500 rounded-full flex items-center justify-center transition-colors duration-300">
                <Pinterest size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link href="#" className="text-gray-400 hover:text-rose-500 transition-colors duration-200">About Us</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-rose-500 transition-colors duration-200">Contact</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-rose-500 transition-colors duration-200">FAQs</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-rose-500 transition-colors duration-200">Shipping Info</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-rose-500 transition-colors duration-200">Returns</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Categories</h3>
            <ul className="space-y-4">
              <li><Link href="#" className="text-gray-400 hover:text-rose-500 transition-colors duration-200">Women</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-rose-500 transition-colors duration-200">Men</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-rose-500 transition-colors duration-200">Accessories</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-rose-500 transition-colors duration-200">Footwear</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-rose-500 transition-colors duration-200">Sale</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Customer Service</h3>
            <ul className="space-y-4">
              <li><Link href="#" className="text-gray-400 hover:text-rose-500 transition-colors duration-200">Track Order</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-rose-500 transition-colors duration-200">Size Guide</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-rose-500 transition-colors duration-200">Care Instructions</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-rose-500 transition-colors duration-200">Gift Cards</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-rose-500 transition-colors duration-200">Store Locator</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Velvet & Vogue. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Terms of Service
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
