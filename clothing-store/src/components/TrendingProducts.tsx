import { Heart } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Cashmere Blend Sweater',
    price: 189.00,
    originalPrice: 249.00,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1964&auto=format&fit=crop',
    tag: 'Best Seller'
  },
  {
    id: 2,
    name: 'Tailored Wool Blazer',
    price: 329.00,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop',
    tag: 'New'
  },
  {
    id: 3,
    name: 'Silk Evening Dress',
    price: 459.00,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1983&auto=format&fit=crop',
    tag: null
  },
  {
    id: 4,
    name: 'Premium Denim Jacket',
    price: 179.00,
    originalPrice: 229.00,
    image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=1974&auto=format&fit=crop',
    tag: 'Sale'
  },
  {
    id: 5,
    name: 'Merino Wool Cardigan',
    price: 219.00,
    image: 'https://images.unsplash.com/photo-1620799140408-ed5341cd2431?q=80&w=2072&auto=format&fit=crop',
    tag: 'New'
  },
  {
    id: 6,
    name: 'Linen Summer Shirt',
    price: 129.00,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1976&auto=format&fit=crop',
    tag: null
  },
  {
    id: 7,
    name: 'Leather Ankle Boots',
    price: 289.00,
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=1974&auto=format&fit=crop',
    tag: 'Best Seller'
  },
  {
    id: 8,
    name: 'Structured Handbag',
    price: 399.00,
    originalPrice: 499.00,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1935&auto=format&fit=crop',
    tag: 'Sale'
  }
]

export default function TrendingProducts() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Trending Now
            </h2>
            <p className="text-lg text-gray-600 max-w-xl">
              Discover the most coveted pieces of the season, curated just for you
            </p>
          </div>
          <button className="mt-6 md:mt-0 text-rose-500 hover:text-rose-600 font-semibold transition-colors duration-200 flex items-center gap-2">
            View All Products
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group">
              <div className="relative overflow-hidden rounded-xl mb-4 bg-white aspect-[3/4]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Product Tag */}
                {product.tag && (
                  <span className={`absolute top-4 left-4 px-3 py-1 text-xs font-semibold rounded-full ${
                    product.tag === 'Sale' ? 'bg-red-500 text-white' :
                    product.tag === 'New' ? 'bg-green-500 text-white' :
                    'bg-rose-500 text-white'
                  }`}>
                    {product.tag}
                  </span>
                )}

                {/* Wishlist Button */}
                <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-rose-500 hover:text-white">
                  <Heart size={18} />
                </button>

                {/* Quick Add Button */}
                <button className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm text-gray-900 py-3 rounded-lg font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 hover:bg-rose-500 hover:text-white">
                  Quick Add
                </button>
              </div>

              {/* Product Info */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-rose-500 transition-colors duration-200">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-gray-900 font-bold">${product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <span className="text-gray-400 line-through text-sm">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
