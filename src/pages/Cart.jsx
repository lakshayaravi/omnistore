
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const {
    cartItems,
    subtotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
  } = useCart();

  function formatPrice(price) {
    return Number(price).toLocaleString("en-IN", {
      style: "currency",
      currency: "USD"
    });
  }

  return (
    <main className="cart-page">
      <Link to="/" className="cart-back-link">
        ← Continue Shopping
      </Link>

      <h1>Your Shopping Bag</h1>

      <p className="cart-subtitle">
        Review your selected products.
      </p>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <span>♡</span>
          <h2>Your cart is waiting.</h2>
          <p>Discover something wonderful to add.</p>

          <Link to="/" className="continue-button">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.id}>
                <img
                  src={item.thumbnail || item.image}
                  alt={item.title}
                  onError={(event) => {
                    event.currentTarget.src =
                      "https://placehold.co/300x300/f2f0eb/333333?text=OmniStore";
                  }}
                />

                <div className="cart-item-info">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{formatPrice(item.price)}</p>

                  <div className="quantity-control">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                      disabled={item.quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() => increaseQuantity(item.id)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item-end">
                  <strong>
                    {formatPrice(item.price * item.quantity)}
                  </strong>

                  <button
                    className="remove-item"
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </section>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <Link
              to="/checkout"
              className="checkout-button"
            >
              Proceed to Checkout →
            </Link>

            <p className="checkout-note">
              Secure demo checkout · No real payment required
            </p>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;
