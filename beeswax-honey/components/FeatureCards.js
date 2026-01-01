import Image from 'next/image'

export default function FeatureCards() {
  const features = [
    {
      icon: "/images/feature/1.png",
      title: "PURE HONEY",
      description: "Ut tortor pretium viverra suspendisse potenti nullam ac tortor vitae. Turpis cursus in hac habitasse adipiscing bibendum."
    },
    {
      icon: "/images/feature/2.png",
      title: "BEST TASTE",
      description: "Hendrerit gravida rutrum quisque non tellus orci. Euismod nisi porta lorem mollis aliquam ut porttitor leo a. Vitae ultricies."
    },
    {
      icon: "/images/feature/3.png",
      title: "FAVORABLE SMELL",
      description: "Integer malesuada nunc vel risus commodo. Aliquet nibh praesent tristique magna. Metus aliquam eleifend nulla. Rathna"
    }
  ]

  return (
    <section className="py-16 bg-[#f6f0eb]">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center italic text-xl text-gray-600 mb-4">Our Processing Method</p>
        <h2 className="text-4xl font-bold text-center text-orange-700 mb-12">
          HIGH QUALITY & ORGANIC PRODUCTS
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="mb-2 flex justify-center">
                <div className="relative w-48 h-48">
                  <Image
                    src={feature.icon}
                    alt={feature.title}
                    fill
                    className="object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = '<span class="text-6xl"></span>';
                    }}
                  />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed px-8">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}