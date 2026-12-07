
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Heart, Menu, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const { totalItems } = useCart()
  const { wishlist } = useWishlist()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ]

  const linkStyle = ({ isActive }) =>
    `text-xs tracking-widest uppercase transition duration-300 ${
      isActive ? 'text-[#C5A15A]' : 'text-gray-300 hover:text-[#C5A15A]'
    }`

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    navigate('/login', { replace: true })
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="bg-[#111111] text-white border-b border-[#C5A15A]/30 relative z-50"
    >

      <div className="gold-shine text-black text-center py-2 text-[10px] tracking-[3px] uppercase">
        An Expression of Timeless Luxury
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        <div className="min-h-24 flex items-center justify-between gap-4">

          <motion.button
            whileTap={{ scale: 0.9 }}
            className="lg:hidden text-[#C5A15A]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </motion.button>

          <Link to="/" className="text-center">
            <motion.h1
              whileHover={{ scale: 1.08 }}
              className="text-2xl md:text-3xl font-serif tracking-[5px] text-[#C5A15A]"
            >
              WISE
            </motion.h1>

            <p className="text-[9px] tracking-[6px] text-gray-300 mt-1">
              L U X U R Y
            </p>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={linkStyle}
              >
                {({ isActive }) => (
                  <span className="relative py-2">
                    {link.name}
                    <motion.span
                      initial={false}
                      animate={{ scaleX: isActive ? 1 : 0 }}
                      className="absolute left-0 -bottom-1 w-full h-px bg-[#C5A15A] origin-left"
                    />
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-5 flex-wrap justify-end">

            <span className="hidden xl:block text-xs text-[#C5A15A]">
              Welcome, {user?.name}
            </span>

            <motion.div whileHover={{ y: -2 }}>
              <Link
                to="/wishlist"
                className="flex items-center gap-2 text-xs tracking-widest uppercase hover:text-[#C5A15A] transition"
              >
                <Heart size={17} />
                <span className="hidden sm:inline">Wishlist</span>
                <span>({wishlist.length})</span>
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -2 }}>
              <Link
                to="/cart"
                className="flex items-center gap-2 text-xs tracking-widest uppercase hover:text-[#C5A15A] transition"
              >
                <ShoppingBag size={17} />
                <span className="hidden sm:inline">Bag</span>
                <motion.span
                  key={totalItems}
                  initial={{ scale: 1.5 }}
                  animate={{ scale: 1 }}
                >
                  ({totalItems})
                </motion.span>
              </Link>
            </motion.div>

            <motion.button
              whileHover={{ y: -3, backgroundColor: '#C5A15A', color: '#111111' }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="text-xs tracking-widest uppercase border border-[#C5A15A] px-3 md:px-4 py-3 transition duration-300"
            >
              Logout
            </motion.button>

          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden border-t border-white/10 py-6 flex flex-col gap-6 overflow-hidden"
            >
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.07 }}
                >
                  <NavLink
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className={linkStyle}
                  >
                    {link.name}
                  </NavLink>
                </motion.div>
              ))}

              <Link
                to="/wishlist"
                onClick={() => setMenuOpen(false)}
                className="text-sm hover:text-[#C5A15A]"
              >
                Wishlist ({wishlist.length})
              </Link>

              <Link
                to="/cart"
                onClick={() => setMenuOpen(false)}
                className="text-sm hover:text-[#C5A15A]"
              >
                Shopping Bag ({totalItems})
              </Link>

              <p className="text-[#C5A15A] text-sm">
                Welcome, {user?.name}
              </p>

              <button
                onClick={handleLogout}
                className="text-left text-sm hover:text-[#C5A15A]"
              >
                Logout
              </button>
            </motion.nav>
          )}
        </AnimatePresence>

      </div>
    </motion.header>
  )
}

export default Navbar
