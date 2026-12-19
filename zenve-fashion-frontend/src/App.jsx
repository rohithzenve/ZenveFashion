import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import useAuth from './hooks/useAuth'
import MainLayout from './components/layout/MainLayout'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import ProductDetailPage from './pages/ProductDetailPage'
import ProductReviewsPage from './pages/ProductReviewsPage'
import CartPage from './pages/CartPage'
import CheckoutAddressPage from './pages/CheckoutAddressPage'
import CheckoutPaymentPage from './pages/CheckoutPaymentPage'
import OrderSuccessPage from './pages/OrderSuccessPage'
import OrdersPage from './pages/OrdersPage'
import OrderDetailsPage from './pages/OrderDetailsPage'
import SearchPage from './pages/SearchPage'
import ComingSoonPage from './pages/ComingSoonPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import AccountPage from './pages/AccountPage'

function ProtectedRoute() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:productId" element={<ProductDetailPage />} />
          <Route
            path="/product/:productId/reviews"
            element={<ProductReviewsPage />}
          />
          <Route path="/bag" element={<CartPage />} />
          <Route path="/checkout/address" element={<CheckoutAddressPage />} />
          <Route path="/checkout/payment" element={<CheckoutPaymentPage />} />
          <Route path="/order-success" element={<OrderSuccessPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/journal" element={<ComingSoonPage title="Journal" />} />
          <Route path="/about" element={<ComingSoonPage title="About" />} />
          <Route path="/contact" element={<ComingSoonPage title="Contact" />} />
          <Route path="/store" element={<ComingSoonPage title="Store" />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/:orderId" element={<OrderDetailsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App