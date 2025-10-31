'use client'
import { useState, useEffect } from 'react'
import { Plus, Edit2, Save, X } from 'lucide-react'

export default function AdminPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)
  const [showAdd, setShowAdd] = useState(false)
  const [apiKey, setApiKey] = useState('')
  const [form, setForm] = useState({ name: '', slug: '', description: '', price: '', category: '', inventory: '' })

  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then(d => { setProducts(d); setLoading(false) })
  }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey },
      body: JSON.stringify({ ...form, price: parseFloat(form.price), inventory: parseInt(form.inventory) })
    })
    if (res.ok) {
      alert('Product added!')
      setShowAdd(false)
      setForm({ name: '', slug: '', description: '', price: '', category: '', inventory: '' })
      fetch('/api/products').then(r => r.json()).then(setProducts)
    } else {
      alert('Error: ' + (await res.json()).error)
    }
  }

  const handleUpdate = async (id) => {
    const p = products.find(pr => pr.id === id)
    const res = await fetch(`/api/products/update/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey },
      body: JSON.stringify(p)
    })
    if (res.ok) {
      alert('Updated!')
      setEditingId(null)
      fetch('/api/products').then(r => r.json()).then(setProducts)
    } else {
      alert('Error')
    }
  }

  if (loading) return <div className="flex justify-center items-center min-h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div></div>

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-black text-gray-800">Admin Panel</h1>
        <span className="mt-4 inline-block px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-semibold">⚡ CSR - Client-Side Rendering</span>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <label className="block text-sm font-bold mb-2">API Key</label>
        <input type="password" value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="admin-secret-key-123" className="w-full px-4 py-3 border-2 rounded-lg" />
      </div>

      <button onClick={() => setShowAdd(!showAdd)} className="mb-8 flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700">
        {showAdd ? <X size={20} /> : <Plus size={20} />}
        {showAdd ? 'Cancel' : 'Add Product'}
      </button>

      {showAdd && (
        <form onSubmit={handleAdd} className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">Add New Product</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input type="text" placeholder="Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required className="px-4 py-2 border-2 rounded-lg" />
            <input type="text" placeholder="Slug" value={form.slug} onChange={(e) => setForm({...form, slug: e.target.value})} required className="px-4 py-2 border-2 rounded-lg" />
            <input type="text" placeholder="Description" value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} required className="md:col-span-2 px-4 py-2 border-2 rounded-lg" />
            <input type="number" step="0.01" placeholder="Price" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} required className="px-4 py-2 border-2 rounded-lg" />
            <input type="text" placeholder="Category" value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} required className="px-4 py-2 border-2 rounded-lg" />
            <input type="number" placeholder="Inventory" value={form.inventory} onChange={(e) => setForm({...form, inventory: e.target.value})} required className="px-4 py-2 border-2 rounded-lg" />
          </div>
          <button type="submit" className="mt-6 px-6 py-3 bg-green-600 text-white rounded-lg font-bold">Create</button>
        </form>
      )}

      <div className="space-y-4">
        {products.map(p => (
          <div key={p.id} className="bg-white rounded-xl shadow-lg p-6">
            {editingId === p.id ? (
              <div className="grid md:grid-cols-4 gap-4">
                <input value={p.name} onChange={(e) => setProducts(products.map(pr => pr.id === p.id ? {...pr, name: e.target.value} : pr))} className="px-3 py-2 border-2 rounded-lg" />
                <input type="number" value={p.price} onChange={(e) => setProducts(products.map(pr => pr.id === p.id ? {...pr, price: parseFloat(e.target.value)} : pr))} className="px-3 py-2 border-2 rounded-lg" />
                <input type="number" value={p.inventory} onChange={(e) => setProducts(products.map(pr => pr.id === p.id ? {...pr, inventory: parseInt(e.target.value)} : pr))} className="px-3 py-2 border-2 rounded-lg" />
                <div className="flex gap-2">
                  <button onClick={() => handleUpdate(p.id)} className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-bold"><Save size={18} /></button>
                  <button onClick={() => setEditingId(null)} className="px-4 py-2 bg-gray-300 rounded-lg"><X size={18} /></button>
                </div>
              </div>
            ) : (
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold">{p.name}</h3>
                  <p className="text-gray-600">{p.category} - ${p.price} - Stock: {p.inventory}</p>
                </div>
                <button onClick={() => setEditingId(p.id)} className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-bold flex items-center gap-2">
                  <Edit2 size={18} /> Edit
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}