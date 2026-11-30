
import { Link } from "react-router-dom";

import { useWishlist } from "../context/WishlistContext";

import "./ProductCard.css";

function ProductCard({ product }) {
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

  const saved = isInWishlist(id);

  const productImage =
    image ||
    thumbnail ||
    "https://placehold.co/600x600/f2f0eb/333333?text=OmniStore";

  // Format product price
  const formattedPrice =
    typeof price === "number"
      ? price.toLocaleString("en-IN", {
          style: "currency",
          currency: product.currency || "USD"
        })
      : price;

  // Wishlist functionality
  function handleWishlist(event) {
    event.preventDefault();
    event.stopPropagation();

    toggleWishlist(product);
  }

  return (
    <article className="product-card">

      {/* PRODUCT IMAGE */}
      <div className="product-image-container">

        <Link
          to={`/product/${id}`}
          className="product-card-link"
          aria-label={`View ${title}`}
        >
          {onSale && (
            <span className="sale-badge">
              SALE
            </span>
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

        {/* WISHLIST BUTTON */}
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

      {/* PRODUCT INFORMATION */}
      <Link
        to={`/product/${id}`}
        className="product-card-link"
      >
        <div className="product-info">

          <span className="product-category">
            {category}
          </span>

          <h3 title={title}>
            {title}
          </h3>

          <div className="product-bottom">

            <span className="product-price">
              {formattedPrice}
            </span>

            <span className="product-rating">
              ★ {rating || "New"}
            </span>

          </div>

        </div>
      </Link>

    </article>
  );
}

export default ProductCard;
