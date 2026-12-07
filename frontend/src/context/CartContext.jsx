
import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'

const CartContext = createContext()

export function CartProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.id || user?._id

  const [cart, setCart] = useState(() => {
    if (!userId) return []

    try {
      const savedCart = localStorage.getItem(`wise-cart-${userId}`)
      return savedCart ? JSON.parse(savedCart) : []
    } catch {
      return []
    }
  })

  const [cartUserId, setCartUserId] = useState(userId)

  useEffect(() => {
    if (!userId) {
      setCart([])
      setCartUserId(null)
      return
    }

    try {
      const savedCart = localStorage.getItem(`wise-cart-${userId}`)
      setCart(savedCart ? JSON.parse(savedCart) : [])
    } catch {
      setCart([])
    }

    setCartUserId(userId)
  }, [userId])

  useEffect(() => {
    if (!userId || cartUserId !== userId) return

    localStorage.setItem(
      `wise-cart-${userId}`,
      JSON.stringify(cart)
    )
  }, [cart, userId, cartUserId])

  const addToCart = (product) => {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item._id === product._id
      )

      if (existingProduct) {
        return previousCart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previousCart, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item._id !== productId)
    )
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return

    setCart((previousCart) =>
      previousCart.map((item) =>
        item._id === productId
          ? { ...item, quantity }
          : item
      )
    )
  }

  const clearCart = () => setCart([])

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
