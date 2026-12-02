
import ProductCard from "./ProductCard";
import "./ProductGrid.css";

function ProductGrid({
  products = [],
  loading,
  error,
  onAddToCart
}) {
  if (loading) {
    return (
      <div className="grid-message" role="status">
        <div className="loader"></div>
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="grid-message" role="alert">
        <h3>Something went wrong</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="grid-message">
        <h3>No products found</h3>
        <p>Try another product name or category.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
