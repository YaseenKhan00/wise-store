
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const getProducts = async () => {
  try {
    const response = await fetch(`${API_URL}/products`)

    if (!response.ok) {
      throw new Error('Products load nahi ho sake')
    }

    const data = await response.json()
    return data.products
  } catch (error) {
    console.error('API Error:', error.message)
    return []
  }
}

export const getProductById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/products/${id}`)

    if (!response.ok) {
      throw new Error('Product load nahi ho saka')
    }

    const data = await response.json()
    return data.product
  } catch (error) {
    console.error('Product API Error:', error.message)
    return null
  }
}
