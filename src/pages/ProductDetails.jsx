
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const { toggleWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        setLoading(true);
        setError("");
        setProduct(null);
        setSelectedImage("");
        setQuantity(1);
        setMessage("");

        const response = await fetch(
          `https://dummyjson.com/products/${encodeURIComponent(id)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "This product could not be found."
              : "Unable to load this product. Please try again."
          );
        }

        const data = await response.json();

        setProduct(data);
        setSelectedImage(data.thumbnail || data.images?.[0] || "");
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => controller.abort();
  }, [id]);

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => setMessage(""), 2500);
    return () => clearTimeout(timer);
  }, [message]);

  if (loading) {
    return (
      <main className="details-page">
        <div className="details-skeleton">
          <div className="details-skeleton-image" />
          <div className="details-skeleton-info">
            <div />
            <div />
            <div />
            <div />
            <div />
          </div>
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="details-message">
        <span className="details-error-icon">!</span>
        <h2>{error || "Product not found."}</h2>
        <p>Let's help you find something else.</p>
        <Link to="/">Explore OmniStore</Link>
      </main>
    );
  }

  const saved = isInWishlist(product.id);

  const productImages = [
    ...new Set([
      product.thumbnail,
      ...(product.images || [])
    ].filter(Boolean))
  ];

  const discount = Number(product.discountPercentage) || 0;
  const price = Number(product.price) || 0;
  const originalPrice =
    discount > 0 ? price / (1 - discount / 100) : price;

  const formatPrice = (value) =>
    Number(value).toLocaleString("en-US", {
      style: "currency",
      currency: "USD"
    });

  const stock = Number(product.stock) || 0;
  const rating = Number(product.rating) || 0;
  const reviews = Array.isArray(product.reviews)
    ? product.reviews
    : [];

  const image =
    selectedImage ||
    product.thumbnail ||
    "https://placehold.co/700x700/f2eaff/7650b2?text=OmniStore";

  function handleAddToCart() {
    if (stock <= 0) {
      setMessage("Sorry, this product is currently out of stock.");
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    setMessage(`${quantity} item(s) added to your cart!`);
  }

  function handleWishlist() {
    toggleWishlist(product);
    setMessage(
      saved
        ? "Removed from your wishlist."
        : "Added to your wishlist!"
    );
  }

  function decreaseQuantity() {
    setQuantity((current) => Math.max(1, current - 1));
  }

  function increaseQuantity() {
    setQuantity((current) =>
      Math.min(Math.max(1, stock), current + 1)
    );
  }

  return (
    <main className="details-page">

      <nav className="details-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to={`/?category=${encodeURIComponent(product.category)}`}>
          {product.category}
        </Link>
        <span>/</span>
        <span className="breadcrumb-current">{product.title}</span>
      </nav>

      <Link to="/" className="back-link">
        ← Back to collection
      </Link>

      <section className="details-container">

        {/* IMAGE GALLERY */}
        <div className="details-gallery-section">

          <div className="details-image">
            {discount > 0 && (
              <span className="details-sale-badge">
                {Math.round(discount)}% OFF
              </span>
            )}

            <img
              key={image}
              src={image}
              alt={product.title}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src =
                  "https://placehold.co/700x700/f2eaff/7650b2?text=OmniStore";
              }}
            />

            <span className="image-count">
              {Math.max(1, productImages.indexOf(image) + 1)} / {Math.max(1, productImages.length)}
            </span>
          </div>

          {productImages.length > 1 && (
            <div className="details-image-gallery" aria-label="Product images">
              {productImages.map((productImage, index) => (
                <button
                  key={`${product.id}-image-${index}`}
                  type="button"
                  className={`details-thumbnail ${
                    selectedImage === productImage ? "active" : ""
                  }`}
                  onClick={() => setSelectedImage(productImage)}
                  aria-label={`View product image ${index + 1}`}
                  aria-pressed={selectedImage === productImage}
                >
                  <img
                    src={productImage}
                    alt=""
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* PRODUCT INFORMATION */}
        <div className="details-content">

          <div className="details-topline">
            <span className="details-category">
              {product.category?.replace(/-/g, " ")}
            </span>

            <span className={`stock-status ${stock > 0 ? "in-stock" : "out-stock"}`}>
              <span />
              {stock > 0 ? `${stock} available` : "Out of stock"}
            </span>
          </div>

          <h1>{product.title}</h1>

          {product.brand && (
            <p className="details-brand">
              Brand: <strong>{product.brand}</strong>
            </p>
          )}

          <div className="details-rating">
            <span className="rating-star">★</span>
            <strong>{rating.toFixed(1)}</strong>
            <span className="rating-divider">|</span>
            <span>{reviews.length} customer reviews</span>
          </div>

          <div className="details-price-area">
            <h2 className="details-price">{formatPrice(price)}</h2>

            {discount > 0 && (
              <>
                <span className="details-original-price">
                  {formatPrice(originalPrice)}
                </span>
                <span className="details-discount">
                  Save {Math.round(discount)}%
                </span>
              </>
            )}
          </div>

          <p className="details-description">
            {product.description ||
              "Discover more about this product at OmniStore."}
          </p>

          <div className="details-delivery-note">
            <span className="delivery-icon">↗</span>
            <div>
              <strong>Product information</strong>
              <p>Explore the product details and availability before adding it to your cart.</p>
            </div>
          </div>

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

              <span aria-live="polite">{quantity}</span>

              <button
                type="button"
                onClick={increaseQuantity}
                disabled={quantity >= stock || stock <= 0}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <span className="quantity-limit">
              {stock > 0 ? `Maximum ${stock}` : "Unavailable"}
            </span>
          </div>

          {/* ACTIONS */}
          <div className="details-actions">
            <button
              type="button"
              className="add-cart-button"
              onClick={handleAddToCart}
              disabled={stock <= 0}
            >
              {stock > 0 ? "＋ Add to Cart" : "Out of Stock"}
            </button>

            <button
              type="button"
              className={`details-wishlist ${saved ? "saved" : ""}`}
              onClick={handleWishlist}
              aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={saved}
            >
              {saved ? "♥" : "♡"}
            </button>
          </div>

          {message && (
            <p className="details-feedback" role="status">
              {message}
            </p>
          )}

          {/* PRODUCT SPECIFICATIONS */}
          <div className="details-specifications">
            <h3>Product information</h3>

            <div className="specification-row">
              <span>Brand</span>
              <strong>{product.brand || "Not specified"}</strong>
            </div>

            <div className="specification-row">
              <span>Category</span>
              <strong>{product.category || "Not specified"}</strong>
            </div>

            <div className="specification-row">
              <span>SKU</span>
              <strong>{product.sku || "Not available"}</strong>
            </div>

            <div className="specification-row">
              <span>Availability</span>
              <strong>{stock > 0 ? "In stock" : "Out of stock"}</strong>
            </div>

            {product.warrantyInformation && (
              <div className="specification-row">
                <span>Warranty</span>
                <strong>{product.warrantyInformation}</strong>
              </div>
            )}

            {product.returnPolicy && (
              <div className="specification-row">
                <span>Returns</span>
                <strong>{product.returnPolicy}</strong>
              </div>
            )}
          </div>

          <Link to="/" className="continue-shopping-link">
            Continue exploring →
          </Link>

        </div>
      </section>

      {/* REVIEWS */}
      {reviews.length > 0 && (
        <section className="details-reviews">
          <div className="reviews-heading">
            <div>
              <span className="details-category">CUSTOMER FEEDBACK</span>
              <h2>What customers say</h2>
            </div>
            <span className="reviews-total">{reviews.length} reviews</span>
          </div>

          <div className="reviews-grid">
            {reviews.map((review, index) => (
              <article className="review-card" key={`${product.id}-review-${index}`}>
                <div className="review-card-top">
                  <strong>{review.reviewerName || "Customer"}</strong>
                  <span>★ {review.rating || "—"}</span>
                </div>
                <p>{review.comment}</p>
                {review.date && (
                  <small>
                    {new Date(review.date).toLocaleDateString()}
                  </small>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

    </main>
  );
}

export default ProductDetails;
