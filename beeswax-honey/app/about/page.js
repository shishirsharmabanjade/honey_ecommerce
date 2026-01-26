import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#FFF5EB] to-[#FED7AA] dark:from-gray-900 dark:to-gray-800 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About BeeSwax Honey
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300">
            Your trusted source for pure, organic honey since 2004
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-6xl mb-4 block">🐝</span>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Our Story
            </h2>
          </div>
          <div className="space-y-4 text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
            <p>
              BeeSwax Honey was founded with a passion for bringing pure, natural
              honey to families everywhere. We work directly with local
              beekeepers to ensure every jar meets our high standards.
            </p>
            <p>
              Our honey comes from pesticide-free environments, ensuring the best
              quality and taste. We believe in supporting sustainable
              beekeeping practices that protect bee populations.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <span className="text-6xl block mb-4">🌿</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                100% Natural
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Pure honey with no additives or preservatives
              </p>
            </div>

            <div className="text-center p-8">
              <span className="text-6xl block mb-4">🐝</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Bee-Friendly
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Supporting sustainable beekeeping practices
              </p>
            </div>

            <div className="text-center p-8">
              <span className="text-6xl block mb-4">⭐</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Premium Quality
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Carefully tested for the highest standards
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Why Choose Us?
          </h2>
          <div className="space-y-6">
            {[
              {
                title: "Raw & Unfiltered",
                desc: "Minimally processed to keep all natural enzymes and nutrients",
              },
              {
                title: "Traceable Origin",
                desc: "Every jar traced back to the specific hive location",
              },
              {
                title: "Supporting Local",
                desc: "Partnering with small-scale beekeepers for fair prices",
              },
              {
                title: "Certified Organic",
                desc: "Pesticide-free, pure honey from certified sources",
              },
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <span className="text-3xl flex-shrink-0 text-orange-600">✓</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-yellow-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Try Our Honey?
          </h2>
          <p className="text-lg text-white mb-8">
            Browse our collection of premium organic honey
          </p>
          <Link
            href="/shop"
            className="inline-block bg-white text-orange-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition font-bold text-lg"
          >
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  );
}
