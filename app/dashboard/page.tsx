'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Order } from '@/lib/supabase'

const STATUS_COLORS: Record<string, string> = {
  new: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  confirmed: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  shipped: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  delivered: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  cancelled: 'bg-red-500/20 text-red-300 border-red-500/30',
}

const STATUS_OPTIONS = ['new', 'confirmed', 'shipped', 'delivered', 'cancelled']

export default function DashboardPage() {
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const fetchOrders = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (filterStatus !== 'all') params.set('status', filterStatus)
      const res = await fetch(`/api/dashboard/orders?${params}`, {
        headers: { 'x-dashboard-password': password },
      })
      if (res.ok) {
        const data = await res.json()
        setOrders(data.orders || [])
      }
    } finally {
      setLoading(false)
    }
  }, [filterStatus, password])

  useEffect(() => {
    if (authed) fetchOrders()
  }, [authed, fetchOrders])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch('/api/dashboard/orders', {
      headers: { 'x-dashboard-password': password },
    })
    if (res.ok) {
      setAuthed(true)
      setAuthError('')
    } else {
      setAuthError('Invalid password')
    }
  }

  const updateStatus = async (id: string, status: string) => {
    setUpdatingId(id)
    try {
      await fetch(`/api/dashboard/orders/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-dashboard-password': password,
        },
        body: JSON.stringify({ status }),
      })
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status: status as Order['status'] } : o))
    } finally {
      setUpdatingId(null)
    }
  }

  // Stats
  const totalOrders = orders.length
  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total_price), 0)
  const byStatus = STATUS_OPTIONS.reduce((acc, s) => {
    acc[s] = orders.filter(o => o.status === s).length
    return acc
  }, {} as Record<string, number>)

  if (!authed) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="bg-slate-800 rounded-2xl p-8 w-full max-w-sm border border-slate-700 shadow-2xl">
          <h1 className="text-2xl font-bold text-white mb-6 text-center">Dashboard Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-400"
              autoFocus
            />
            {authError && <p className="text-red-400 text-sm">{authError}</p>}
            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-2 rounded-lg transition-colors"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <header className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">Orders Dashboard</h1>
        <button
          onClick={() => { setAuthed(false); setPassword('') }}
          className="text-slate-400 hover:text-white text-sm"
        >
          Logout
        </button>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
            <div className="text-slate-400 text-sm">Total Orders</div>
            <div className="text-3xl font-bold text-white">{totalOrders}</div>
          </div>
          <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
            <div className="text-slate-400 text-sm">Total Revenue</div>
            <div className="text-3xl font-bold text-emerald-400">{totalRevenue.toFixed(0)} RON</div>
          </div>
          <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
            <div className="text-slate-400 text-sm">New Orders</div>
            <div className="text-3xl font-bold text-blue-400">{byStatus.new || 0}</div>
          </div>
          <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
            <div className="text-slate-400 text-sm">Delivered</div>
            <div className="text-3xl font-bold text-emerald-400">{byStatus.delivered || 0}</div>
          </div>
        </div>

        {/* Status breakdown */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1 rounded-full text-sm border transition-colors ${filterStatus === 'all' ? 'bg-white text-slate-900 border-white' : 'border-slate-600 text-slate-400 hover:border-slate-400'}`}
          >
            All ({totalOrders})
          </button>
          {STATUS_OPTIONS.map(s => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1 rounded-full text-sm border transition-colors capitalize ${filterStatus === s ? 'bg-white text-slate-900 border-white' : 'border-slate-600 text-slate-400 hover:border-slate-400'}`}
            >
              {s} ({byStatus[s] || 0})
            </button>
          ))}
          <button
            onClick={fetchOrders}
            className="ml-auto px-3 py-1 rounded-full text-sm border border-slate-600 text-slate-400 hover:border-slate-400"
          >
            ↻ Refresh
          </button>
        </div>

        {/* Orders table */}
        {loading ? (
          <div className="text-center py-16 text-slate-400">Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-16 text-slate-400">No orders found</div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-700">
            <table className="w-full text-sm">
              <thead className="bg-slate-800 text-slate-400 text-left">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Address</th>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Qty</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {orders.map(order => (
                  <tr key={order.id} className="bg-slate-900 hover:bg-slate-800/50 transition-colors">
                    <td className="px-4 py-3 text-slate-400 whitespace-nowrap">
                      {new Date(order.created_at).toLocaleDateString('ro-RO')}
                    </td>
                    <td className="px-4 py-3 font-medium">{order.name}</td>
                    <td className="px-4 py-3 text-slate-300">{order.phone}</td>
                    <td className="px-4 py-3 text-slate-300 max-w-xs">
                      <div>{order.address}</div>
                      <div className="text-slate-500 text-xs">{order.city}, {order.county}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-300">{order.product_name}</td>
                    <td className="px-4 py-3 text-center">{order.quantity}</td>
                    <td className="px-4 py-3 font-semibold text-emerald-400 whitespace-nowrap">
                      {Number(order.total_price).toFixed(2)} RON
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={order.status}
                        onChange={e => updateStatus(order.id, e.target.value)}
                        disabled={updatingId === order.id}
                        className={`text-xs px-2 py-1 rounded-full border bg-transparent cursor-pointer ${STATUS_COLORS[order.status]} disabled:opacity-50`}
                      >
                        {STATUS_OPTIONS.map(s => (
                          <option key={s} value={s} className="bg-slate-800 text-white capitalize">{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
