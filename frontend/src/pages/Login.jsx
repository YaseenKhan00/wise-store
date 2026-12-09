
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LockKeyhole, Mail } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      login(data.user, data.token)

      navigate(data.user?.role === 'admin' ? '/admin' : '/', {
        replace: true
      })
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#171717] flex items-center justify-center px-6 py-16 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 0.08, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute w-[500px] h-[500px] rounded-full border border-[#C5A15A]"
      />

      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-md bg-[#F5F0E6] p-8 md:p-12 shadow-2xl"
      >
        <div className="text-center mb-10">
          <motion.h1
            whileHover={{ scale: 1.08 }}
            className="font-serif text-5xl tracking-[6px] text-[#C5A15A] inline-block"
          >
            WISE
          </motion.h1>

          <p className="text-[10px] tracking-[6px] mt-2 text-gray-500">
            L U X U R Y
          </p>

          <div className="w-14 h-px bg-[#C5A15A] mx-auto mt-7" />

          <p className="text-xs tracking-[4px] mt-7 text-gray-600 uppercase">
            Welcome Back
          </p>

          <h2 className="font-serif text-3xl mt-3">
            Login To Your Account
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">
          <div>
            <label className="text-xs uppercase tracking-widest">
              Email Address
            </label>

            <div className="flex items-center border-b border-gray-300 mt-2 focus-within:border-[#C5A15A] transition">
              <Mail size={18} className="text-[#A17C3C]" />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full bg-transparent py-3 px-3 outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest">
              Password
            </label>

            <div className="flex items-center border-b border-gray-300 mt-2 focus-within:border-[#C5A15A] transition">
              <LockKeyhole size={18} className="text-[#A17C3C]" />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className="w-full bg-transparent py-3 px-3 outline-none text-sm"
              />
            </div>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-600 text-sm"
            >
              {error}
            </motion.p>
          )}

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="w-full bg-[#171717] text-white py-4 text-xs tracking-[4px] uppercase hover:bg-[#C5A15A] hover:text-black transition duration-500 disabled:opacity-50"
          >
            {loading ? 'Logging In...' : 'Login'}
          </motion.button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-9">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="text-[#A17C3C] font-semibold hover:underline"
          >
            Register Now
          </Link>
        </p>
      </motion.div>
    </main>
  )
}

export default Login
