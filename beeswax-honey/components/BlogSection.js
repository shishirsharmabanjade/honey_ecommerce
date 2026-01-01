import Image from 'next/image'

export default function BlogSection() {
  const posts = [
    {
      date: "February 3, 2022",
      author: "By Ram M",
      title: "BEST CHEMICAL-FREE BEEKEEPING PRODUCTS",
      excerpt: "READ MORE",
      image: "/images/blog/1.png"
    },
    {
      date: "February 3, 2022",
      author: "By Ram M",
      title: "ABOUT HEATHER AND BLUEBERRY HONEY",
      excerpt: "READ MORE",
      image: "/images/blog/2.png"
    },
    {
      date: "February 3, 2022",
      author: "By Ram M",
      title: "HONEY THAT IS BENEFICIAL TO HEALTH",
      excerpt: "READ MORE",
      image: "/images/blog/3.png"
    }
  ]

  return (
    <section className="py-16 bg-[#FFF5EB]">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center italic text-2xl text-black-600 mb-4">Our production process</p>
        <h2 className="text-4xl font-bold text-center text-orange-700 mb-12">
          TYPES OF ORGANIC HONEY
        </h2>
        
        {/* Blog Posts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {posts.map((post, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden hover:shadow-xl transition">
              <div className="h-48 bg-gradient-to-br from-amber-100 to-orange-200 relative overflow-hidden">
                <Image 
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover hover:scale-110 transition duration-300"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-500 italic mb-2">
                  {post.date} - {post.author}
                </p>
                <h3 className="text-xl font-bold mb-4">{post.title}</h3>
                <button className="text-orange-600 font-semibold hover:text-orange-700">
                  {post.excerpt} →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Honey Badges - Single Image */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-6xl h-68 ">
            <Image
              src="/images/blog/badges.png"
              alt="Honey badges"
              fill
              className="object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}