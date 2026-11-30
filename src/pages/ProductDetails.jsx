
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getProductById } from "../services/productService";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useCart();

  const {
    toggleWishlist,
    isInWishlist
  } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  // Load product details
  useEffect(() => {
    let isMounted = true;

    async function loadProduct() {
      setLoading(true);
      setError("");
      setProduct(null);
      setQuantity(1);
      setMessage("");

      try {
        const result = await getProductById(id);

        if (!isMounted) return;

        if (!result) {
          setError("Product not found.");
        } else {
          setProduct(result);
        }
      } catch {
        if (isMounted) {
          setError("Unable to load product details. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  // Loading state
  if (loading) {
    return (
      <main className="details-message">
        <div className="loader"></div>
        <p>Discovering product details...</p>
      </main>
    );
  }

  // Error state
  if (error || !product) {
    return (
      <main className="details-message">
        <h2>{error || "Product not found."}</h2>

        <Link to="/">
          Return to OmniStore
        </Link>
      </main>
    );
  }

  const saved = isInWishlist(product.id);

  const image =
    product.thumbnail ||
    product.image ||
    "https://placehold.co/600x600/f2f0eb/333333?text=OmniStore";

  // Format price
  const price =
    typeof product.price === "number"
      ? product.price.toLocaleString("en-IN", {
          style: "currency",
          currency: product.currency || "USD"
        })
      : product.price;

  // Add product to cart
  function handleAddToCart() {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    setMessage(`${quantity} item(s) added to your cart!`);
  }

  // Toggle wishlist
  function handleWishlist() {
    toggleWishlist(product);

    setMessage(
      saved
        ? "Removed from your wishlist."
        : "Added to your wishlist!"
    );
  }

  // Quantity controls
  function decreaseQuantity() {
    setQuantity((current) => Math.max(1, current - 1));
  }

  function increaseQuantity() {
    setQuantity((current) => Math.min(99, current + 1));
  }

  return (
    <main className="details-page">

      {/* BREADCRUMB */}
      <div className="details-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{product.category}</span>
        <span>/</span>
        <span className="breadcrumb-current">
          Product Details
        </span>
      </div>

      <Link to="/" className="back-link">
        ← Back to collection
      </Link>

      {/* PRODUCT DETAILS */}
      <section className="details-container">

        {/* PRODUCT IMAGE */}
        <div className="details-image">

          {product.onSale && (
            <span className="details-sale-badge">
              SPECIAL OFFER
            </span>
          )}

          <img
            src={image}
            alt={product.title}
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src =
                "https://placehold.co/600x600/f2f0eb/333333?text=OmniStore";
            }}
          />

        </div>

        {/* PRODUCT INFORMATION */}
        <div className="details-content">

          <span className="details-category">
            {product.category}
          </span>

          <h1>{product.title}</h1>

          <div className="details-rating">
            <span>★</span>
            {product.rating || "New"}
          </div>

          <h2 className="details-price">
            {price}
          </h2>

          <p className="details-description">
            {product.description ||
              "Discover more about this carefully selected product."}
          </p>

          {/* QUANTITY */}
          <div className="details-quantity">

            <span>Quantity</span>

            <div className="quantity-controls">

              <button
                type="button"
                onClick={decreaseQuantity}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={increaseQuantity}
                disabled={quantity >= 99}
                aria-label="Increase quantity"
              >
                +
              </button>

            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="details-actions">

            <button
              type="button"
              className="add-cart-button"
              onClick={handleAddToCart}
            >
              🛍 Add to Cart
            </button>

            <button
              type="button"
              className={`details-wishlist ${
                saved ? "saved" : ""
              }`}
              onClick={handleWishlist}
              aria-label={
                saved
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
              aria-pressed={saved}
            >
              {saved ? "♥" : "♡"}
            </button>

          </div>

          {/* FEEDBACK */}
          {message && (
            <p className="details-feedback" role="status">
              {message}
            </p>
          )}

          {/* PRODUCT BENEFITS */}
          <div className="details-extra">

            <p>✦ Curated product discovery</p>

            <p>✦ Explore products from different categories</p>

            <p>✦ Convenient cart and wishlist management</p>

          </div>

          {/* RETURN TO COLLECTION */}
          <Link to="/" className="continue-shopping-link">
            Continue exploring →
          </Link>

        </div>

      </section>

    </main>
  );
}

export default ProductDetails;
