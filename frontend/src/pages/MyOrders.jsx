
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Package, Clock, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'

function MyOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('wise-token')

        const response = await fetch(
          'http://localhost:5000/api/orders/my-orders',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load orders.')
        }

        setOrders(data.orders || [])
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  const getStatusStyle = (status) => {
    const styles = {
      Pending: 'bg-yellow-100 text-yellow-700',
      Confirmed: 'bg-blue-100 text-blue-700',
      Shipped: 'bg-purple-100 text-purple-700',
      Delivered: 'bg-green-100 text-green-700',
      Cancelled: 'bg-red-100 text-red-700'
    }

    return styles[status] || 'bg-gray-100 text-gray-700'
  }

  return (
    <main className="bg-[#F5F0E6] min-h-screen">

      <section className="bg-[#171717] text-white text-center py-20">
        <p className="text-[#C5A15A] text-xs tracking-[5px] uppercase">
          Your Account
        </p>

        <h1 className="font-serif text-5xl mt-5">
          My Orders
        </h1>

        <p className="text-gray-400 mt-4 text-sm">
          Track and manage your purchases.
        </p>
      </section>

      <section className="max-w-[1100px] mx-auto px-6 py-16">

        {loading ? (
          <p className="text-center py-20 text-gray-500">
            Loading your orders...
          </p>
        ) : error ? (
          <p className="text-center py-20 text-red-600">
            {error}
          </p>
        ) : orders.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag size={55} className="mx-auto text-[#A17C3C]" />

            <h2 className="font-serif text-3xl mt-6">
              No Orders Yet
            </h2>

            <p className="text-gray-500 mt-3">
              Your orders will appear here.
            </p>

            <Link
              to="/shop"
              className="inline-block bg-[#171717] text-white px-9 py-4 mt-8 text-xs tracking-[3px] uppercase"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="space-y-7">

            {orders.map((order, index) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 md:p-8 shadow-sm"
              >

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6">

                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest">
                      Order ID
                    </p>

                    <p className="text-sm font-medium mt-2 break-all">
                      {order._id}
                    </p>
                  </div>

                  <span className={`px-4 py-2 text-xs font-medium w-fit ${getStatusStyle(order.status)}`}>
                    {order.status}
                  </span>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-b">

                  <div>
                    <p className="text-xs text-gray-500">Order Date</p>
                    <p className="mt-2 text-sm">
                      {new Date(order.createdAt).toLocaleDateString('en-PK')}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Payment Method</p>
                    <p className="mt-2 text-sm">
                      {order.paymentMethod}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Total Amount</p>
                    <p className="mt-2 text-lg font-semibold text-[#A17C3C]">
                      Rs. {Number(order.totalAmount).toLocaleString('en-PK')}
                    </p>
                  </div>

                </div>

                <div className="py-6 space-y-5">

                  <h3 className="font-serif text-xl">
                    Ordered Products
                  </h3>

                  {order.items.map((item, itemIndex) => (
                    <div
                      key={item._id || itemIndex}
                      className="flex items-center gap-4"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-20 object-cover bg-gray-100"
                      />

                      <div className="flex-1">
                        <h4 className="text-sm font-medium">
                          {item.name}
                        </h4>

                        <p className="text-xs text-gray-500 mt-2">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="text-sm font-medium">
                        Rs. {(item.price * item.quantity).toLocaleString('en-PK')}
                      </p>
                    </div>
                  ))}

                </div>

                <div className="border-t pt-5 flex items-center gap-2 text-gray-500">
                  <Package size={17} />
                  <span className="text-xs">
                    Your order status: {order.status}
                  </span>
                </div>

              </motion.div>
            ))}

          </div>
        )}

      </section>
    </main>
  )
}

export default MyOrders
