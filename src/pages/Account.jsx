
import { useState } from "react";
import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import "./Account.css";

function getOrders() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("omnistore_orders") || "[]"
    );

    if (!Array.isArray(saved)) return [];

    return saved.filter(
      (order) =>
        order &&
        order.orderId &&
        Array.isArray(order.items)
    );
  } catch {
    return [];
  }
}

function getInitialProfile() {
  try {
    const savedProfile = JSON.parse(
      localStorage.getItem("omnistore_profile") || "null"
    );

    if (savedProfile && typeof savedProfile === "object") {
      return savedProfile;
    }
  } catch {
    // Fall back to the latest order.
  }

  const latestOrder = getOrders()[0];

  return latestOrder?.customer || {
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India"
  };
}

function formatPrice(price) {
  return Number(price || 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function formatDate(date) {
  if (!date || Number.isNaN(Date.parse(date))) {
    return "Date unavailable";
  }

  return new Date(date).toLocaleDateString();
}

function Account() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const [orders] = useState(getOrders);
  const [profile, setProfile] = useState(getInitialProfile);
  const [formData, setFormData] = useState(profile);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const totalSpent = orders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function handleSave(event) {
    event.preventDefault();

    try {
      localStorage.setItem(
        "omnistore_profile",
        JSON.stringify(formData)
      );

      setProfile({ ...formData });
      setEditing(false);
      setMessageType("success");
      setMessage("Your profile has been saved successfully.");
    } catch {
      setMessageType("error");
      setMessage("Unable to save your profile. Please try again.");
    }
  }

  function handleEdit() {
    setFormData({ ...profile });
    setMessage("");
    setEditing(true);
  }

  function handleCancel() {
    setFormData({ ...profile });
    setEditing(false);
    setMessage("");
  }

  return (
    <main className="account-page">
      <section className="account-heading">
        <span>YOUR OMNISTORE ACCOUNT</span>
        <h1>My Account</h1>
        <p>
          Manage your profile, explore your activity and track your orders.
        </p>
      </section>

      {/* ACCOUNT STATISTICS */}
      <section className="account-stats">
        <article className="account-stat">
          <div className="account-stat-icon">▤</div>
          <span>Total Orders</span>
          <h2>{orders.length}</h2>
        </article>

        <article className="account-stat">
          <div className="account-stat-icon">♡</div>
          <span>Wishlist Items</span>
          <h2>{wishlistCount}</h2>
        </article>

        <article className="account-stat">
          <div className="account-stat-icon">🛍</div>
          <span>Cart Items</span>
          <h2>{cartCount}</h2>
        </article>

        <article className="account-stat">
          <div className="account-stat-icon">$</div>
          <span>Total Spending</span>
          <h2>{formatPrice(totalSpent)}</h2>
        </article>
      </section>

      {/* PROFILE SECTION */}
      <section className="account-panel account-profile">
        <div className="account-section-heading">
          <div>
            <span>PERSONAL INFORMATION</span>
            <h2>My Profile</h2>
            <p>Keep your contact and delivery details up to date.</p>
          </div>

          {!editing && (
            <button
              type="button"
              className="account-edit-button"
              onClick={handleEdit}
            >
              Edit Profile
            </button>
          )}
        </div>

        {message && (
          <p
            className={`account-message ${messageType}`}
            role="status"
          >
            {message}
          </p>
        )}

        {editing ? (
          <form className="account-form" onSubmit={handleSave}>
            <div className="account-form-grid">
              {[
                ["fullName", "Full Name"],
                ["email", "Email Address"],
                ["phone", "Phone Number"],
                ["address", "Street Address"],
                ["city", "City"],
                ["state", "State"],
                ["postalCode", "Postal Code"],
                ["country", "Country"]
              ].map(([name, label]) => (
                <label className="account-field" key={name}>
                  <span>{label}</span>

                  <input
                    name={name}
                    value={formData[name] || ""}
                    onChange={handleChange}
                    required={["fullName", "email"].includes(name)}
                    type={name === "email" ? "email" : "text"}
                    autoComplete={
                      {
                        fullName: "name",
                        email: "email",
                        phone: "tel",
                        address: "street-address",
                        city: "address-level2",
                        state: "address-level1",
                        postalCode: "postal-code",
                        country: "country-name"
                      }[name]
                    }
                  />
                </label>
              ))}
            </div>

            <div className="account-form-actions">
              <button
                type="submit"
                className="account-save-button"
              >
                Save Changes
              </button>

              <button
                type="button"
                className="account-cancel-button"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="account-profile-grid">
            {[
              ["FULL NAME", profile.fullName],
              ["EMAIL ADDRESS", profile.email],
              ["PHONE NUMBER", profile.phone],
              ["STREET ADDRESS", profile.address],
              ["CITY", profile.city],
              ["STATE", profile.state],
              ["POSTAL CODE", profile.postalCode],
              ["COUNTRY", profile.country]
            ].map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <p>{value || "Not added yet"}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* RECENT ORDERS */}
      <section className="account-panel account-orders">
        <div className="account-section-heading">
          <div>
            <span>YOUR PURCHASES</span>
            <h2>Recent Orders</h2>
            <p>View your latest shopping activity.</p>
          </div>

          <Link to="/orders" className="account-view-all">
            View All →
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="account-empty">
            <div className="account-empty-icon">▤</div>
            <h3>No orders yet</h3>
            <p>
              Your placed demo orders will appear here after checkout.
            </p>
            <Link to="/">Explore Products →</Link>
          </div>
        ) : (
          <div className="account-order-list">
            {orders.slice(0, 4).map((order) => (
              <article
                className="account-order-card"
                key={order.orderId}
              >
                <div>
                  <span>ORDER ID</span>
                  <h3>{order.orderId}</h3>
                </div>

                <div>
                  <span>DATE</span>
                  <p>{formatDate(order.orderDate)}</p>
                </div>

                <div>
                  <span>STATUS</span>
                  <p className="account-order-status">
                    {order.status || "Demo order placed"}
                  </p>
                </div>

                <div>
                  <span>TOTAL</span>
                  <p className="account-order-total">
                    {formatPrice(order.total)}
                  </p>
                </div>

                <Link
                  to={`/orders/${encodeURIComponent(order.orderId)}`}
                >
                  Details →
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* QUICK LINKS */}
      <section className="account-shortcuts">
        <Link to="/wishlist">
          <span>♡</span>
          <div>
            <strong>My Wishlist</strong>
            <small>View saved products</small>
          </div>
          <span className="shortcut-arrow">→</span>
        </Link>

        <Link to="/cart">
          <span>🛍</span>
          <div>
            <strong>My Cart</strong>
            <small>Review your shopping bag</small>
          </div>
          <span className="shortcut-arrow">→</span>
        </Link>

        <Link to="/orders">
          <span>▤</span>
          <div>
            <strong>Order History</strong>
            <small>Track previous orders</small>
          </div>
          <span className="shortcut-arrow">→</span>
        </Link>
      </section>
    </main>
  );
}

export default Account;
