import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'E-Commerce Product Catalog',
  description: 'Next.js E-Commerce Application',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <nav className="bg-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="text-2xl font-bold text-indigo-600">
                🛍️ E-Shop
              </Link>
              <div className="flex gap-6">
                <Link href="/" className="text-gray-700 hover:text-indigo-600">Home</Link>
                <Link href="/dashboard" className="text-gray-700 hover:text-indigo-600">Dashboard</Link>
                <Link href="/admin" className="text-gray-700 hover:text-indigo-600">Admin</Link>
                <Link href="/recommendations" className="text-gray-700 hover:text-indigo-600">Recommendations</Link>
              </div>
            </div>
          </div>
        </nav>
        <main className="min-h-screen">{children}</main>
        <footer className="bg-gray-800 text-white py-8 mt-20 text-center">
          <p>© 2024 E-Commerce App - Built with Next.js 14</p>
        </footer>
      </body>
    </html>
  )
}