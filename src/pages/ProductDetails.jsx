
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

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
  const [selectedImage, setSelectedImage] = useState("");

  // Fetch individual product using URL parameter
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
          if (response.status === 404) {
            throw new Error("Product not found.");
          }

          throw new Error("Unable to load product details.");
        }

        const data = await response.json();

        setProduct(data);

        setSelectedImage(
          data.thumbnail ||
          data.images?.[0] ||
          ""
        );
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Product details error:", err);

          setError(
            err.message || "Unable to load product details. Please try again."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      controller.abort();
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

  const productImages = [
    ...new Set([
      product.thumbnail,
      ...(product.images || [])
    ].filter(Boolean))
  ];

  const image =
    selectedImage ||
    product.thumbnail ||
    "https://placehold.co/600x600/f2f0eb/333333?text=OmniStore";

  // Format product price
  const price = Number(product.price).toLocaleString("en-US", {
    style: "currency",
    currency: "USD"
  });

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

        {/* PRODUCT IMAGE GALLERY */}
        <div className="details-image">

          {product.discountPercentage > 0 && (
            <span className="details-sale-badge">
              {Math.round(product.discountPercentage)}% OFF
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

          {productImages.length > 1 && (
            <div className="details-image-gallery">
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
                    alt={`${product.title} ${index + 1}`}
                  />
                </button>
              ))}
            </div>
          )}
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
            {product.reviews?.length > 0 && (
              <span> ({product.reviews.length} reviews)</span>
            )}
          </div>

          <h2 className="details-price">
            {price}
          </h2>

          <p className="details-description">
            {product.description ||
              "Discover more about this carefully selected product."}
          </p>

          <p className="details-brand">
  <strong>Brand:</strong> {product.brand}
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

          <Link to="/" className="continue-shopping-link">
            Continue exploring →
          </Link>

        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
