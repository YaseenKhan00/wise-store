
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()

  const saved = isInWishlist(product._id)

  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.4 }}
      className="group bg-white shadow-sm hover:shadow-2xl transition-shadow duration-500"
    >
      <div className="relative overflow-hidden bg-[#EAE5DB] luxury-image">

        <Link to={`/product/${product._id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[350px] object-cover"
          />
        </Link>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileHover={{ opacity: 1, x: 0 }}
          className="absolute top-5 right-5 bg-white px-4 py-2 text-xs uppercase tracking-widest"
        >
          Premium
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => toggleWishlist(product)}
          className="absolute top-5 left-5 bg-white w-10 h-10 rounded-full text-2xl flex items-center justify-center hover:bg-[#C5A15A] transition"
        >
          {saved ? '♥' : '♡'}
        </motion.button>

        <motion.button
          whileHover={{ backgroundColor: '#C5A15A', color: '#111111' }}
          whileTap={{ scale: 0.97 }}
          onClick={() => addToCart(product)}
          className="absolute bottom-0 left-0 right-0 bg-[#171717] text-white py-4 text-xs tracking-[3px] uppercase transition"
        >
          Add To Cart
        </motion.button>

      </div>

      <div className="px-3 py-6">
        <p className="text-[#A17C3C] text-[10px] tracking-[3px] uppercase">
          {product.category}
        </p>

        <Link to={`/product/${product._id}`}>
          <h3 className="font-serif text-xl text-[#171717] mt-3 hover:text-[#A17C3C] transition">
            {product.name}
          </h3>
        </Link>

        <p className="text-[#171717] font-semibold mt-4">
          Rs. {Number(product.price).toLocaleString('en-PK')}
        </p>
      </div>
    </motion.div>
  )
}

export default ProductCard
