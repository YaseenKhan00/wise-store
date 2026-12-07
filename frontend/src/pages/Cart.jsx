
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/CartContext'

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalPrice,
    totalItems
  } = useCart()

  return (
    <main className="bg-[#F5F0E6] min-h-screen page-enter">

      <section className="bg-[#171717] text-white text-center py-20 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[#C5A15A] text-xs tracking-[5px] uppercase">
            Your Selection
          </p>

          <h1 className="font-serif text-5xl mt-5">
            Shopping Bag
          </h1>
        </motion.div>
      </section>

      <section className="max-w-[1200px] mx-auto px-6 py-16">

        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <h2 className="font-serif text-3xl">
              Your Bag Is Empty
            </h2>

            <p className="text-gray-500 mt-4">
              Discover something special from our collection.
            </p>

            <Link
              to="/shop"
              className="luxury-button inline-block bg-[#171717] text-white px-9 py-4 mt-8 text-xs tracking-[3px] uppercase"
            >
              Continue Shopping
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12">

            <div className="lg:col-span-2 space-y-6">

              <AnimatePresence>
                {cart.map((item, index) => (
                  <motion.div
                    key={item._id}
                    layout
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 40, height: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-white p-5 flex flex-col sm:flex-row gap-6 overflow-hidden"
                  >
                    <div className="luxury-image w-full sm:w-36 h-52 sm:h-36">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <p className="text-[#A17C3C] text-xs uppercase tracking-widest">
                        {item.category}
                      </p>

                      <h3 className="font-serif text-2xl mt-2">
                        {item.name}
                      </h3>

                      <p className="font-semibold mt-3">
                        Rs. {Number(item.price).toLocaleString('en-PK')}
                      </p>

                      <div className="flex items-center gap-4 mt-5">

                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={() => updateQuantity(item._id, item.quantity - 1)}
                          className="border border-gray-300 px-3 py-1 hover:bg-[#C5A15A] transition"
                        >
                          -
                        </motion.button>

                        <span>{item.quantity}</span>

                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          className="border border-gray-300 px-3 py-1 hover:bg-[#C5A15A] transition"
                        >
                          +
                        </motion.button>

                        <button
                          onClick={() => removeFromCart(item._id)}
                          className="text-red-600 text-sm ml-auto hover:text-red-800 transition"
                        >
                          Remove
                        </button>

                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="bg-white p-7 h-fit shadow-sm"
            >
              <h2 className="font-serif text-2xl mb-7">
                Order Summary
              </h2>

              <div className="flex justify-between text-sm mb-5">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="border-t pt-5 flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>
                  Rs. {Number(totalPrice).toLocaleString('en-PK')}
                </span>
              </div>

              <Link
                to="/checkout"
                className="luxury-button block w-full text-center bg-[#171717] text-white py-4 mt-8 text-xs tracking-[3px] uppercase"
              >
                Proceed To Checkout
              </Link>

              <Link
                to="/shop"
                className="block text-center text-sm mt-6 text-gray-500 hover:text-[#A17C3C] transition"
              >
                Continue Shopping
              </Link>
            </motion.div>

          </div>
        )}
      </section>
    </main>
  )
}

export default Cart
