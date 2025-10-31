'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, ShoppingCart } from 'lucide-react'

export default function HomePage() {
  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
  }, [])

  const filteredProducts = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchCat = category === 'all' || p.category === category
    return matchSearch && matchCat
  })

  const categories = ['all', ...new Set(products.map(p => p.category))]

  if (loading) return <div className="flex justify-center items-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div></div>

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black text-gray-800 mb-4">Product Catalog</h1>
        <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">⚡ SSG - Static Site Generation</span>
      </div>

      <div className="mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
          <input type="text" placeholder="Search products..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none" />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)} className={`px-4 py-2 rounded-lg font-semibold ${category === cat ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'}`}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <Link key={product.id} href={`/products/${product.slug}`} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="h-48 bg-gradient-to-br from-indigo-200 to-purple-300 flex items-center justify-center">
              <ShoppingCart size={64} className="text-white" />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg text-gray-800 mb-2">{product.name}</h3>
              <p className="text-gray-600 text-sm mb-3">{product.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-black text-indigo-600">${product.price}</span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${product.inventory > 20 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {product.inventory} in stock
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}