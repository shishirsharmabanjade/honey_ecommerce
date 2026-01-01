'use client'
import { useState } from 'react'
import Image from 'next/image'

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  
  const testimonials = [
    {
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type.",
      name: "AMY AMROU",
      location: "NEW YORK, US",
      image: "/images/testomonial/1.jpg"
    },
    {
      text: "Rhues rueres is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type.",
      name: "GEORGE",
      location: "CANADA",
      image: "/images/testomonial/2.jpg"
    }
  ]

  return (
    <section className="py-20 bg-[#f5e6d8]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="flex gap-6">
              {/* Avatar Image */}
              <div className="flex-shrink-0">
                <div className="relative w-24 h-24 bg-gray-200">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                {/* Quote Mark */}
                <div className="text-6xl text-orange-300 leading-none mb-2">"</div>
                
                {/* Testimonial Text */}
                <p className="text-gray-800 mb-6 leading-relaxed">
                  {testimonial.text}
                </p>
                
                {/* Name and Location */}
                <h4 className="text-xl font-bold text-orange-600 mb-1">{testimonial.name}</h4>
                <p className="text-gray-700 text-sm">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}