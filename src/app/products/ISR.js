import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProducts, getProductBySlug } from '@/lib/db'
import { ShoppingCart, Package } from 'lucide-react'

export async function generateStaticParams() {
  const products = getProducts()
  return products.map(p => ({ slug: p.slug }))
}

export default async function ProductPage({ params }) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-6 text-center">
        <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold">⚡ ISR - Revalidates every 60 seconds</span>
      </div>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-gradient-to-br from-indigo-200 to-purple-300 rounded-2xl p-12 flex items-center justify-center">
          <ShoppingCart size={200} className="text-white" />
        </div>
        <div>
          <Link href="/" className="text-indigo-600 hover:underline mb-4 inline-block">← Back</Link>
          <h1 className="text-4xl font-black text-gray-800 mb-4">{product.name}</h1>
          <p className="text-3xl font-bold text-indigo-600 mb-6">${product.price}</p>
          <div className="flex gap-4 mb-6">
            <span className={`px-4 py-2 rounded-lg font-semibold ${product.inventory > 20 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              <Package className="inline mr-2" size={18} />
              {product.inventory} in stock
            </span>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <h2 className="text-xl font-bold mb-3">Description</h2>
            <p className="text-gray-700">{product.description}</p>
          </div>
          <button className="w-full bg-indigo-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-indigo-700">Add to Cart</button>
        </div>
      </div>
    </div>
  )
}

export const revalidate = 60