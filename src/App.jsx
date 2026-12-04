
import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation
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

function PageTransition({ children }) {
  const location = useLocation();

  return (
    <div
      key={`${location.pathname}${location.search}`}
      className="page-transition"
    >
      {children}
    </div>
  );
}

function StoreContent() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://dummyjson.com/products?limit=30",
          { signal: controller.signal }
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
        if (err.name !== "AbortError") {
          console.error("Product API error:", err);
          setError("We couldn't load products. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, []);

  return (
    <div className="app-layout">
      <Header />

      <main className="app-content">
        <PageTransition>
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
                <section className="not-found">
                  <span>404</span>
                  <h1>Oops! Lost in shopping?</h1>
                  <p>The page you're looking for doesn't exist.</p>
                  <Link to="/">Back to OmniStore</Link>
                </section>
              }
            />
          </Routes>
        </PageTransition>
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <StoreContent />
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
