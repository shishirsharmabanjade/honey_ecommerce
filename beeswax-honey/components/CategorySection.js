import Image from "next/image"

export default function CategorySection() {
  const categories = [
    {
      image: "/images/categories/1.png",
      logo: "Natural Honey",
      title: "LINDEN HONEY",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut",
      buttonText: "SHOP NOW",
    },
    {
      image: "/images/categories/2.png",
      logo: "Honey Bee",
      title: "TUPELO HONEY",
      description:
        "Rhuess uers dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut",
      buttonText: "SHOP NOW",
    },
    {
      image: "/images/categories/3.png",
      logo: "Honey Farm",
      title: "CLOVER HONEY",
      description:
        "Uleres ser seolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut",
      buttonText: "SHOP NOW",
    },
    {
      image: "/images/categories/4.png",
      logo: "Honey Toast",
      title: "KARANJA HONEY",
      description:
        "Nulla pellentesque dignissim enim sit amet venenatis urna. Quam lacinia elementum.",
      buttonText: "SHOP NOW",
    },
  ]

  return (
    <section className="py-16 bg-[#f5f1ee] relative">
      <div className="absolute left-10 top-20 text-6xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center italic text-black-600 mb-4">
          Our Amazing Production
        </p>

        <h2 className="text-4xl font-bold text-center text-orange-700 mb-12">
          SATISFACTORY NATURAL HONEY
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg flex items-start space-x-6 hover:shadow-lg transition"
            >
              {/* Image Icon */}
              <div className="w-20 h-20 relative flex-shrink-0">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Content */}
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-2">{category.logo}</p>
                <h3 className="text-2xl font-bold mb-3">{category.title}</h3>
                <p className="text-gray-600 mb-4">
                  {category.description}
                </p>
                <button className="text-orange-600 font-semibold hover:text-orange-700">
                  {category.buttonText} →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
