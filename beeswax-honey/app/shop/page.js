'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function ShopPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('all')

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

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                category === cat.id
                  ? 'bg-orange-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-orange-100 dark:hover:bg-gray-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">No products found.</p>
            <Link 
              href="/admin/products/add" 
              className="text-orange-600 hover:text-orange-700 font-semibold mt-4 inline-block"
            >
              Add your first product
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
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
                      <div className="flex items-center gap-2 text-sm">
                        <div className="flex text-yellow-400">
                          {'⭐'.repeat(Math.round(product.rating))}
                        </div>
                        <span className="text-gray-600 dark:text-gray-400">
                          ({product.reviews})
                        </span>
                      </div>
                    )}

                    <button className="mt-4 w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700 transition font-semibold">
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