
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useWishlist } from "../context/WishlistContext";
import "./ProductCard.css";

function ProductCard({ product, onAddToCart }) {
  const {
    id,
    title,
    price,
    category,
    images,
    thumbnail,
    rating,
    discountPercentage,
    reviews,
    brand
  } = product;

  const { toggleWishlist, isInWishlist } = useWishlist();
  const [added, setAdded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const saved = isInWishlist(id);
  const image =
    images?.[0] ||
    thumbnail ||
    "https://placehold.co/500x500/f4f5f7/555?text=OmniStore";

  const discount = Number(discountPercentage) || 0;
  const originalPrice =
    discount > 0 ? price / (1 - discount / 100) : price;

  const formatPrice = (value) =>
    Number(value).toLocaleString("en-US", {
      style: "currency",
      currency: "USD"
    });

  const reviewCount = Array.isArray(reviews) ? reviews.length : 0;
  const ratingValue = Number(rating) || 0;

  useEffect(() => {
    if (!added) return;

    const timer = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [added]);

  function handleWishlist(event) {
    event.preventDefault();
    event.stopPropagation();
    toggleWishlist(product);
  }

  function handleAddToCart() {
    if (!onAddToCart || added) return;
    onAddToCart(product);
    setAdded(true);
  }

  return (
    <article className="product-card">
      <div className="product-image-container">
        <Link
          to={`/product/${id}`}
          className="product-image-link"
          aria-label={`View ${title}`}
        >
          {discount > 0 && (
            <span className="sale-badge">
              {Math.round(discount)}% OFF
            </span>
          )}

          <img
            src={image}
            alt={title}
            className={`product-image ${imageLoaded ? "image-loaded" : ""}`}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src =
                "https://placehold.co/500x500/f4f5f7/555?text=OmniStore";
              setImageLoaded(true);
            }}
          />
        </Link>

        <button
          type="button"
          className={`wishlist-button ${saved ? "saved" : ""}`}
          onClick={handleWishlist}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={saved}
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>

      <div className="product-info">
        <div className="product-meta">
          <span className="product-category">
            {category?.replace(/-/g, " ")}
          </span>
          {brand && <span className="product-brand">{brand}</span>}
        </div>

        <Link to={`/product/${id}`} className="product-title-link">
          <h3 title={title}>{title}</h3>
        </Link>

        <div className="product-review">
          <span className="rating-value">
            {ratingValue.toFixed(1)}
          </span>
          <span className="rating-stars">★</span>
          <span className="review-count">
            {reviewCount > 0 ? `${reviewCount} reviews` : "Customer rating"}
          </span>
        </div>

        <div className="product-pricing">
          <span className="product-price">{formatPrice(price)}</span>
          {discount > 0 && (
            <span className="original-price">
              {formatPrice(originalPrice)}
            </span>
          )}
        </div>

        {discount > 0 && (
          <p className="discount-label">
            You save {Math.round(discount)}%
          </p>
        )}

        <button
          type="button"
          className={`add-to-cart-button ${added ? "cart-added" : ""}`}
          onClick={handleAddToCart}
          disabled={!onAddToCart || added}
        >
          {added ? "✓ Added to Cart" : "＋ Add to Cart"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
