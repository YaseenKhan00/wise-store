
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
}

function About() {
  return (
    <main className="bg-[#F5F0E6] page-enter">

      <section className="relative bg-[#171717] text-white text-center py-28 px-6 overflow-hidden">

        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4 }}
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1800&q=85')"
          }}
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.9 }}
          className="relative z-10"
        >
          <p className="text-[#C5A15A] text-xs tracking-[5px] uppercase">
            Our Story
          </p>

          <h1 className="font-serif text-5xl md:text-7xl mt-6">
            About WISE
          </h1>

          <p className="text-gray-400 mt-5 max-w-xl mx-auto leading-7">
            A destination for timeless style, quality and elegance.
          </p>

          <div className="w-20 h-px bg-[#C5A15A] mx-auto mt-9" />
        </motion.div>

      </section>

      <section className="max-w-[1200px] mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
          className="luxury-image overflow-hidden"
        >
          <motion.img
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3 }}
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85"
            alt="WISE Store collection"
            className="w-full h-[450px] object-cover"
          />
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <p className="text-[#A17C3C] text-xs tracking-[4px] uppercase">
            Who We Are
          </p>

          <h2 className="font-serif text-4xl md:text-5xl mt-5 leading-tight">
            More Than A Store. A Lifestyle.
          </h2>

          <p className="text-gray-600 leading-8 mt-7">
            WISE STORE is built around a simple idea: great style
            should feel timeless. We bring together carefully
            selected products with a focus on quality and design.
          </p>

          <p className="text-gray-600 leading-8 mt-5">
            Our goal is to make discovering your favourite products
            simple, enjoyable and memorable.
          </p>

          <motion.div
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block"
          >
            <Link
              to="/shop"
              className="luxury-button inline-flex items-center gap-3 bg-[#171717] text-white px-8 py-4 mt-9 text-xs tracking-[3px] uppercase"
            >
              Explore Store
              <ArrowRight size={17} />
            </Link>
          </motion.div>
        </motion.div>

      </section>

      <section className="bg-[#171717] text-white py-24 px-6 text-center overflow-hidden">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
        >
          <p className="text-[#C5A15A] text-xs tracking-[4px] uppercase">
            Our Philosophy
          </p>

          <h2 className="font-serif text-4xl md:text-6xl mt-6">
            Quality. Elegance. Trust.
          </h2>

          <div className="w-20 h-px bg-[#C5A15A] mx-auto mt-9" />

          <p className="text-gray-400 max-w-xl mx-auto mt-8 leading-8">
            Every detail reflects our commitment to quality,
            thoughtful design and a memorable shopping experience.
          </p>
        </motion.div>

      </section>

    </main>
  )
}

export default About
