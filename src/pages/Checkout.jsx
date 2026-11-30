
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

function Checkout() {
  const { cartItems, subtotal, clearCart } = useCart();

  const [shipping, setShipping] = useState("standard");
  const [payment, setPayment] = useState("cod");
  const [order, setOrder] = useState(null);

  const [customer, setCustomer] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India"
  });

  const shippingCost = shipping === "express" ? 15 : 5;
  const total = subtotal + shippingCost;

  function formatPrice(price) {
    return Number(price).toLocaleString("en-IN", {
      style: "currency",
      currency: "USD"
    });
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setCustomer((current) => ({
      ...current,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (cartItems.length === 0) return;

    const orderId =
      "OMNI-" +
      Date.now().toString(36).toUpperCase() +
      "-" +
      Math.random().toString(36).slice(2, 6).toUpperCase();

    const newOrder = {
      orderId,
      orderDate: new Date().toISOString(),
      customer: { ...customer },
      items: cartItems.map((item) => ({ ...item })),
      shipping,
      payment,
      subtotal,
      shippingCost,
      total,
      status: "Demo order placed"
    };

    try {
      const previousOrders = JSON.parse(
        localStorage.getItem("omnistore_orders") || "[]"
      );

      const orders = Array.isArray(previousOrders)
        ? previousOrders
        : [];

      localStorage.setItem(
        "omnistore_orders",
        JSON.stringify([newOrder, ...orders])
      );

      setOrder(newOrder);
      clearCart();
    } catch (error) {
      console.error("Unable to save order:", error);
      alert("Unable to save your order. Please try again.");
    }
  }

  if (order) {
    return (
      <main className="checkout-success">
        <div className="success-icon">✓</div>

        <span>OMNISTORE · ORDER CONFIRMATION</span>

        <h1>Thank you, {order.customer.fullName}!</h1>

        <p>Your demo order has been placed successfully.</p>

        <div className="success-order-details">
          <p>
            <strong>Order ID:</strong> {order.orderId}
          </p>

          <p>
            <strong>Order Date:</strong>{" "}
            {new Date(order.orderDate).toLocaleString()}
          </p>

          <p>
            <strong>Payment:</strong>{" "}
            {order.payment === "cod" ? "Cash on Delivery" : "Demo UPI"}
          </p>

          <p>
            <strong>Delivery:</strong>{" "}
            {order.shipping === "express" ? "Express" : "Standard"}
          </p>

          <p className="success-total">
            Order Total: {formatPrice(order.total)}
          </p>
        </div>

        <Link to="/orders" className="checkout-home-button">
          View Order History →
        </Link>

        <Link to="/" className="checkout-home-button">
          Continue Shopping →
        </Link>

        <p className="demo-notice">
          This is a demonstration checkout. No real payment or delivery order
          has been processed.
        </p>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="checkout-empty">
        <h2>Your shopping bag is empty.</h2>
        <Link to="/">Explore Products →</Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <header className="checkout-header">
        <Link to="/" className="checkout-logo">
          omni<span>store.</span>
        </Link>

        <Link to="/cart" className="checkout-back">
          ← Back to Cart
        </Link>
      </header>

      <section className="checkout-heading">
        <span>ALMOST YOURS</span>
        <h1>Checkout</h1>
        <p>Complete your details to finish your demo order.</p>
      </section>

      <form className="checkout-layout" onSubmit={handleSubmit}>
        <div className="checkout-form-section">
          <section className="checkout-card">
            <h2>01. Contact Information</h2>

            <label>
              Full Name
              <input
                type="text"
                name="fullName"
                value={customer.fullName}
                onChange={handleChange}
                placeholder="Your full name"
                autoComplete="name"
                required
              />
            </label>

            <label>
              Email Address
              <input
                type="email"
                name="email"
                value={customer.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </label>

            <label>
              Phone Number
              <input
                type="tel"
                name="phone"
                value={customer.phone}
                onChange={handleChange}
                placeholder="Your phone number"
                autoComplete="tel"
                pattern="[0-9+() -]{7,20}"
                required
              />
            </label>
          </section>

          <section className="checkout-card">
            <h2>02. Delivery Address</h2>

            <label>
              Street Address
              <input
                type="text"
                name="address"
                value={customer.address}
                onChange={handleChange}
                placeholder="House number, street name"
                autoComplete="street-address"
                required
              />
            </label>

            <div className="checkout-two-columns">
              <label>
                City
                <input
                  type="text"
                  name="city"
                  value={customer.city}
                  onChange={handleChange}
                  placeholder="City"
                  autoComplete="address-level2"
                  required
                />
              </label>

              <label>
                State
                <input
                  type="text"
                  name="state"
                  value={customer.state}
                  onChange={handleChange}
                  placeholder="State"
                  autoComplete="address-level1"
                  required
                />
              </label>
            </div>

            <div className="checkout-two-columns">
              <label>
                PIN / Postal Code
                <input
                  type="text"
                  name="postalCode"
                  value={customer.postalCode}
                  onChange={handleChange}
                  placeholder="Postal code"
                  autoComplete="postal-code"
                  required
                />
              </label>

              <label>
                Country
                <input
                  type="text"
                  name="country"
                  value={customer.country}
                  onChange={handleChange}
                  autoComplete="country-name"
                  required
                />
              </label>
            </div>
          </section>

          <section className="checkout-card">
            <h2>03. Delivery Method</h2>

            <label className="checkout-option">
              <input
                type="radio"
                name="shipping"
                value="standard"
                checked={shipping === "standard"}
                onChange={(event) => setShipping(event.target.value)}
              />

              <span>
                <strong>Standard Delivery</strong>
                <small>Estimated 5–7 business days · $5</small>
              </span>
            </label>

            <label className="checkout-option">
              <input
                type="radio"
                name="shipping"
                value="express"
                checked={shipping === "express"}
                onChange={(event) => setShipping(event.target.value)}
              />

              <span>
                <strong>Express Delivery</strong>
                <small>Estimated 2–3 business days · $15</small>
              </span>
            </label>
          </section>

          <section className="checkout-card">
            <h2>04. Payment Method</h2>

            <label className="checkout-option">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={payment === "cod"}
                onChange={(event) => setPayment(event.target.value)}
              />

              <span>
                <strong>Cash on Delivery</strong>
                <small>Demo selection only</small>
              </span>
            </label>

            <label className="checkout-option">
              <input
                type="radio"
                name="payment"
                value="upi"
                checked={payment === "upi"}
                onChange={(event) => setPayment(event.target.value)}
              />

              <span>
                <strong>UPI (Demo)</strong>
                <small>No actual payment will be collected</small>
              </span>
            </label>
          </section>
        </div>

        <aside className="checkout-order-summary">
          <h2>Your Order</h2>

          {cartItems.map((item) => (
            <div className="checkout-product" key={item.id}>
              <img
                src={item.thumbnail || item.image}
                alt={item.title}
              />

              <div>
                <h3>{item.title}</h3>
                <p>Quantity: {item.quantity}</p>
                <strong>
                  {formatPrice(Number(item.price) * item.quantity)}
                </strong>
              </div>
            </div>
          ))}

          <div className="checkout-summary-row">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>

          <div className="checkout-summary-row">
            <span>Shipping</span>
            <strong>{formatPrice(shippingCost)}</strong>
          </div>

          <div className="checkout-grand-total">
            <span>Total</span>
            <strong>{formatPrice(total)}</strong>
          </div>

          <button type="submit" className="place-order-button">
            Place Demo Order →
          </button>

          <p className="checkout-secure-note">
            Demo checkout · No real payment processing
          </p>
        </aside>
      </form>
    </main>
  );
}

export default Checkout;
