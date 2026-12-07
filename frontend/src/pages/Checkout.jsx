
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShieldCheck, Truck, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

function Checkout() {
  const navigate = useNavigate()
  const { cart, totalPrice, clearCart } = useCart()
  const { user } = useAuth()

  const [formData, setFormData] = useState({
    customerName: user?.name || '',
    phone: '',
    address: '',
    city: ''
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (cart.length === 0) {
      setError('Your cart is empty.')
      return
    }

    const token = localStorage.getItem('wise-token')

    if (!token) {
      navigate('/login')
      return
    }

    try {
      setLoading(true)

      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          items: cart.map((item) => ({
            product: item._id,
            quantity: item.quantity
          }))
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to place order.')
      }

      clearCart()
      alert('Your order has been placed successfully!')
      navigate('/')

    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#F5F0E6] flex flex-col items-center justify-center px-6">
        <ShoppingBag size={55} className="text-[#A17C3C] mb-5" />

        <h1 className="font-serif text-3xl">
          Your Cart Is Empty
        </h1>

        <p className="text-gray-500 mt-3">
          Add some products before checkout.
        </p>

        <Link
          to="/shop"
          className="bg-[#171717] text-white px-8 py-4 mt-7 text-xs tracking-widest uppercase"
        >
          Explore Collection
        </Link>
      </main>
    )
  }

  return (
    <main className="bg-[#F5F0E6] min-h-screen py-16 px-6">

      <div className="max-w-[1200px] mx-auto">

        <div className="text-center mb-14">
          <p className="text-[#A17C3C] text-xs tracking-[5px] uppercase">
            WISE LUXURY
          </p>

          <h1 className="font-serif text-4xl md:text-5xl mt-4">
            Secure Checkout
          </h1>

          <p className="text-gray-500 text-sm mt-4">
            Complete your details to place your order.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 bg-white p-7 md:p-10 shadow-sm"
          >

            <h2 className="font-serif text-2xl mb-8">
              Delivery Information
            </h2>

            <div className="space-y-6">

              <div>
                <label className="text-xs uppercase tracking-widest">
                  Full Name
                </label>

                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 p-4 mt-2 outline-none focus:border-[#C5A15A]"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  pattern="[0-9+ -]{10,20}"
                  className="w-full border border-gray-300 p-4 mt-2 outline-none focus:border-[#C5A15A]"
                  placeholder="03XXXXXXXXX"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest">
                  Delivery Address
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full border border-gray-300 p-4 mt-2 outline-none focus:border-[#C5A15A] resize-none"
                  placeholder="House number, street, area..."
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 p-4 mt-2 outline-none focus:border-[#C5A15A]"
                  placeholder="Enter your city"
                />
              </div>

            </div>

            <div className="border border-[#C5A15A] bg-[#F5F0E6] p-5 mt-9">
              <div className="flex items-center gap-3">
                <Truck className="text-[#A17C3C]" />

                <div>
                  <h3 className="font-medium">
                    Cash on Delivery
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    Pay when your order arrives.
                  </p>
                </div>
              </div>
            </div>

            {error && (
              <p className="text-red-600 text-sm mt-5">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#171717] text-white py-5 mt-8 text-xs tracking-[3px] uppercase hover:bg-[#A17C3C] transition duration-300 disabled:opacity-50"
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>

            <div className="flex items-center justify-center gap-2 text-gray-500 mt-5">
              <ShieldCheck size={17} />

              <p className="text-xs">
                Your order information is securely submitted.
              </p>
            </div>

          </motion.form>

          <div className="bg-[#171717] text-white p-7 md:p-9 h-fit">

            <h2 className="font-serif text-2xl mb-8">
              Order Summary
            </h2>

            <div className="space-y-6">
              {cart.map((item) => (
                <div key={item._id} className="flex gap-4">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-20 object-cover"
                  />

                  <div className="flex-1">
                    <h3 className="text-sm">
                      {item.name}
                    </h3>

                    <p className="text-gray-400 text-xs mt-2">
                      Quantity: {item.quantity}
                    </p>

                    <p className="text-[#C5A15A] text-sm mt-2">
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>

                </div>
              ))}
            </div>

            <div className="border-t border-white/20 mt-8 pt-6 flex justify-between">
              <span className="text-gray-400 text-sm">
                Total Amount
              </span>

              <span className="text-[#C5A15A] text-xl">
                Rs. {totalPrice.toLocaleString()}
              </span>
            </div>

            <p className="text-gray-400 text-xs mt-5">
              Payment Method: Cash on Delivery
            </p>

          </div>

        </div>
      </div>
    </main>
  )
}

export default Checkout
