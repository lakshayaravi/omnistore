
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

  function handleSearch(searchTerm) {
    const query = searchTerm.trim();

    navigate({
      pathname: "/",
      search: query ? `?search=${encodeURIComponent(query)}` : ""
    });
  }

  function navigateToSection(sectionId) {
    if (location.pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    } else {
      navigate("/", { state: { scrollTo: sectionId } });
    }
  }

  const isActive = (path) => location.pathname === path;

  return (
    <header className="omni-header">
      {/* Announcement bar */}
      <div className="announcement-bar">
        <div className="announcement-inner">
          <span>Welcome to OmniStore!</span>
          <span className="announcement-divider">|</span>
          <span>Discover more. Shop smarter.</span>
          <span className="announcement-offer">
            Free shipping on selected orders
          </span>
        </div>
      </div>

      {/* Main header */}
      <div className="header-main">
        <Link to="/" className="navbar-brand" aria-label="OmniStore home">
          <span className="brand-icon">O</span>

          <span className="brand-text-wrap">
            <span className="brand-name">OmniStore</span>
            <span className="brand-tagline">EVERYTHING. ONE PLACE.</span>
          </span>
        </Link>

        <div className="header-search">
          <SearchBar onSearch={handleSearch} />
        </div>

        <div className="header-actions">
          <Link
            to="/account"
            className={`header-action ${
              isActive("/account") ? "nav-active" : ""
            }`}
          >
            <span className="action-icon">♙</span>
            <span className="action-copy">
              <small>Hello, shopper</small>
              <strong>Account</strong>
            </span>
          </Link>

          <Link
            to="/wishlist"
            className={`header-action ${
              isActive("/wishlist") ? "nav-active" : ""
            }`}
            aria-label={`Wishlist, ${wishlistCount} items`}
          >
            <span className="action-icon action-icon-heart">♡</span>
            <span className="action-copy">
              <small>Your</small>
              <strong>Wishlist</strong>
            </span>
            {wishlistCount > 0 && (
              <span className="nav-count">{wishlistCount}</span>
            )}
          </Link>

          <Link
            to="/cart"
            className={`header-action ${
              isActive("/cart") ? "nav-active" : ""
            }`}
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <span className="action-icon">🛒</span>
            <span className="action-copy">
              <small>Your</small>
              <strong>Cart</strong>
            </span>
            {cartCount > 0 && (
              <span className="nav-count">{cartCount}</span>
            )}
          </Link>
        </div>
      </div>

      {/* Category navigation */}
      <nav className="shopping-nav" aria-label="Main navigation">
        <div className="shopping-nav-inner">
          <button
            type="button"
            className={location.pathname === "/" ? "nav-active" : ""}
            onClick={() => navigateToSection("home")}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => navigateToSection("categories")}
          >
            All Categories
          </button>

          <button
            type="button"
            onClick={() => navigateToSection("products")}
          >
            Shop All
          </button>

          <button
            type="button"
            onClick={() => navigateToSection("products")}
          >
            Trending Products
          </button>

          <Link
            to="/orders"
            className={isActive("/orders") ? "nav-active" : ""}
          >
            My Orders
          </Link>

          <span className="nav-delivery-note">
            <span>✓</span> Happy shopping with OmniStore
          </span>
        </div>
      </nav>
    </header>
  );
}

export default Header;
