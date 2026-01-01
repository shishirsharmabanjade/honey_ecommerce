export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
      <div className="h-64 bg-gradient-to-br from-amber-200 to-yellow-300 flex items-center justify-center">
        <span className="text-6xl"></span>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {product.name}
        </h3>
        <p className="text-2xl font-bold text-amber-600 mb-4">
          ${product.price}
        </p>
        <button className="w-full bg-amber-600 text-white py-2 rounded-lg hover:bg-amber-700 transition">
          Add to Cart
        </button>
      </div>
    </div>
  )
}