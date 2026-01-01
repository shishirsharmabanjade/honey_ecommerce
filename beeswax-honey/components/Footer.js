export default function Footer() {
  return (
    <footer className="relative bg-[#f5e6d8] py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Information Section */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-800">INFORMATION</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="hover:text-orange-600 cursor-pointer transition">Help</li>
              <li className="hover:text-orange-600 cursor-pointer transition">Order Status</li>
              <li className="hover:text-orange-600 cursor-pointer transition">Delivery Choices</li>
              <li className="hover:text-orange-600 cursor-pointer transition">Payment Options</li>
              <li className="hover:text-orange-600 cursor-pointer transition">Returns</li>
              <li className="hover:text-orange-600 cursor-pointer transition">Price Promise</li>
            </ul>
          </div>

          {/* Contact Us Section */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-800">CONTACT US</h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-2">
                <span className="text-orange-600">📍</span>
                <p className="text-gray-700 text-sm">
                  No: 58 A, East Madison Street,<br />
                  Baltimore, MD, USA 4508
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-orange-600">📞</span>
                <p className="text-gray-700">(+0000) 123-456-789</p>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-orange-600">✉️</span>
                <p className="text-gray-700">info@example.com</p>
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="flex gap-4 mt-6">
              <button className="w-10 h-10 rounded-full border-2 border-orange-400 flex items-center justify-center hover:bg-orange-400 hover:text-white transition">
                <i className="fab fa-facebook-f"></i>
              </button>
              <button className="w-10 h-10 rounded-full border-2 border-orange-400 flex items-center justify-center hover:bg-orange-400 hover:text-white transition">
                <i className="fab fa-pinterest-p"></i>
              </button>
              <button className="w-10 h-10 rounded-full border-2 border-orange-400 flex items-center justify-center hover:bg-orange-400 hover:text-white transition">
                <i className="fab fa-instagram"></i>
              </button>
              <button className="w-10 h-10 rounded-full border-2 border-orange-400 flex items-center justify-center hover:bg-orange-400 hover:text-white transition">
                <i className="fab fa-linkedin-in"></i>
              </button>
            </div>
          </div>

          {/* Newsletter Section */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-800">NEWSLETTER</h3>
            <div className="flex mb-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-l-lg border border-gray-300 focus:outline-none focus:border-orange-500"
              />
              <button className="bg-orange-600 text-white px-6 py-3 rounded-r-lg font-semibold hover:bg-orange-700 transition">
                SUBSCRIBE
              </button>
            </div>
            <p className="text-gray-700 text-sm">
              Sign up with your email address to receive news and updates
            </p>
          </div>
        </div>
      </div>

      {/* Cookie Notice */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-300 py-4 px-4 flex items-center justify-center gap-4 z-50">
        <p className="text-gray-700 text-sm">
          Please click Accept Cookies to continue to use the site.
        </p>
        <button className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition flex items-center gap-2">
          ACCEPT ✓
        </button>
        <button className="bg-gray-200 text-gray-700 px-6 py-2 rounded hover:bg-gray-300 transition">
          DECLINE
        </button>
      </div>
    </footer>
  )
}