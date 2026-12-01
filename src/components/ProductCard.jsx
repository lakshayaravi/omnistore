
import { Link } from "react-router-dom";
import { useState } from "react";

import { useWishlist } from "../context/WishlistContext";

import "./ProductCard.css";

function ProductCard({ product, onAddToCart }) {
  const {
    id,
    title,
    price,
    category,
    image,
    thumbnail,
    rating,
    onSale
  } = product;

  const { toggleWishlist, isInWishlist } = useWishlist();

  const [added, setAdded] = useState(false);

  const saved = isInWishlist(id);

  const productImage =
    image ||
    thumbnail ||
    "https://placehold.co/600x600/f2f0eb/333333?text=OmniStore";

  const formattedPrice = Number(price).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR"
  });

  function handleWishlist(event) {
    event.preventDefault();
    event.stopPropagation();
    toggleWishlist(product);
  }

  function handleAddToCart() {
    if (!onAddToCart) return;

    onAddToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  }

  return (
    <article className="product-card">
      <div className="product-image-container">
        <Link
          to={`/product/${id}`}
          className="product-card-link"
          aria-label={`View ${title}`}
        >
          {onSale && (
            <span className="sale-badge">SALE</span>
          )}

          <img
            src={productImage}
            alt={title}
            className="product-image"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src =
                "https://placehold.co/600x600/f2f0eb/333333?text=OmniStore";
            }}
          />
        </Link>

        <button
          type="button"
          className={`wishlist-button ${saved ? "saved" : ""}`}
          onClick={handleWishlist}
          aria-label={
            saved
              ? `Remove ${title} from wishlist`
              : `Add ${title} to wishlist`
          }
          aria-pressed={saved}
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">
          {category}
        </span>

        <Link
          to={`/product/${id}`}
          className="product-card-link"
        >
          <h3 title={title}>{title}</h3>
        </Link>

        <div className="product-bottom">
          <span className="product-price">
            {formattedPrice}
          </span>

          <span className="product-rating">
            ★ {rating || "New"}
          </span>
        </div>

        <button
          type="button"
          className="add-to-cart-button"
          onClick={handleAddToCart}
          disabled={!onAddToCart}
        >
          {added ? "✓ Added to Cart" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
