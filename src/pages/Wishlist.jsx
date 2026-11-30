
import { Link } from "react-router-dom";

import { useWishlist } from "../context/WishlistContext";
import ProductCard from "../components/ProductCard";

import "./Wishlist.css";

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();

  return (
    <main className="wishlist-page">
      <header className="wishlist-header">
        <Link to="/" className="wishlist-logo">
          omni<span>store.</span>
        </Link>

        <Link to="/" className="continue-shopping">
          ← Continue Shopping
        </Link>
      </header>

      <section className="wishlist-content">
        <span className="wishlist-label">
          YOUR PERSONAL COLLECTION
        </span>

        <h1>
          My Wishlist <span>♡</span>
        </h1>

        <p className="wishlist-description">
          The things you love, all in one place.
        </p>

        {wishlistItems.length === 0 ? (
          <div className="empty-wishlist">
            <div className="empty-heart">♡</div>

            <h2>Your wishlist is waiting</h2>

            <p>
              Save products you love and find them here anytime.
            </p>

            <Link to="/" className="wishlist-shop-button">
              Explore Products →
            </Link>
          </div>
        ) : (
          <>
            <div className="wishlist-summary">
              <p className="wishlist-total">
                {wishlistItems.length} saved{" "}
                {wishlistItems.length === 1 ? "item" : "items"}
              </p>
            </div>

            <div className="wishlist-grid">
              {wishlistItems.map((product) => (
                <div
                  className="wishlist-card-wrapper"
                  key={product.id}
                >
                  <ProductCard product={product} />

                  <button
                    className="wishlist-remove"
                    type="button"
                    onClick={() => removeFromWishlist(product.id)}
                  >
                    <span>×</span> Remove from wishlist
                  </button>
                </div>
              ))}
            </div>

            <div className="wishlist-footer">
              <Link to="/" className="wishlist-shop-button">
                Discover More Products →
              </Link>
            </div>
          </>
        )}
      </section>
    </main>
  );
}

export default Wishlist;
