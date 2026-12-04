
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";

const FALLBACK_IMAGE =
  "https://placehold.co/300x300/f2f4f7/536174?text=OmniStore";

function formatPrice(price) {
  return Number(price || 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function Cart() {
  const {
    cartItems,
    subtotal,
    cartCount,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
  } = useCart();

  return (
    <main className="cart-page">
      <div className="cart-container">
        <Link to="/" className="cart-back-link">
          <span>←</span> Continue Shopping
        </Link>

        <div className="cart-heading">
          <div>
            <span className="cart-eyebrow">YOUR OMNISTORE BAG</span>
            <h1>Your Shopping Cart</h1>
            <p className="cart-subtitle">
              Review your selected products before checkout.
            </p>
          </div>

          {cartItems.length > 0 && (
            <span className="cart-count-label">
              {cartCount} {cartCount === 1 ? "item" : "items"}
            </span>
          )}
        </div>

        {cartItems.length === 0 ? (
          <section className="empty-cart">
            <div className="empty-cart-icon">♡</div>
            <h2>Your cart is waiting.</h2>
            <p>
              You haven't added anything to your shopping bag yet.
              Discover products you'll love.
            </p>

            <Link to="/" className="continue-button">
              Explore Products <span>→</span>
            </Link>
          </section>
        ) : (
          <div className="cart-layout">
            <section className="cart-items">
              <div className="cart-items-heading">
                <div>
                  <h2>Shopping Bag</h2>
                  <p>{cartItems.length} different products</p>
                </div>
                <span>Price</span>
              </div>

              {cartItems.map((item) => {
                const quantity = Math.max(
                  1,
                  Number(item.quantity) || 1
                );

                const itemTotal =
                  Number(item.price || 0) * quantity;

                const image =
                  item.thumbnail ||
                  item.images?.[0] ||
                  item.image ||
                  FALLBACK_IMAGE;

                return (
                  <article className="cart-item" key={item.id}>
                    <Link
                      to={`/product/${item.id}`}
                      className="cart-item-image"
                      aria-label={`View ${item.title}`}
                    >
                      <img
                        src={image}
                        alt={item.title || "Product"}
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = FALLBACK_IMAGE;
                        }}
                      />
                    </Link>

                    <div className="cart-item-info">
                      <span className="cart-item-category">
                        {item.category || "Product"}
                      </span>

                      <Link
                        to={`/product/${item.id}`}
                        className="cart-product-title"
                      >
                        <h3>{item.title}</h3>
                      </Link>

                      {item.brand && (
                        <p className="cart-item-brand">
                          Brand: {item.brand}
                        </p>
                      )}

                      <p className="cart-unit-price">
                        {formatPrice(item.price)} each
                      </p>

                      <div className="cart-item-actions">
                        <div className="quantity-control">
                          <button
                            type="button"
                            onClick={() => decreaseQuantity(item.id)}
                            disabled={quantity <= 1}
                            aria-label={`Decrease ${item.title} quantity`}
                          >
                            −
                          </button>

                          <span aria-live="polite">{quantity}</span>

                          <button
                            type="button"
                            onClick={() => increaseQuantity(item.id)}
                            aria-label={`Increase ${item.title} quantity`}
                          >
                            +
                          </button>
                        </div>

                        <button
                          className="remove-item"
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-end">
                      <span className="cart-price-label">
                        Item total
                      </span>
                      <strong>{formatPrice(itemTotal)}</strong>
                    </div>
                  </article>
                );
              })}

              <Link to="/" className="cart-continue-bottom">
                ← Continue shopping
              </Link>
            </section>

            <aside className="cart-summary">
              <span className="summary-eyebrow">
                PAYMENT OVERVIEW
              </span>

              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Total Items</span>
                <strong>{cartCount}</strong>
              </div>

              <div className="summary-row">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <strong className="free-shipping">FREE</strong>
              </div>

              <div className="summary-total">
                <span>Estimated Total</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>

              <Link to="/checkout" className="checkout-button">
                Proceed to Checkout <span>→</span>
              </Link>

              <p className="checkout-note">
                Secure demo checkout. No real payment required.
              </p>

              <div className="cart-trust-divider" />

              <div className="cart-trust-info">
                <span>✓</span>
                <p>Free shipping on your demo order</p>
              </div>

              <div className="cart-trust-info">
                <span>✓</span>
                <p>Your cart is saved automatically</p>
              </div>

              <div className="cart-trust-info">
                <span>✓</span>
                <p>Review your order before checkout</p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default Cart;
