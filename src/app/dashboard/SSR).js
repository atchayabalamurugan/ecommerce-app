import { getProducts, getInventoryStats } from '@/lib/db'
import { Package, AlertTriangle, DollarSign } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const products = getProducts()
  const stats = getInventoryStats()
  const lowStock = products.filter(p => p.inventory < 10)

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-black text-gray-800">Inventory Dashboard</h1>
        <span className="mt-4 inline-block px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold">⚡ SSR - Server-Side Rendering</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <Package className="text-indigo-600 mb-4" size={40} />
          <p className="text-3xl font-black">{stats.totalProducts}</p>
          <p className="text-gray-600">Total Products</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <AlertTriangle className="text-yellow-600 mb-4" size={40} />
          <p className="text-3xl font-black">{stats.lowStock}</p>
          <p className="text-gray-600">Low Stock</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <DollarSign className="text-green-600 mb-4" size={40} />
          <p className="text-3xl font-black">${stats.totalValue.toFixed(2)}</p>
          <p className="text-gray-600">Total Value</p>
        </div>
      </div>

      {lowStock.length > 0 && (
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-yellow-800 mb-4">Low Stock Alert</h2>
          <div className="space-y-4">
            {lowStock.map(p => (
              <div key={p.id} className="bg-white p-4 rounded-lg flex justify-between">
                <div>
                  <h3 className="font-bold">{p.name}</h3>
                  <p className="text-sm text-gray-600">{p.category}</p>
                </div>
                <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg font-bold">{p.inventory} left</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
