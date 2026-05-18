import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import CartDrawer from './components/CartDrawer';

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <Router>
          <div className="relative min-h-screen flex flex-col justify-between transition-colors duration-300">
            
            {/* Tactile organic paper noise overlay */}
            <div className="noise-overlay" />

            {/* Navigation Bar */}
            <Header />

            {/* Slide-over interactive Bag drawer */}
            <CartDrawer />

            {/* Core Content Shell */}
            <main className="flex-grow mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-confirmation" element={<OrderConfirmation />} />
              </Routes>
            </main>

            {/* Page Footer */}
            <Footer />

          </div>
        </Router>
      </CartProvider>
    </LanguageProvider>
  );
}
