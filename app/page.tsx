'use client'

import { useState } from 'react'

type ProductConfig = {
  name: string
  slug: string
  description: string
  price: number
  image?: string
}

const PRODUCT: ProductConfig = {
  name: 'Amazing Product',
  slug: 'amazing-product',
  description: 'This is an amazing product that will change your life. Order now and get it delivered to your door.',
  price: 99.99,
}

export default function HomePage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    county: '',
    quantity: 1,
    notes: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const totalPrice = form.quantity * PRODUCT.price

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_name: PRODUCT.name,
          product_slug: PRODUCT.slug,
          price: PRODUCT.price,
          total_price: totalPrice,
          ...form,
        }),
      })

      const data = await res.json()

      if (res.ok) {
        setStatus('success')
        setMessage('Your order has been placed successfully! We will contact you shortly.')
        setForm({ name: '', phone: '', address: '', city: '', county: '', quantity: 1, notes: '' })
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setMessage('Network error. Please try again.')
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      {/* Hero */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-bold mb-4">{PRODUCT.name}</h1>
        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">{PRODUCT.description}</p>
        <div className="text-4xl font-bold text-emerald-400 mb-2">{PRODUCT.price.toFixed(2)} RON</div>
        <p className="text-slate-400">Free delivery nationwide</p>
      </section>

      {/* Order Form */}
      <section className="container mx-auto px-4 pb-16 max-w-xl">
        <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-700">
          <h2 className="text-2xl font-bold mb-6 text-center">Order Now</h2>

          {status === 'success' ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">✅</div>
              <p className="text-emerald-400 text-lg font-semibold">{message}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Phone *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
                  placeholder="07xx xxx xxx"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Address *</label>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={e => setForm({ ...form, address: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
                  placeholder="Street, number, apartment"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={e => setForm({ ...form, city: e.target.value })}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
                    placeholder="City"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">County *</label>
                  <input
                    type="text"
                    required
                    value={form.county}
                    onChange={e => setForm({ ...form, county: e.target.value })}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
                    placeholder="County"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Quantity</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={form.quantity}
                  onChange={e => setForm({ ...form, quantity: parseInt(e.target.value) || 1 })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Notes (optional)</label>
                <textarea
                  value={form.notes}
                  onChange={e => setForm({ ...form, notes: e.target.value })}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
                  rows={2}
                  placeholder="Any special instructions..."
                />
              </div>

              <div className="bg-slate-700 rounded-lg p-4 flex justify-between items-center">
                <span className="text-slate-300">Total:</span>
                <span className="text-2xl font-bold text-emerald-400">{totalPrice.toFixed(2)} RON</span>
              </div>

              {status === 'error' && (
                <p className="text-red-400 text-sm">{message}</p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-600 text-white font-bold py-3 rounded-lg transition-colors text-lg"
              >
                {status === 'loading' ? 'Placing Order...' : 'Place Order'}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
