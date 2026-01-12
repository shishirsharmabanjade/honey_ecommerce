'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

export default function AdminProductsPage() {
  const router = useRouter()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/products')
      const data = await response.json()
      
      console.log('Fetched products:', data) // Debug log
      
      if (data.success) {
        setProducts(data.products)
      } else {
        console.error('Failed to fetch products:', data.error)
        alert('Failed to load products')
      }
    } catch (error) {
      console.error('Error fetching products:', error)
      alert('Error loading products. Check console for details.')
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (slug) => {
    console.log('Editing product:', slug) // Debug log
    router.push(`/admin/products/edit/${slug}`)
  }

  const handleDelete = async (slug, name) => {
    console.log('Attempting to delete:', slug) // Debug log
    
    if (!confirm(`Are you sure you want to delete "${name}"?\n\nThis action cannot be undone.`)) {
      return
    }

    try {
      console.log('Sending delete request to:', `/api/products/${slug}`) // Debug log
      
      const response = await fetch(`/api/products/${slug}`, {
        method: 'DELETE',
      })

      console.log('Delete response status:', response.status) // Debug log
      
      const data = await response.json()
      console.log('Delete response data:', data) // Debug log

      if (data.success) {
        alert('Product deleted successfully!')
        // Refresh the product list
        fetchProducts()
      } else {
        alert(`Failed to delete product: ${data.error || 'Unknown error'}`)
      }
    } catch (error) {
      console.error('Error deleting product:', error)
      alert(`Error deleting product: ${error.message}`)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading products...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Manage Products
          </h1>
          <button
            onClick={() => router.push('/admin/products/add')}
            className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition font-semibold flex items-center gap-2"
          >
            <span className="text-xl">+</span>
            Add New Product
          </button>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-lg">No products found.</p>
            <button
              onClick={() => router.push('/admin/products/add')}
              className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition font-semibold"
            >
              Add your first product
            </button>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 bg-gray-50 dark:bg-gray-900 px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase">
              <div className="col-span-4">Product</div>
              <div className="col-span-2">Price</div>
              <div className="col-span-2">Category</div>
              <div className="col-span-2">Stock</div>
              <div className="col-span-1">Status</div>
              <div className="col-span-1 text-right">Actions</div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-gray-50 dark:hover:bg-gray-900 transition"
                >
                  {/* Product */}
                  <div className="col-span-4 flex items-center gap-4">
                    <div className="flex-shrink-0 w-16 h-16 relative bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none'
                        }}
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {product.weight}
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="col-span-2">
                    <div className="font-bold text-gray-900 dark:text-white">
                      ${product.price}
                    </div>
                    {product.originalPrice && (
                      <div className="text-sm text-gray-500 dark:text-gray-400 line-through">
                        ${product.originalPrice}
                      </div>
                    )}
                  </div>

                  {/* Category */}
                  <div className="col-span-2">
                    <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 capitalize">
                      {product.category}
                    </span>
                  </div>

                  {/* Stock */}
                  <div className="col-span-2">
                    <span className="text-gray-900 dark:text-white font-medium">
                      {product.stock} units
                    </span>
                  </div>

                  {/* Status */}
                  <div className="col-span-1">
                    <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                      product.inStock
                        ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                        : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                    }`}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="col-span-1 flex justify-end gap-3">
                    <button
                      onClick={() => handleEdit(product.slug)}
                      className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-semibold flex items-center gap-1"
                      title="Edit product"
                    >
                      <i className="fas fa-edit"></i>
                      <span className="text-sm">Edit</span>
                    </button>
                    <button
                      onClick={() => handleDelete(product.slug, product.name)}
                      className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 font-semibold flex items-center gap-1"
                      title="Delete product"
                    >
                      <i className="fas fa-trash"></i>
                      <span className="text-sm">Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Info */}
        {products.length > 0 && (
          <div className="mt-6 text-center text-gray-600 dark:text-gray-400">
            Showing {products.length} product{products.length !== 1 ? 's' : ''}
          </div>
        )}
      </div>
    </div>
  )
}