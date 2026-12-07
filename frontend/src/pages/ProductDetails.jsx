
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getProductById } from '../api'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true)
      const data = await getProductById(id)
      setProduct(data)
      setLoading(false)
    }

    loadProduct()
  }, [id])

  if (loading) {
    return (
      <div className="py-32 text-center bg-[#F5F0E6] min-h-screen">
        Loading product...
      </div>
    )
  }

  if (!product) {
    return (
      <div className="py-32 text-center bg-[#F5F0E6] min-h-screen">
        <h2 className="text-2xl font-serif">Product Not Found</h2>
        <Link to="/shop" className="inline-block mt-6 underline">
          Back to Shop
        </Link>
      </div>
    )
  }

  const saved = isInWishlist(product._id)

  return (
    <main className="bg-[#F5F0E6] min-h-screen py-16 px-6 lg:px-16 page-enter">

      <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-12">

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="bg-[#EAE5DB] luxury-image overflow-hidden"
        >
          <motion.img
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2 }}
            whileHover={{ scale: 1.06 }}
            src={product.image}
            alt={product.name}
            className="w-full h-[550px] object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="flex flex-col justify-center"
        >
          <p className="text-[#A17C3C] text-xs tracking-[4px] uppercase">
            {product.category}
          </p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-serif text-4xl md:text-5xl mt-5"
          >
            {product.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-2xl font-semibold mt-7 text-[#A17C3C]"
          >
            Rs. {Number(product.price).toLocaleString('en-PK')}
          </motion.p>

          <p className="text-gray-600 leading-8 mt-8">
            {product.description}
          </p>

          <p className="text-sm mt-6">
            Available Stock: {product.stock}
          </p>

          <motion.button
            whileHover={{ y: -4, backgroundColor: '#C5A15A', color: '#111111' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => addToCart(product)}
            disabled={product.stock <= 0}
            className="bg-[#171717] text-white py-5 mt-9 text-xs tracking-[3px] uppercase transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {product.stock <= 0 ? 'Out Of Stock' : 'Add To Bag'}
          </motion.button>

          <motion.button
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => toggleWishlist(product)}
            className="border border-[#171717] py-5 mt-4 text-xs tracking-[3px] uppercase hover:bg-[#171717] hover:text-white transition"
          >
            {saved ? '♥ Remove from Wishlist' : '♡ Add to Wishlist'}
          </motion.button>

        </motion.div>
      </div>
    </main>
  )
}

export default ProductDetails
