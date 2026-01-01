'use client'
import { useState } from 'react'
import Image from 'next/image'

export default function ProductShowcase() {
  const [selectedImage, setSelectedImage] = useState(0)
  const [errorImages, setErrorImages] = useState({})

  const images = [
    "/images/products/13.png",
    "/images/products/13.png",
    "/images/products/13.png",
    "/images/products/13.png"
  ]

  const handleError = (index) => {
    setErrorImages((prev) => ({ ...prev, [index]: true }))
  }

  return (
    <section className="py-16 bg-[#f5f1ee] relative">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center italic text-gray-600 mb-4">
          Our Development Process
        </p>

        <h2 className="text-4xl font-bold text-center text-orange-700 mb-12">
          NON-CHEMICAL FRESH HONEY
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left - Product Images */}
          <div className="flex gap-4">
            {/* Thumbnails */}
            <div className="flex flex-col gap-4">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden flex items-center justify-center transition ${
                    selectedImage === index
                      ? 'ring-2 ring-orange-600'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {errorImages[index] ? (
                    <span className="text-2xl"></span>
                  ) : (
                    <Image
                      src={img}
                      alt={`Thumbnail ${index + 1}`}
                      width={80}
                      height={80}
                      className="object-cover"
                      onError={() => handleError(index)}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 bg-[#f5f1ee] rounded-lg p-8 h-[500px] relative flex items-center justify-center overflow-hidden">
              {errorImages[selectedImage] ? (
                <span className="text-9xl"></span>
              ) : (
                <Image
                  src={images[selectedImage]}
                  alt="Clover Honey"
                  fill
                  className="object-contain"
                  onError={() => handleError(selectedImage)}
                />
              )}
            </div>
          </div>

          {/* Right - Product Details */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold">CLOVER HONEY</h3>
            <p className="text-gray-600 leading-relaxed">
              Pers tempus turpis at metus scelerisque placerat nulla deumantos
              solicitud felis. Pellentesque diam dolor, elementum etos lobortis
              des mollis ut risus....
            </p>
            <p className="text-4xl font-bold text-orange-600">
              Rs. 560.00
            </p>
            <button className="bg-orange-700 text-white px-8 py-3 rounded hover:bg-orange-800 transition font-semibold w-full md:w-auto">
              ADD TO CART
            </button>
          </div>
        </div>
      </div>

      {/* Decorative honeycomb */}
      <div className="absolute left-10 bottom-20 text-6xl opacity-10"></div>
    </section>
  )
}
