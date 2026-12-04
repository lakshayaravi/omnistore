
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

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

function Checkout() {
  const { cartItems, subtotal, clearCart } = useCart();

  const [shipping, setShipping] = useState("standard");
  const [payment, setPayment] = useState("cod");
  const [order, setOrder] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Coupon states
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [couponError, setCouponError] = useState(false);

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

  // Price calculations
  const shippingCost = shipping === "express" ? 5 : 0;

  const discount =
    appliedCoupon === "SKILLME10" ? subtotal * 0.10 : 0;

  const total = Math.max(
    0,
    subtotal - discount + shippingCost
  );

  // Apply coupon
  function handleApplyCoupon() {
    const enteredCode = couponCode.trim().toUpperCase();

    if (enteredCode === "SKILLME10") {
      setAppliedCoupon("SKILLME10");
      setCouponMessage("Success! 10% discount applied.");
      setCouponError(false);
    } else {
      setAppliedCoupon("");
      setCouponMessage("Invalid coupon code. Please try again.");
      setCouponError(true);
    }
  }

  // Remove coupon
  function handleRemoveCoupon() {
    setAppliedCoupon("");
    setCouponCode("");
    setCouponMessage("");
    setCouponError(false);
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setCustomer((current) => ({
      ...current,
      [name]: value
    }));

    setErrors((current) => ({
      ...current,
      [name]: ""
    }));

    setSubmitError("");
  }

  // Form validation
  function validateForm() {
    const newErrors = {};

    if (!customer.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!customer.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!/^[0-9]{10}$/.test(customer.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    if (!customer.address.trim()) {
      newErrors.address = "Street address is required.";
    }

    if (!customer.city.trim()) {
      newErrors.city = "City is required.";
    }

    if (!customer.state.trim()) {
      newErrors.state = "State is required.";
    }

    if (!/^[0-9]{6}$/.test(customer.postalCode.trim())) {
      newErrors.postalCode = "Enter a valid 6-digit pincode.";
    }

    if (!customer.country.trim()) {
      newErrors.country = "Country is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  // Place order
  function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting || cartItems.length === 0) return;

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError("");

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
      couponCode: appliedCoupon,
      discount,
      total,
      status: "Demo order placed"
    };

    try {
      const savedOrders = localStorage.getItem("omnistore_orders");

      let previousOrders = [];

      if (savedOrders) {
        const parsedOrders = JSON.parse(savedOrders);

        if (Array.isArray(parsedOrders)) {
          previousOrders = parsedOrders;
        }
      }

      localStorage.setItem(
        "omnistore_orders",
        JSON.stringify([newOrder, ...previousOrders])
      );

      setOrder(newOrder);
      clearCart();
    } catch (error) {
      console.error("Unable to save order:", error);

      setSubmitError(
        "We couldn't save your order. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  // Order success page
  if (order) {
    return (
      <main className="checkout-success">
        <div className="success-card">
          <div className="success-icon">✓</div>

          <span className="success-eyebrow">
            OMNISTORE · ORDER CONFIRMATION
          </span>

          <h1>Thank you, {order.customer.fullName}!</h1>

          <p className="success-message">
            Your demo order has been placed successfully.
          </p>

          <div className="success-order-details">
            <div>
              <span>Order ID</span>
              <strong>{order.orderId}</strong>
            </div>

            <div>
              <span>Order Date</span>
              <strong>
                {new Date(order.orderDate).toLocaleString()}
              </strong>
            </div>

            <div>
              <span>Payment Method</span>
              <strong>
                {order.payment === "cod"
                  ? "Cash on Delivery (Demo)"
                  : "UPI (Demo)"}
              </strong>
            </div>

            <div>
              <span>Delivery</span>
              <strong>
                {order.shipping === "express"
                  ? "Express Delivery"
                  : "Standard Delivery"}
              </strong>
            </div>

            {order.discount > 0 && (
              <div>
                <span>Coupon ({order.couponCode})</span>
                <strong>
                  -{formatPrice(order.discount)}
                </strong>
              </div>
            )}

            <div className="success-total">
              <span>Order Total</span>
              <strong>{formatPrice(order.total)}</strong>
            </div>
          </div>

          <Link to="/orders" className="success-primary-button">
            View Order History →
          </Link>

          <Link to="/" className="success-secondary-button">
            Continue Shopping
          </Link>

          <p className="demo-notice">
            This is a demonstration checkout. No real payment
            or delivery order has been processed.
          </p>
        </div>
      </main>
    );
  }

  // Empty cart
  if (cartItems.length === 0) {
    return (
      <main className="checkout-empty">
        <div className="checkout-empty-icon">🛍️</div>
        <h2>Your shopping bag is empty.</h2>
        <p>Add products to your cart before proceeding to checkout.</p>

        <Link to="/" className="checkout-empty-button">
          Explore Products →
        </Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-topbar">
          <Link to="/cart" className="checkout-back">
            ← Back to Cart
          </Link>

          <span className="checkout-security">
            <span>✓</span> Demo Secure Checkout
          </span>
        </div>

        <section className="checkout-heading">
          <span>ALMOST YOURS</span>
          <h1>Checkout</h1>
          <p>A few details and your order will be ready.</p>
        </section>

        <form
          className="checkout-layout"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="checkout-form-section">

            {/* CONTACT INFORMATION */}
            <section className="checkout-card">
              <div className="checkout-section-heading">
                <span>01</span>
                <div>
                  <h2>Contact Information</h2>
                  <p>Where can we reach you?</p>
                </div>
              </div>

              <label className="checkout-field">
                Full Name
                <input
                  type="text"
                  name="fullName"
                  value={customer.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.fullName)}
                  required
                />
                {errors.fullName && (
                  <small className="field-error">
                    {errors.fullName}
                  </small>
                )}
              </label>

              <label className="checkout-field">
                Email Address
                <input
                  type="email"
                  name="email"
                  value={customer.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  required
                />
                {errors.email && (
                  <small className="field-error">
                    {errors.email}
                  </small>
                )}
              </label>

              <label className="checkout-field">
                Phone Number
                <input
                  type="tel"
                  name="phone"
                  value={customer.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  autoComplete="tel"
                  inputMode="numeric"
                  aria-invalid={Boolean(errors.phone)}
                  required
                />
                {errors.phone && (
                  <small className="field-error">
                    {errors.phone}
                  </small>
                )}
              </label>
            </section>

            {/* DELIVERY ADDRESS */}
            <section className="checkout-card">
              <div className="checkout-section-heading">
                <span>02</span>
                <div>
                  <h2>Delivery Address</h2>
                  <p>Where should we deliver your order?</p>
                </div>
              </div>

              <label className="checkout-field">
                Street Address
                <input
                  type="text"
                  name="address"
                  value={customer.address}
                  onChange={handleChange}
                  placeholder="House number, street name"
                  autoComplete="street-address"
                  aria-invalid={Boolean(errors.address)}
                  required
                />
                {errors.address && (
                  <small className="field-error">
                    {errors.address}
                  </small>
                )}
              </label>

              <div className="checkout-two-columns">
                <label className="checkout-field">
                  City
                  <input
                    type="text"
                    name="city"
                    value={customer.city}
                    onChange={handleChange}
                    placeholder="City"
                    autoComplete="address-level2"
                    aria-invalid={Boolean(errors.city)}
                    required
                  />
                  {errors.city && (
                    <small className="field-error">
                      {errors.city}
                    </small>
                  )}
                </label>

                <label className="checkout-field">
                  State
                  <input
                    type="text"
                    name="state"
                    value={customer.state}
                    onChange={handleChange}
                    placeholder="State"
                    autoComplete="address-level1"
                    aria-invalid={Boolean(errors.state)}
                    required
                  />
                  {errors.state && (
                    <small className="field-error">
                      {errors.state}
                    </small>
                  )}
                </label>
              </div>

              <div className="checkout-two-columns">
                <label className="checkout-field">
                  PIN / Postal Code
                  <input
                    type="text"
                    name="postalCode"
                    value={customer.postalCode}
                    onChange={handleChange}
                    placeholder="6-digit pincode"
                    maxLength={6}
                    inputMode="numeric"
                    autoComplete="postal-code"
                    aria-invalid={Boolean(errors.postalCode)}
                    required
                  />
                  {errors.postalCode && (
                    <small className="field-error">
                      {errors.postalCode}
                    </small>
                  )}
                </label>

                <label className="checkout-field">
                  Country
                  <input
                    type="text"
                    name="country"
                    value={customer.country}
                    onChange={handleChange}
                    autoComplete="country-name"
                    aria-invalid={Boolean(errors.country)}
                    required
                  />
                  {errors.country && (
                    <small className="field-error">
                      {errors.country}
                    </small>
                  )}
                </label>
              </div>
            </section>

            {/* SHIPPING */}
            <section className="checkout-card">
              <div className="checkout-section-heading">
                <span>03</span>
                <div>
                  <h2>Delivery Method</h2>
                  <p>Choose your preferred delivery option.</p>
                </div>
              </div>

              <label className="checkout-option">
                <input
                  type="radio"
                  name="shipping"
                  value="standard"
                  checked={shipping === "standard"}
                  onChange={(event) => setShipping(event.target.value)}
                />

                <span className="option-content">
                  <strong>Standard Delivery</strong>
                  <small>Estimated 5–7 business days</small>
                </span>

                <strong className="option-price">FREE</strong>
              </label>

              <label className="checkout-option">
                <input
                  type="radio"
                  name="shipping"
                  value="express"
                  checked={shipping === "express"}
                  onChange={(event) => setShipping(event.target.value)}
                />

                <span className="option-content">
                  <strong>Express Delivery</strong>
                  <small>Estimated 2–3 business days</small>
                </span>

                <strong className="option-price">$5.00</strong>
              </label>
            </section>

            {/* PAYMENT */}
            <section className="checkout-card">
              <div className="checkout-section-heading">
                <span>04</span>
                <div>
                  <h2>Payment Method</h2>
                  <p>Select a demo payment option.</p>
                </div>
              </div>

              <label className="checkout-option">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={payment === "cod"}
                  onChange={(event) => setPayment(event.target.value)}
                />

                <span className="option-content">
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

                <span className="option-content">
                  <strong>UPI (Demo)</strong>
                  <small>No actual payment will be collected</small>
                </span>
              </label>
            </section>
          </div>

          {/* ORDER SUMMARY */}
          <aside className="checkout-order-summary">
            <span className="summary-eyebrow">YOUR PURCHASE</span>
            <h2>Order Summary</h2>

            <div className="checkout-products-list">
              {cartItems.map((item) => (
                <div className="checkout-product" key={item.id}>
                  <div className="checkout-product-image">
                    <img
                      src={
                        item.thumbnail ||
                        item.images?.[0] ||
                        item.image ||
                        FALLBACK_IMAGE
                      }
                      alt={item.title || "Product"}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />

                    <span>{item.quantity || 1}</span>
                  </div>

                  <div className="checkout-product-info">
                    <h3>{item.title}</h3>
                    <p>{formatPrice(item.price)} each</p>
                    <strong>
                      {formatPrice(
                        Number(item.price || 0) *
                        Number(item.quantity || 1)
                      )}
                    </strong>
                  </div>
                </div>
              ))}
            </div>

            <div className="checkout-summary-row">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <div className="checkout-summary-row">
              <span>Shipping</span>
              <strong>
                {shippingCost === 0
                  ? "FREE"
                  : formatPrice(shippingCost)}
              </strong>
            </div>

            {/* COUPON */}
            <div className="coupon-section">
              <label htmlFor="couponCode">
                Have a coupon?
              </label>

              <div className="coupon-input-row">
                <input
                  id="couponCode"
                  type="text"
                  value={couponCode}
                  onChange={(event) => {
                    setCouponCode(event.target.value);
                    setCouponMessage("");
                    setCouponError(false);
                  }}
                  placeholder="Enter coupon code"
                  disabled={Boolean(appliedCoupon)}
                />

                {appliedCoupon ? (
                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                  >
                    Remove
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    disabled={!couponCode.trim()}
                  >
                    Apply
                  </button>
                )}
              </div>

              {couponMessage && (
                <p
                  className={
                    couponError
                      ? "coupon-error"
                      : "coupon-success"
                  }
                  role="status"
                >
                  {couponMessage}
                </p>
              )}
            </div>

            {discount > 0 && (
              <div className="checkout-summary-row coupon-discount-row">
                <span>Discount (10%)</span>
                <strong>-{formatPrice(discount)}</strong>
              </div>
            )}

            <div className="checkout-grand-total">
              <span>Order Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>

            {submitError && (
              <p className="field-error" role="alert">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              className="place-order-button"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Placing Order..."
                : "Place Demo Order →"}
            </button>

            <p className="checkout-secure-note">
              Demo checkout · No real payment processing
            </p>

            <div className="checkout-trust-note">
              <span>✓</span>
              Your order details are saved in this browser.
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
}

export default Checkout;
