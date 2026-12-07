
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import { getProducts } from '../api'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
}

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts()
      setProducts(data)
      setLoading(false)
    }

    fetchProducts()
  }, [])

  return (
    <main className="bg-[#F5F0E6] page-enter">

      <section className="relative min-h-[650px] flex items-center bg-[#111111] overflow-hidden">

        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="absolute inset-0 bg-cover bg-center opacity-55"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2000&q=85')"
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-8 lg:px-20 py-24">

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[#C5A15A] tracking-[5px] text-xs uppercase mb-7"
          >
            The Art of Exceptional Living
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 1, delay: 0.5 }}
            className="text-white font-serif text-5xl md:text-7xl lg:text-8xl leading-tight max-w-3xl"
          >
            Luxury Is
            <br />
            A Way Of Life.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.9, delay: 0.8 }}
            className="text-gray-300 max-w-lg mt-8 leading-8 text-sm md:text-base"
          >
            Discover an exclusive collection of timeless pieces,
            carefully selected for those who appreciate elegance,
            quality and individuality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <Link
              to="/shop"
              className="luxury-button inline-flex items-center gap-4 mt-10 bg-[#C5A15A] text-black px-9 py-4 text-xs tracking-[3px] uppercase"
            >
              Explore Collection
              <ArrowRight size={17} />
            </Link>
          </motion.div>

        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-6 lg:px-16 py-24">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#A17C3C] text-xs tracking-[5px] uppercase">
            Curated For You
          </p>

          <h2 className="text-4xl md:text-5xl font-serif text-[#171717] mt-5">
            Featured Collection
          </h2>

          <div className="w-16 h-px bg-[#C5A15A] mx-auto mt-7" />
        </motion.div>

        {loading ? (
          <p className="text-center py-12">Loading collection...</p>
        ) : products.length === 0 ? (
          <p className="text-center py-12">No products available.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.slice(0, 3).map((product, index) => (
              <motion.div
                key={product._id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mt-14"
        >
          <Link
            to="/shop"
            className="luxury-button inline-block border border-[#171717] px-10 py-4 text-xs tracking-[3px] uppercase"
          >
            View All Products
          </Link>
        </motion.div>

      </section>

      <section className="bg-[#171717] text-white py-20 px-6 text-center overflow-hidden">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
        >
          <p className="text-[#C5A15A] tracking-[5px] text-xs uppercase">
            WISE STORE
          </p>

          <h2 className="font-serif text-4xl md:text-5xl mt-6">
            Elegance Never Goes Out Of Style.
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl mx-auto text-sm leading-7">
            Every detail matters. Experience a collection where
            sophistication meets everyday luxury.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-9 text-[#C5A15A] border-b border-[#C5A15A] pb-2 text-xs tracking-[3px] uppercase hover:text-white hover:border-white transition duration-500"
          >
            Discover More
          </Link>
        </motion.div>

      </section>

    </main>
  )
}

export default Home
