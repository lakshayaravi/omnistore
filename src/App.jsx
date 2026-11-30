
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
  return (
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>

          <div className="app-layout">

            {/* GLOBAL HEADER */}
            <Header />

            {/* PAGE ROUTES */}
            <div className="app-content">
              <Routes>

                <Route path="/" element={<Home />} />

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

                {/* 404 PAGE */}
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

            {/* GLOBAL FOOTER */}
            <Footer />

          </div>

        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
