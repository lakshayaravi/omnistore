
import { Link, useLocation, useNavigate } from "react-router-dom";

import SearchBar from "./SearchBar";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import "./Header.css";

function Header() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const location = useLocation();
  const navigate = useNavigate();

  // Global product search
  function handleSearch(searchTerm) {
    const query = searchTerm.trim();

    navigate({
      pathname: "/",
      search: query
        ? `?search=${encodeURIComponent(query)}`
        : ""
    });
  }

  // Navigate to Home or Discover sections
  function navigateToSection(sectionId) {
    if (location.pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    } else {
      navigate("/", {
        state: { scrollTo: sectionId }
      });
    }
  }

  const isActive = (path) => location.pathname === path;

  const isDiscoverActive =
    location.pathname === "/" &&
    location.state?.scrollTo === "products";

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* BRAND */}
        <Link
          to="/"
          className="navbar-brand"
          onClick={(event) => {
            if (location.pathname === "/") {
              event.preventDefault();
              navigateToSection("home");
            }
          }}
        >
          <span className="brand-icon">O.</span>
          <span className="brand-name">OMNISTORE</span>
        </Link>

        {/* NAVIGATION */}
        <nav className="navbar-links">

          <button
            type="button"
            className={
              location.pathname === "/" && !isDiscoverActive
                ? "nav-active"
                : ""
            }
            onClick={() => navigateToSection("home")}
          >
            Home
          </button>

          <button
            type="button"
            className={isDiscoverActive ? "nav-active" : ""}
            onClick={() => navigateToSection("products")}
          >
            Discover
          </button>

          <Link
            to="/orders"
            className={isActive("/orders") ? "nav-active" : ""}
          >
            Orders
          </Link>

        </nav>

        {/* ACTIONS */}
        <div className="navbar-actions">

          <div className="navbar-search">
            <SearchBar onSearch={handleSearch} />
          </div>

          <Link
            to="/wishlist"
            className={`nav-icon-link ${
              isActive("/wishlist") ? "nav-active" : ""
            }`}
            aria-label="Wishlist"
          >
            ♡

            {wishlistCount > 0 && (
              <span className="nav-count">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            className={`nav-icon-link ${
              isActive("/cart") ? "nav-active" : ""
            }`}
            aria-label="Shopping cart"
          >
            🛍️

            {cartCount > 0 && (
              <span className="nav-count">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            to="/account"
            className={`account-nav-link ${
              isActive("/account") ? "nav-active" : ""
            }`}
          >
            My Account
          </Link>

        </div>

      </div>
    </header>
  );
}

export default Header;
