
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'

function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  return (
    <main className="min-h-screen bg-[#F5F0E6] px-6 lg:px-16 py-16 page-enter">
      <div className="max-w-[1400px] mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[#A17C3C] text-xs tracking-[4px] uppercase">
            Your Collection
          </p>

          <h1 className="font-serif text-4xl md:text-5xl mt-4">
            My Wishlist
          </h1>

          <p className="text-gray-500 mt-4">
            Your favourite pieces, saved in one place.
          </p>
        </motion.div>

        {wishlist.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-24"
          >
            <p className="text-2xl font-serif">
              Your wishlist is empty
            </p>

            <Link
              to="/shop"
              className="luxury-button inline-block mt-8 bg-[#171717] text-white px-8 py-4 text-xs tracking-[3px] uppercase"
            >
              Explore Collection
            </Link>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14"
          >
            <AnimatePresence>
              {wishlist.map((product, index) => (
                <motion.div
                  key={product._id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1
                  }}
                  whileHover={{ y: -8 }}
                  className="bg-white shadow-sm hover:shadow-xl transition-shadow duration-500 overflow-hidden"
                >
                  <div className="luxury-image">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-[300px] object-cover"
                    />
                  </div>

                  <div className="p-5">
                    <p className="text-xs text-[#A17C3C] uppercase tracking-widest">
                      {product.category}
                    </p>

                    <h2 className="font-serif text-xl mt-3">
                      {product.name}
                    </h2>

                    <p className="font-semibold mt-3">
                      Rs. {Number(product.price).toLocaleString('en-PK')}
                    </p>

                    <motion.button
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => addToCart(product)}
                      className="luxury-button w-full bg-[#171717] text-white py-3 mt-5 text-xs tracking-widest uppercase"
                    >
                      Add To Bag
                    </motion.button>

                    <motion.button
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => removeFromWishlist(product._id)}
                      className="w-full border border-gray-300 py-3 mt-3 text-xs tracking-widest uppercase hover:border-red-500 hover:text-red-500 transition"
                    >
                      Remove
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

      </div>
    </main>
  )
}

export default Wishlist
