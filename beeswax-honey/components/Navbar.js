'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useAuth } from '@/contexts/AuthContext'
import LoginModal from './LoginModal'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const { user, logout } = useAuth()

  return (
    <>
      <nav className="bg-[#f5e5d6] dark:bg-gray-900 sticky top-0 z-50 border-b border-orange-200 dark:border-gray-700 transition-colors">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-orange-600 flex items-center justify-center rounded-lg relative overflow-hidden">
                <Image 
                  src="/images/logo.png" 
                  alt="Beeswax Logo" 
                  width={48} 
                  height={48}
                  className="object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <span className="text-2xl font-bold text-orange-700 dark:text-orange-400">BEESWAX</span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-orange-600 dark:text-orange-400 font-medium hover:text-orange-700 dark:hover:text-orange-300">
                HOME
              </Link>
              <div className="relative group">
  <button className="text-gray-700 dark:text-gray-300 font-medium hover:text-orange-600">
    SHOP ▾
  </button>
  <div className="absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
    <Link href="/shop" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-orange-500 dark:hover:bg-gray-700">
      All Products
    </Link>
    <Link href="/shop?category=Eucalyptus Honey" className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-orange-500 dark:hover:bg-gray-700">
      Eucalyptus Honey
    </Link>
    <Link href="/shop?category=Lychee Honey" className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-orange-500 dark:hover:bg-gray-700">
      Lychee Honey
    </Link>
    <Link href="/shop?category=Sunflower Honey" className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-orange-500 dark:hover:bg-gray-700">
      Sunflower Honey
    </Link>
    <Link href="/shop?category=Rapeseed Honey" className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-orange-500 dark:hover:bg-gray-700">
     Rapeseed Honey
    </Link>
  </div>
</div>
              <div className="relative group">
                <button className="text-gray-700 dark:text-gray-300 font-medium hover:text-orange-600 dark:hover:text-orange-400">
                  PAGES ▾
                </button>
              </div>
              <Link href="/blog" className="text-gray-700 dark:text-gray-300 font-medium hover:text-orange-600 dark:hover:text-orange-400">
                BLOG
              </Link>
              <Link href="/contact" className="text-gray-700 dark:text-gray-300 font-medium hover:text-orange-600 dark:hover:text-orange-400">
                CONTACT
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-6">
              {/* Dark Mode Toggle */}
              <ThemeToggle />

              <button className="text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 relative">
                <i className="far fa-heart text-xl"></i>
                <span className="absolute -top-2 -right-2 bg-gray-800 dark:bg-gray-700 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">0</span>
              </button>
              <button className="text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400">
                <i className="fas fa-magnifying-glass text-xl"></i>
              </button>
              <button className="text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 relative">
                <i className="fas fa-shopping-cart text-xl"></i>
                <span className="absolute -top-2 -right-2 bg-gray-800 dark:bg-gray-700 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">0</span>
              </button>

              {user ? (
                <div className="relative group">
                  <button className="text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 flex items-center gap-2">
                    <i className="fas fa-user text-xl"></i>
                    <span className="text-sm font-medium">{user.name}</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <button
                      onClick={logout}
                      className="block w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-gray-700"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 transition text-sm font-semibold"
                >
                  LOGIN
                </button>
              )}
            </div>

            <button 
              className="md:hidden text-2xl text-gray-700 dark:text-gray-300"
              onClick={() => setIsOpen(!isOpen)}
            >
              <i className="fas fa-bars"></i>
            </button>
          </div>

          {isOpen && (
            <div className="md:hidden pb-4 space-y-3">
              <Link href="/" className="block text-orange-600 dark:text-orange-400 font-medium">HOME</Link>
              <Link href="/shop" className="block text-gray-700 dark:text-gray-300">SHOP</Link>
              <Link href="/pages" className="block text-gray-700 dark:text-gray-300">PAGES</Link>
              <Link href="/blog" className="block text-gray-700 dark:text-gray-300">BLOG</Link>
              <Link href="/contact" className="block text-gray-700 dark:text-gray-300">CONTACT</Link>
              <div className="pt-2">
                <ThemeToggle />
              </div>
              {user ? (
                <button onClick={logout} className="block text-gray-700 dark:text-gray-300 w-full text-left">
                  Logout
                </button>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="block text-gray-700 dark:text-gray-300 w-full text-left"
                >
                  Login
                </button>
              )}
            </div>
          )}
        </div>
      </nav>

      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </>
  )
}