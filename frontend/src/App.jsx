
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Shop from './pages/Shop'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import MyOrders from './pages/MyOrders'
import AdminDashboard from './pages/AdminDashboard'
import AdminProducts from './pages/AdminProducts'
import AdminUsers from './pages/AdminUsers'
import AdminMessages from './pages/AdminMessages'
import Wishlist from './pages/Wishlist'
import ProductDetails from './pages/ProductDetails'
import Register from './pages/Register'
import Login from './pages/Login'

import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import { AuthProvider, useAuth } from './context/AuthContext'

function PublicRoute({ children }) {
  const { user } = useAuth()

  if (user?.role === 'admin') {
    return <Navigate to="/admin" replace />
  }

  if (user) {
    return <Navigate to="/" replace />
  }

  return children
}

function CustomerRoute({ children }) {
  const { user } = useAuth()

  return user?.role === 'admin'
    ? <Navigate to="/admin" replace />
    : children
}

function ProtectedRoute({ children }) {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />

  if (user.role === 'admin') {
    return <Navigate to="/admin" replace />
  }

  return children
}

function AdminRoute({ children }) {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />

  return user.role === 'admin'
    ? children
    : <Navigate to="/" replace />
}

function StoreLayout() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:id" element={<ProductDetails />} />

        <Route
          path="/cart"
          element={<ProtectedRoute><Cart /></ProtectedRoute>}
        />

        <Route
          path="/checkout"
          element={<ProtectedRoute><Checkout /></ProtectedRoute>}
        />

        <Route
          path="/my-orders"
          element={<ProtectedRoute><MyOrders /></ProtectedRoute>}
        />

        <Route
          path="/wishlist"
          element={<ProtectedRoute><Wishlist /></ProtectedRoute>}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

      <Route
        path="/admin"
        element={<AdminRoute><><Navbar /><AdminDashboard /><Footer /></></AdminRoute>}
      />

      <Route
        path="/admin/products"
        element={<AdminRoute><><Navbar /><AdminProducts /><Footer /></></AdminRoute>}
      />

      <Route
        path="/admin/users"
        element={<AdminRoute><><Navbar /><AdminUsers /><Footer /></></AdminRoute>}
      />

      <Route
        path="/admin/messages"
        element={<AdminRoute><><Navbar /><AdminMessages /><Footer /></></AdminRoute>}
      />

      <Route
        path="/*"
        element={<CustomerRoute><StoreLayout /></CustomerRoute>}
      />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
