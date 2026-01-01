export default function PromoSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-[#FFF5EB] to-[#FED7AA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* Decorative Bees and Honey */}
       
        <p className="italic text-gray-600 mb-4">BUY PURIFIED PRODUCTS AND SAVE 6%</p>
        <h2 className="text-5xl md:text-6xl font-bold text-orange-700 mb-6">
          GRAB IT AND SAVE 40%
        </h2>
        <p className="text-gray-700 text-lg mb-8 max-w-2xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
          tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <button className="bg-orange-700 text-white px-8 py-3 rounded hover:bg-orange-800 transition font-semibold">
          VIEW MORE
        </button>
      </div>
    </section>
  )
}
