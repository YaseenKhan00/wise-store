
import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { getProducts } from '../api'
import ProductCard from '../components/ProductCard'

function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts()
        setProducts(Array.isArray(data) ? data : [])
      } catch (error) {
        setError('Unable to load products. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const categories = [
    'All',
    ...new Set(products.map((product) => product.category))
  ]

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (category !== 'All') {
      result = result.filter(
        (product) => product.category === category
      )
    }

    if (search.trim()) {
      result = result.filter((product) =>
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(search.toLowerCase().trim())
      )
    }

    if (sort === 'low') {
      result.sort((a, b) => a.price - b.price)
    }

    if (sort === 'high') {
      result.sort((a, b) => b.price - a.price)
    }

    if (sort === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name))
    }

    return result
  }, [products, category, search, sort])

  const clearFilters = () => {
    setCategory('All')
    setSearch('')
    setSort('default')
  }

  return (
    <main className="bg-[#F5F0E6] min-h-screen page-enter">

      <section className="bg-[#171717] text-white text-center py-24 px-6">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[#C5A15A] text-xs tracking-[5px] uppercase">
            WISE LUXURY COLLECTION
          </p>

          <h1 className="font-serif text-5xl md:text-6xl mt-6">
            The Collection
          </h1>

          <p className="text-gray-400 mt-5 text-sm">
            Discover premium products selected for your lifestyle.
          </p>
        </motion.div>
      </section>

      <section className="max-w-[1400px] mx-auto px-6 lg:px-16 py-16">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[#A17C3C] text-xs tracking-[4px] uppercase">
              Our Selection
            </p>

            <h2 className="font-serif text-3xl mt-3">
              Explore Products
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">

            <div className="flex items-center gap-3 border border-gray-300 bg-white px-4 py-3 flex-1 md:w-72">
              <Search size={18} className="text-gray-500" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="outline-none bg-transparent text-sm w-full"
              />

              {search && (
                <button onClick={() => setSearch('')}>
                  <X size={17} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 border border-gray-300 bg-white px-4">
              <SlidersHorizontal size={17} className="text-[#A17C3C]" />

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-transparent py-3 text-sm outline-none"
              >
                <option value="default">Default Sorting</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>

          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-5 py-3 text-xs tracking-widest uppercase border transition duration-300 ${
                category === item
                  ? 'bg-[#171717] text-white border-[#171717]'
                  : 'border-gray-300 text-[#171717] hover:border-[#C5A15A] hover:text-[#A17C3C]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-center py-20 text-gray-500">
            Loading collection...
          </p>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-5 bg-[#171717] text-white px-6 py-3"
            >
              Try Again
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-24">
            <h3 className="font-serif text-2xl">
              No Products Found
            </h3>

            <p className="text-gray-500 text-sm mt-3">
              Try another search or category.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 bg-[#171717] text-white px-7 py-3 text-xs tracking-widest uppercase"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product._id}
                  layout
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

      </section>
    </main>
  )
}

export default Shop
