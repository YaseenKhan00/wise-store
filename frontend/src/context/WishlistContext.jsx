
import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'

const WishlistContext = createContext()

export function WishlistProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.id || user?._id

  const [wishlist, setWishlist] = useState([])
  const [wishlistUserId, setWishlistUserId] = useState(null)

  useEffect(() => {
    if (!userId) {
      setWishlist([])
      setWishlistUserId(null)
      return
    }

    try {
      const saved = localStorage.getItem(`wise-wishlist-${userId}`)
      setWishlist(saved ? JSON.parse(saved) : [])
    } catch {
      setWishlist([])
    }

    setWishlistUserId(userId)
  }, [userId])

  useEffect(() => {
    if (!userId || wishlistUserId !== userId) return

    localStorage.setItem(
      `wise-wishlist-${userId}`,
      JSON.stringify(wishlist)
    )
  }, [wishlist, userId, wishlistUserId])

  const toggleWishlist = (product) => {
    setWishlist((previous) => {
      const exists = previous.some((item) => item._id === product._id)

      if (exists) {
        return previous.filter((item) => item._id !== product._id)
      }

      return [...previous, product]
    })
  }

  const removeFromWishlist = (productId) => {
    setWishlist((previous) =>
      previous.filter((item) => item._id !== productId)
    )
  }

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item._id === productId)
  }

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        removeFromWishlist,
        isInWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  return useContext(WishlistContext)
}
