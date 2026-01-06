'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [bgError, setBgError] = useState(false)

  const slides = [
    {
      subtitle: "YUMMY & ORGANIC HONEY",
      title: "HONEYBEE",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      image: "/images/hero/h22.png",
    },
    {
      subtitle: "NATURAL & PURE",
      title: "BEST HONEY",
      description:
        "Experience the finest organic honey, harvested with care from pristine meadows. Pure, natural, and delicious.",
      image: "/images/hero/h11.png",
    },
    {
      subtitle: "NEW FLAVOUR OF SWEET",
      title: "SAVE BEE",
      description:
        "Tellus rhuese eueres consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse",
      image: "/images/hero/h33.png",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
      setBgError(false)
    }, 5000)

    return () => clearInterval(timer)
  }, [slides.length])

 return (
    <section className="hero-section relative bg-gradient-to-r from-[#FFF5EB] to-[#FED7AA] overflow-hidden">
      {/* Background Image */}
      {!bgError && (
        <div className="absolute inset-0 opacity-90">
          <Image
            src={slides[currentSlide].image}
            alt="Hero background"
            fill
            className="object-cover"
            priority
            onError={() => setBgError(true)}
          />
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 min-h-[700px] flex items-center">
        {/* Left Content */}
        <div className="w-full md:w-1/2">
          <p className="text-orange-600 font-semibold mb-4 tracking-wider">
            {slides[currentSlide].subtitle}
          </p>
          <h1 className="text-6xl md:text-7xl font-bold text-black mb-6">
            {slides[currentSlide].title}
          </h1>
          <p className="text-gray-700 text-lg mb-8 max-w-lg">
            {slides[currentSlide].description}
          </p>
          <button className="bg-orange-600 text-white px-8 py-3 rounded hover:bg-orange-700 transition font-semibold">
            {currentSlide === 2 ? 'SHOP NOW' : 'VIEW MORE'}
          </button>
        </div>
      </div>

      {/* Decorations */}
      <div className="absolute left-10 top-1/2 text-6xl opacity-20">🐝</div>
      <div className="absolute right-10 bottom-20 text-4xl opacity-20">🌼</div>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition ${
              currentSlide === index ? 'bg-orange-600' : 'bg-orange-300'
            }`}
          />
        ))}
      </div>
    </section>
  )
}