import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import SearchPage from './pages/SearchPage'
import ComingSoonPage from './pages/ComingSoonPage'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:productId" element={<ProductDetailPage />} />
        <Route path="/bag" element={<CartPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/journal" element={<ComingSoonPage title="Journal" />} />
        <Route path="/about" element={<ComingSoonPage title="About" />} />
        <Route path="/contact" element={<ComingSoonPage title="Contact" />} />
        <Route path="/store" element={<ComingSoonPage title="Store" />} />
        <Route path="/account" element={<ComingSoonPage title="Account" />} />
        <Route path="/orders" element={<ComingSoonPage title="My orders" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App