import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import AddressProvider from './context/AddressProvider.jsx'
import CartProvider from './context/CartProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AddressProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AddressProvider>
    </BrowserRouter>
  </StrictMode>,
)