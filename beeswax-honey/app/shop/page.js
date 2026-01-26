'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function ShopPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('all')
  const [sortBy, setSortBy] = useState('default')

  useEffect(() => {
    fetchProducts()
  }, [category])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const url = category === 'all' 
        ? '/api/products' 
        : `/api/products?category=${category}`
      
      const response = await fetch(url)
      const data = await response.json()
      
      if (data.success) {
        setProducts(data.products)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  // Sort products based on selected option
  const getSortedProducts = () => {
    let sorted = [...products]
    
    switch(sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price)
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price)
      case 'name-az':
        return sorted.sort((a, b) => a.name.localeCompare(b.name))
      case 'name-za':
        return sorted.sort((a, b) => b.name.localeCompare(a.name))
      default:
        return sorted
    }
  }

  const sortedProducts = getSortedProducts()

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'Eucalyptus Honey', name: 'Eucalyptus Honey' },
    { id: 'Lychee Honey', name: 'Lychee Honey' },
    { id: 'Sunflower Honey', name: 'Sunflower Honey' },
    { id: 'Rapeseed Honey', name: 'Rapeseed Honey' },
  ]
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Products
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Premium organic honey and natural products
          </p>
        </div>

        {/* Filters Section */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`px-5 py-2 rounded-full font-semibold transition ${
                  category === cat.id
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-orange-100 dark:hover:bg-gray-700'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-3">
            <label className="text-gray-700 dark:text-gray-300 font-semibold whitespace-nowrap">
              Sort By:
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-orange-500"
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name-az">Name: A to Z</option>
              <option value="name-za">Name: Z to A</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-gray-600 dark:text-gray-400">
          Showing {sortedProducts.length} product{sortedProducts.length !== 1 ? 's' : ''}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">Loading products...</p>
          </div>
        ) : sortedProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 mb-4">No products found in this category.</p>
            <button
              onClick={() => setCategory('all')}
              className="text-orange-600 hover:text-orange-700 font-semibold"
            >
              View all products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <Link 
                key={product._id} 
                href={`/shop/${product.slug}`}
                className="group"
              >
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition overflow-hidden">
                  {/* Product Image */}
                  <div className="relative h-64 bg-gray-100 dark:bg-gray-700">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition duration-300"
                      onError={(e) => {
                        e.target.style.display = 'none'
                      }}
                    />
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <span className="bg-red-600 text-white px-4 py-2 rounded">
                          Out of Stock
                        </span>
                      </div>
                    )}
                    {product.originalPrice && (
                      <div className="absolute top-4 right-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                        SALE
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-orange-600 transition">
                      {product.name}
                    </h3>
                    
                    {product.weight && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                        {product.weight}
                      </p>
                    )}

                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl font-bold text-orange-600">
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>

                    {product.rating > 0 && (
                      <div className="flex items-center gap-2 text-sm mb-3">
                        <div className="flex text-yellow-400">
                          {'⭐'.repeat(Math.round(product.rating))}
                        </div>
                        <span className="text-gray-600 dark:text-gray-400">
                          ({product.reviews})
                        </span>
                      </div>
                    )}

                    <button className="w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700 transition font-semibold">
                      View Details
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}