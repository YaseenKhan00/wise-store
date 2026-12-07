
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react'

function Footer() {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ]

  const careLinks = [
    'Shipping Information',
    'Returns & Exchanges',
    'Privacy Policy',
    'Terms & Conditions'
  ]

  const itemAnimation = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <footer className="bg-[#111111] text-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 py-20">

        <motion.div
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 }
            }
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12"
        >

          <motion.div variants={itemAnimation}>
            <motion.h2
              whileHover={{ scale: 1.05 }}
              className="font-serif text-4xl tracking-[5px] text-[#C5A15A] inline-block"
            >
              WISE
            </motion.h2>

            <p className="text-[10px] tracking-[6px] text-gray-400 mt-2">
              L U X U R Y
            </p>

            <p className="text-gray-400 text-sm leading-7 mt-7 max-w-xs">
              Discover timeless elegance with our carefully selected
              collection of premium products.
            </p>
          </motion.div>

          <motion.div variants={itemAnimation}>
            <h3 className="text-[#C5A15A] text-xs tracking-[3px] uppercase mb-7">
              Quick Links
            </h3>

            <div className="flex flex-col gap-5 text-sm text-gray-400">
              {quickLinks.map((link) => (
                <motion.div key={link.path} whileHover={{ x: 5 }}>
                  <Link
                    to={link.path}
                    className="hover:text-[#C5A15A] transition duration-300 inline-flex items-center gap-2"
                  >
                    {link.name}
                    <ArrowUpRight size={13} />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemAnimation}>
            <h3 className="text-[#C5A15A] text-xs tracking-[3px] uppercase mb-7">
              Customer Care
            </h3>

            <div className="flex flex-col gap-5 text-sm text-gray-400">
              {careLinks.map((item) => (
                <motion.p
                  key={item}
                  whileHover={{ x: 5, color: '#C5A15A' }}
                  className="cursor-pointer transition duration-300"
                >
                  {item}
                </motion.p>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemAnimation}>
            <h3 className="text-[#C5A15A] text-xs tracking-[3px] uppercase mb-7">
              Contact Us
            </h3>

            <div className="flex flex-col gap-6 text-sm text-gray-400">
              <motion.p whileHover={{ x: 5 }} className="flex items-center gap-3">
                <Mail size={18} className="text-[#C5A15A] shrink-0" />
                support@wisestore.com
              </motion.p>

              <motion.p whileHover={{ x: 5 }} className="flex items-center gap-3">
                <Phone size={18} className="text-[#C5A15A] shrink-0" />
                +92 300 0000000
              </motion.p>

              <motion.p whileHover={{ x: 5 }} className="flex items-center gap-3">
                <MapPin size={18} className="text-[#C5A15A] shrink-0" />
                Pakistan
              </motion.p>
            </div>
          </motion.div>

        </motion.div>

        <div className="border-t border-white/10 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-5">
          <p className="text-xs text-gray-500 text-center">
            © {new Date().getFullYear()} WISE STORE. All Rights Reserved.
          </p>

          <motion.p
            whileHover={{ color: '#C5A15A' }}
            className="text-xs tracking-[3px] uppercase text-gray-500"
          >
            Designed With Elegance
          </motion.p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
