import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '../components/Footer'
import { AuthProvider } from '@/contexts/AuthContext'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'Honey Store - Pure & Natural',
  description: 'Premium organic honey products',
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body>
        <AuthProvider>
          <Navbar />
          {children}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  )
}