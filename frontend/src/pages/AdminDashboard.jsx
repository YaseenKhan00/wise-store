
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ShoppingBag,
  Package,
  Users,
  TrendingUp,
  UserRound,
  Mail
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function AdminDashboard() {
  const navigate = useNavigate()

  const [stats, setStats] = useState({
    totalOrders: 0,
    totalProducts: 0,
    totalCustomers: 0,
    totalSales: 0
  })

  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingOrder, setUpdatingOrder] = useState('')
  const [message, setMessage] = useState('')

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem('wise-token')

      const response = await fetch(
        'http://localhost:5000/api/admin/stats',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load dashboard.')
      }

      setStats(data.stats)
      setRecentOrders(data.recentOrders || [])
      setError('')
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboard()
  }, [])

  const updateStatus = async (orderId, status) => {
    try {
      setUpdatingOrder(orderId)
      setMessage('')

      const token = localStorage.getItem('wise-token')

      const response = await fetch(
        `http://localhost:5000/api/admin/orders/${orderId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Status update failed.')
      }

      setRecentOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? { ...order, status: data.order.status }
            : order
        )
      )

      setMessage('Order status updated successfully!')
    } catch (error) {
      setMessage(error.message)
    } finally {
      setUpdatingOrder('')
    }
  }

  const cards = [
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: ShoppingBag
    },
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: Package
    },
    {
      title: 'Total Customers',
      value: stats.totalCustomers,
      icon: Users
    },
    {
      title: 'Total Sales',
      value: `Rs. ${Number(stats.totalSales).toLocaleString('en-PK')}`,
      icon: TrendingUp
    }
  ]

  return (
    <main className="min-h-screen bg-[#F5F0E6] px-6 py-14">
      <div className="max-w-[1300px] mx-auto">

        <div className="mb-12">
          <p className="text-[#A17C3C] text-xs tracking-[5px] uppercase">
            WISE STORE MANAGEMENT
          </p>

          <h1 className="font-serif text-4xl md:text-5xl mt-4">
            Admin Dashboard
          </h1>

          <p className="text-gray-500 mt-3">
            Manage your store and monitor business performance.
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            <button
              onClick={() => navigate('/admin/users')}
              className="flex items-center gap-2 bg-[#171717] text-white px-6 py-3 hover:bg-[#A17C3C] transition"
            >
              <UserRound size={18} />
              Manage Users
            </button>

            <button
              onClick={() => navigate('/admin/messages')}
              className="flex items-center gap-2 bg-[#A17C3C] text-white px-6 py-3 hover:bg-[#171717] transition"
            >
              <Mail size={18} />
              Contact Messages
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-center py-20">Loading dashboard...</p>
        ) : error ? (
          <p className="text-center py-20 text-red-600">{error}</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
              {cards.map((card, index) => {
                const Icon = card.icon

                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white p-7 shadow-sm"
                  >
                    <div className="flex justify-between items-center">
                      <p className="text-gray-500 text-sm">
                        {card.title}
                      </p>

                      <Icon className="text-[#A17C3C]" size={24} />
                    </div>

                    <h2 className="font-serif text-2xl mt-6 break-words">
                      {card.value}
                    </h2>
                  </motion.div>
                )
              })}
            </div>

            <div className="bg-white mt-12 p-6 md:p-9 shadow-sm">
              <h2 className="font-serif text-2xl mb-7">
                Recent Orders
              </h2>

              {message && (
                <p className="mb-5 text-sm text-[#A17C3C]">
                  {message}
                </p>
              )}

              {recentOrders.length === 0 ? (
                <p className="text-gray-500">No orders found.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left min-w-[850px]">
                    <thead>
                      <tr className="border-b text-xs uppercase tracking-widest text-gray-500">
                        <th className="py-4">Order ID</th>
                        <th className="py-4">Customer</th>
                        <th className="py-4">Amount</th>
                        <th className="py-4">Status</th>
                        <th className="py-4">Update Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order._id} className="border-b last:border-0">
                          <td className="py-5 text-sm">
                            {order._id.slice(-8)}
                          </td>

                          <td className="py-5 text-sm">
                            {order.customerName}
                          </td>

                          <td className="py-5 text-sm font-medium">
                            Rs. {Number(order.totalAmount).toLocaleString('en-PK')}
                          </td>

                          <td className="py-5">
                            <span className="bg-yellow-100 text-yellow-700 px-3 py-2 text-xs">
                              {order.status}
                            </span>
                          </td>

                          <td className="py-5">
                            <select
                              value={order.status}
                              disabled={updatingOrder === order._id}
                              onChange={(e) =>
                                updateStatus(order._id, e.target.value)
                              }
                              className="border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#A17C3C] disabled:opacity-50"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>

                            {updatingOrder === order._id && (
                              <p className="text-xs text-gray-500 mt-2">
                                Updating...
                              </p>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  )
}

export default AdminDashboard
