
import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import OrderHistory from "./pages/OrderHistory";
import OrderDetails from "./pages/OrderDetails";
import Account from "./pages/Account";

import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch 30 products from DummyJSON API
  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://dummyjson.com/products?limit=30"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products.");
        }

        const data = await response.json();

        if (!Array.isArray(data.products)) {
          throw new Error("Invalid product data.");
        }

        setProducts(data.products);
      } catch (err) {
        console.error("Product API error:", err);
        setError(
          "We couldn't load products right now. Please check your internet connection and try again later."
        );
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <div className="app-layout">

            <Header />

            <div className="app-content">
              <Routes>

                <Route
                  path="/"
                  element={
                    <Home
                      products={products}
                      loading={loading}
                      error={error}
                    />
                  }
                />

                <Route
                  path="/product/:id"
                  element={<ProductDetails />}
                />

                <Route path="/cart" element={<Cart />} />

                <Route path="/wishlist" element={<Wishlist />} />

                <Route path="/checkout" element={<Checkout />} />

                <Route path="/orders" element={<OrderHistory />} />

                <Route
                  path="/orders/:orderId"
                  element={<OrderDetails />}
                />

                <Route path="/account" element={<Account />} />

                <Route
                  path="*"
                  element={
                    <main className="not-found">
                      <h1>404</h1>
                      <p>Oops! This page could not be found.</p>
                      <Link to="/">Return to OmniStore</Link>
                    </main>
                  }
                />

              </Routes>
            </div>

            <Footer />

          </div>
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
