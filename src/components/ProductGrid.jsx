
import ProductCard from "./ProductCard";
import "./ProductGrid.css";

function ProductGrid({
  products = [],
  loading = false,
  error = "",
  onAddToCart
}) {
  if (loading) {
    return (
      <div
        className="product-grid"
        role="status"
        aria-label="Loading products"
        aria-busy="true"
      >
        {Array.from({ length: 8 }).map((_, index) => (
          <div className="product-skeleton" key={index}>
            <div className="skeleton-image"></div>
            <div className="skeleton-category"></div>
            <div className="skeleton-title"></div>
            <div className="skeleton-title skeleton-title-short"></div>
            <div className="skeleton-price"></div>
            <div className="skeleton-button"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="grid-message" role="alert">
        <span className="grid-message-icon">!</span>
        <h3>We hit a little shopping snag.</h3>
        <p>{error}</p>
      </div>
    );
  }

  // Home.jsx already displays the empty-products message.
  if (!products.length) {
    return null;
  }

  return (
    <div className="product-grid">
      {products.map((product, index) => (
        <div
          className="product-grid-item"
          key={product.id}
          style={{ "--card-index": index }}
        >
          <ProductCard
            product={product}
            onAddToCart={onAddToCart}
          />
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
