import Image from 'next/image'

export default function ProductGrid() {
  const products = [
    { name: "ORANGE HONEY", price: "Rs. 760.00", image: "/images/products/11.png" },
    { name: "HIMALAYAN HONEY", price: "Rs. 660.00", image: "/images/products/12.png" },
    { name: "CLOVER HONEY", price: "Rs. 560.00", image: "/images/products/13.png" },
    { name: "ACACIA HONEY", price: "Rs. 560.00", image: "/images/products/14.png" },
    { name: "BEST LYCHEE HONEY", price: "Rs. 460.00", image: "/images/products/5.png" },
    { name: "TUPELO HONEY", price: "Rs. 280.00", image: "/images/products/6.png" },
    { name: "FOREST HONEY", price: "Rs. 360.00", image: "/images/products/7.png" },
    { name: "RAW HONEY", price: "Rs. 540.00", image: "/images/products/8.png" }
  ]

  return (
    <section className="py-16 bg-[#f6f0eb]">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center italic text-2xl text-gray-600 mb-4">Our Fine Products</p>
        <h2 className="text-4xl font-bold text-center text-orange-700 mb-12">
          KINDS OF ORGANIC HONEY
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div key={index} className="group">
              <div className="h-80 relative overflow-hidden mb-4">
                <Image 
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain group-hover:scale-105 transition duration-300"
                  onError={(e) => {
                   
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '<span class="text-8xl flex items-center justify-center h-full">🍯</span>';
                  }}
                />
                
                {/* Hover Action Buttons */}
                <div className="absolute bottom-0 left-0 right-0 flex opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-3 flex items-center justify-center transition">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </button>
                  <button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-3 flex items-center justify-center transition border-l border-orange-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                  <button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-3 flex items-center justify-center transition border-l border-orange-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                  <button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-3 flex items-center justify-center transition border-l border-orange-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="text-center">
                <h3 className="font-bold text-lg mb-2 text-gray-800">{product.name}</h3>
                <p className="text-orange-600 font-bold text-xl">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}