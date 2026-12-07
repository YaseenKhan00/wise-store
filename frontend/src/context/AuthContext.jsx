
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('wise-user')
      const token = localStorage.getItem('wise-token')

      return savedUser && token ? JSON.parse(savedUser) : null
    } catch {
      return null
    }
  })

  const login = (userData, token) => {
    localStorage.setItem('wise-token', token)
    localStorage.setItem('wise-user', JSON.stringify(userData))
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem('wise-token')
    localStorage.removeItem('wise-user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
