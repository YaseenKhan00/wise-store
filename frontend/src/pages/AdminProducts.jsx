
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2, Package, ArrowLeft, X } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function AdminProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState('')
  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: '',
    stock: ''
  })

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category: '',
      image: '',
      stock: ''
    })
    setEditingId(null)
  }

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(`${API_URL}/products`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Products load nahi huay')
      }

      setProducts(data.products || [])
    } catch (error) {
      setError(
        error.message === 'Failed to fetch'
          ? 'Server se connection nahi ho raha. Please try again.'
          : error.message
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleEdit = (product) => {
    setEditingId(product._id)

    setFormData({
      name: product.name || '',
      description: product.description || '',
      price: product.price ?? '',
      category: product.category || '',
      image: product.image || '',
      stock: product.stock ?? ''
    })

    setShowForm(true)
    setError('')
    setSuccess('')

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const token = localStorage.getItem('wise-token')

      if (!token) {
        throw new Error('Please login again as admin.')
      }

      const response = await fetch(
        editingId
          ? `${API_URL}/products/${editingId}`
          : `${API_URL}/products`,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            ...formData,
            price: Number(formData.price),
            stock: Number(formData.stock)
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Product save nahi hua')
      }

      setSuccess(
        editingId
          ? 'Product successfully updated!'
          : 'Product successfully added!'
      )

      resetForm()
      setShowForm(false)
      await fetchProducts()
    } catch (error) {
      setError(error.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (productId) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this product?'
    )

    if (!confirmDelete) return

    setError('')
    setSuccess('')

    try {
      const token = localStorage.getItem('wise-token')

      if (!token) {
        throw new Error('Please login again as admin.')
      }

      const response = await fetch(
        `${API_URL}/products/${productId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Product delete nahi hua')
      }

      setSuccess('Product successfully deleted!')
      await fetchProducts()
    } catch (error) {
      setError(error.message)
    }
  }

  const handleCloseForm = () => {
    setShowForm(false)
    resetForm()
    setError('')
  }

  return (
    <main className="min-h-screen bg-[#F5F0E6] px-4 py-10 md:px-10">
      <div className="mx-auto max-w-7xl">

        <Link
          to="/admin"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-black"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[4px] text-[#A67C52]">
              WISE STORE ADMIN
            </p>

            <h1 className="text-3xl font-bold text-[#171717] md:text-4xl">
              Manage Products
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage your store products and inventory.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (showForm) {
                handleCloseForm()
              } else {
                setShowForm(true)
                setError('')
                setSuccess('')
              }
            }}
            className="flex items-center justify-center gap-2 bg-[#171717] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#A67C52]"
          >
            {showForm ? <X size={18} /> : <Plus size={18} />}
            {showForm ? 'Close Form' : 'Add New Product'}
          </button>
        </div>

        {success && (
          <div className="mb-6 bg-green-100 p-4 text-sm text-green-700">
            {success}
          </div>
        )}

        {error && (
          <div className="mb-6 bg-red-100 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {showForm && (
          <div className="mb-10 border border-gray-200 bg-white p-6 md:p-8">
            <h2 className="mb-6 text-xl font-bold text-[#171717]">
              {editingId ? 'Edit Product' : 'Add New Product'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Product Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter product name"
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#A67C52]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Category
                  </label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    placeholder="Enter category"
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#A67C52]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Price (Rs.)
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    min="1"
                    placeholder="Enter price"
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#A67C52]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Stock Quantity
                  </label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    required
                    min="0"
                    placeholder="Enter stock"
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#A67C52]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Image URL
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  required
                  placeholder="https://example.com/image.jpg"
                  className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#A67C52]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Enter product description"
                  className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#A67C52]"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="bg-[#171717] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#A67C52] disabled:opacity-50"
              >
                {saving
                  ? 'Saving Product...'
                  : editingId
                    ? 'Update Product'
                    : 'Save Product'}
              </button>
            </form>
          </div>
        )}

        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="border border-gray-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Total Products</p>
              <Package className="text-[#A67C52]" />
            </div>

            <h2 className="mt-4 text-3xl font-bold text-[#171717]">
              {products.length}
            </h2>
          </div>
        </div>

        <div className="overflow-hidden border border-gray-200 bg-white">
          <div className="border-b border-gray-200 px-6 py-5">
            <h2 className="font-bold text-[#171717]">
              All Products
            </h2>
          </div>

          {loading ? (
            <p className="p-10 text-center text-gray-500">
              Loading products...
            </p>
          ) : products.length === 0 ? (
            <p className="p-10 text-center text-gray-500">
              No products found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead className="bg-[#171717] text-xs uppercase tracking-wider text-white">
                  <tr>
                    <th className="px-6 py-4">Product</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Stock</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product._id} className="border-b border-gray-100">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-14 w-14 object-cover"
                          />
                          <span className="font-semibold text-[#171717]">
                            {product.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {product.category}
                      </td>

                      <td className="px-6 py-4 font-semibold text-[#171717]">
                        Rs. {product.price}
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {product.stock}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            title="Edit product"
                            onClick={() => handleEdit(product)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <Pencil size={18} />
                          </button>

                          <button
                            type="button"
                            title="Delete product"
                            onClick={() => handleDelete(product._id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </main>
  )
}

export default AdminProducts
